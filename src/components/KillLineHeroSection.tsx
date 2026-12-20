'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { KILLLINE_DEEPSEEK_LINEAGE, KILLLINE_FAMILY_COLOR, KILLLINE_MODEL_COUNT, KILLLINE_MODELS, KILLLINE_NO_COST_COUNT, KILLLINE_PENDING, KILLLINE_POINT_COUNT, KILLLINE_SOURCE } from '@/data/killline-models';
import { formatKillLineCost, KILLLINE_COST_THRESHOLD, KILLLINE_SCORE_THRESHOLD } from '@/lib/killline-chart';
import KillLineField, { killLineViewPlane, type KillLineBodyMode, type KillLineFieldHandle, type KillLineView } from './KillLineField';
import styles from './KillLineHeroSection.module.css';

const BODY_LABELS: Record<KillLineBodyMode, { en: string; zh: string }> = {
  selected: { en: 'BODY·SEL', zh: '体·选' },
  all: { en: 'BODY·ALL', zh: '体·全' },
  off: { en: 'BODY·OFF', zh: '体·关' },
};

type DataPanel = 'method' | 'release';

interface KillLineHeroSectionProps {
  productCount: number;
  webAppCount: number;
  freeCount: number;
  helpCount: number;
}

/** 斩杀线主题的首页首屏：满屏模型战场，文案与筛选作为浮层。 */
export default function KillLineHeroSection({ productCount, webAppCount, freeCount, helpCount }: KillLineHeroSectionProps) {
  const english = useLocale() === 'en';
  const t = useTranslations('HeroSection');
  const [view, setView] = useState<'3d' | '2d'>('3d');
  const [cut, setCut] = useState<KillLineView>('free');
  const [showSurfaces, setShowSurfaces] = useState(true);
  const [bodyMode, setBodyMode] = useState<KillLineBodyMode>('selected');
  const [dockOpen, setDockOpen] = useState(true);
  const [families, setFamilies] = useState<string[]>([]);
  const [filterMode, setFilterMode] = useState<'multi' | 'single'>('multi');
  const [panel, setPanel] = useState<DataPanel | null>(null);
  const fieldRef = useRef<KillLineFieldHandle>(null);
  const freeViewRef = useRef<HTMLButtonElement>(null);
  const dockToggleRef = useRef<HTMLButtonElement>(null);
  const restoreDockFocus = useRef(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const panelTriggerRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!panel) return;
    const onPointer = (event: PointerEvent) => {
      const target = event.target;
      if (target instanceof Element && !panelRef.current?.contains(target) && !target.closest('[data-killline-panel-trigger]')) setPanel(null);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      setPanel(null);
      panelTriggerRef.current?.focus({ preventScroll: true });
    };
    document.addEventListener('pointerdown', onPointer);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onPointer);
      document.removeEventListener('keydown', onKey);
    };
  }, [panel]);

  useEffect(() => {
    if (!restoreDockFocus.current) return;
    dockToggleRef.current?.focus({ preventScroll: true });
    restoreDockFocus.current = false;
  }, [dockOpen]);

  const toggleDock = () => {
    restoreDockFocus.current = true;
    setPanel(null);
    setDockOpen(open => !open);
  };

  /** 切面按钮：统一回到 3D，并把相机缓动到正对该平面的角度。 */
  const applyCut = (next: KillLineView) => {
    setView('3d');
    setCut(next);
    fieldRef.current?.setView(next);
  };

  const plane = view === '3d' ? killLineViewPlane(cut) : 'xy';
  const tracksOnly = plane === 'xz' || plane === 'yz';
  const availableModels = useMemo(
    () => tracksOnly ? KILLLINE_MODELS.filter(model => model.points.length > 1) : KILLLINE_MODELS,
    [tracksOnly],
  );
  const familyStats = useMemo(() => {
    const counts = new Map<string, number>();
    for (const model of KILLLINE_MODELS) counts.set(model.family, 0);
    for (const model of availableModels) counts.set(model.family, (counts.get(model.family) ?? 0) + 1);
    return [...counts.entries()]
      .map(([family, count]) => ({
        family,
        count,
        color: KILLLINE_FAMILY_COLOR[family] ?? KILLLINE_FAMILY_COLOR.Other,
      }))
      .sort((a, b) => b.count - a.count || a.family.localeCompare(b.family));
  }, [availableModels]);

  const shownModels = families.length ? availableModels.filter(model => families.includes(model.family)) : availableModels;
  const shownModelCount = shownModels.length;
  const planeModelCount = shownModels.filter(model => model.points.length > 1).length;

  const cycleBodyMode = () => {
    setBodyMode(current => (current === 'selected' ? 'all' : current === 'all' ? 'off' : 'selected'));
  };

  const chooseMode = (next: 'multi' | 'single') => {
    setFilterMode(next);
    if (next === 'single') setFamilies(current => current.slice(0, 1));
  };

  const toggleFamily = (family: string) => {
    setFamilies(current => {
      if (filterMode === 'single') {
        return current.length === 1 && current[0] === family ? [] : [family];
      }
      return current.includes(family)
        ? current.filter(item => item !== family)
        : [...current, family];
    });
  };

  const bodyLabel = english ? BODY_LABELS[bodyMode].en : BODY_LABELS[bodyMode].zh;

  const stats = [
    { value: productCount, label: t('statTools') },
    { value: webAppCount, label: t('statPlayable') },
    { value: freeCount, label: t('statFree') },
    { value: helpCount, label: t('statDocs') },
  ];

  return (
    <section className={styles.hero} data-killline-hero aria-labelledby="home-killline-title">
      <div className={styles.grid} aria-hidden="true" />
      <div className={styles.redField} aria-hidden="true" />

      <div className={styles.fieldLayer} data-killline-field-layer>
        <KillLineField
          ref={fieldRef}
          mode={view}
          families={families}
          showSurfaces={showSurfaces}
          bodyMode={bodyMode}
          preset={cut}
          dockOpen={dockOpen}
          onOrbit={() => setCut('free')}
        />
        {shownModelCount === 0 ? (
          <div className={styles.emptyState} role="status">
            <p>{english ? 'No multi-effort tracks for the selected families.' : '当前家族在这个切面没有多档位轨迹。'}</p>
            <button type="button" onClick={() => {
              applyCut('free');
              (freeViewRef.current ?? dockToggleRef.current)?.focus({ preventScroll: true });
            }}>{english ? 'Show full 3D view' : '查看完整三维图'}</button>
          </div>
        ) : null}
      </div>

      <h1 id="home-killline-title" className={styles.srOnly}>{english ? 'KILL LINE' : '斩杀线'}</h1>
      <p className={styles.srOnly}>
        {english
          ? 'Compare model benchmark scores, cost per task and reasoning effort. '
          : '比较模型的综合指数、每任务成本和推理档位。'}
        {stats.map(stat => `${stat.label} ${stat.value}`).join(' · ')}
      </p>

      {dockOpen ? (
      <div className={styles.dock} id="killline-dock-panel" data-killline-dock>
        <div className={styles.viewSwitch} role="group" aria-label={english ? 'View and cross section' : '视图与切面'}>
          <button ref={freeViewRef} type="button" aria-label={english ? '3D axonometric view' : '三维轴测'} aria-pressed={view === '3d' && cut === 'free'} onClick={() => applyCut('free')}>
            <b>3D</b>
          </button>
          <button
            type="button"
            className={styles.cutOnly}
            aria-label={english ? 'XY front face: cost by index, from the high-effort side' : 'XY 前面：成本 × 指数，从高挡位一侧看'}
            title={english ? 'XY front · cost × index' : 'XY 前面 · 成本 × 指数'}
            aria-pressed={view === '3d' && cut === 'front'}
            onClick={() => applyCut('front')}
          >
            <b>{english ? 'F' : '前'}</b>
          </button>
          <button
            type="button"
            className={styles.cutOnly}
            aria-label={english ? 'XY back face: cost by index, from the low-effort side' : 'XY 后面：成本 × 指数，从低挡位一侧看'}
            title={english ? 'XY back · cost × index' : 'XY 后面 · 成本 × 指数'}
            aria-pressed={view === '3d' && cut === 'back'}
            onClick={() => applyCut('back')}
          >
            <b>{english ? 'B' : '后'}</b>
          </button>
          <button
            type="button"
            className={styles.cutOnly}
            aria-label={english ? 'XZ top face: cost by effort, multi-effort tracks only' : 'XZ 顶面：成本 × 档位，仅多档位轨迹'}
            title={english ? 'XZ top · cost × effort · multi-effort only' : 'XZ 顶面 · 成本 × 档位 · 仅多档位轨迹'}
            aria-pressed={view === '3d' && cut === 'top'}
            onClick={() => applyCut('top')}
          >
            <b>{english ? 'T' : '顶'}</b>
          </button>
          <button
            type="button"
            className={styles.cutOnly}
            aria-label={english ? 'XZ bottom face: cost by effort, multi-effort tracks only' : 'XZ 底面：成本 × 档位，仅多档位轨迹'}
            title={english ? 'XZ bottom · cost × effort · multi-effort only' : 'XZ 底面 · 成本 × 档位 · 仅多档位轨迹'}
            aria-pressed={view === '3d' && cut === 'bottom'}
            onClick={() => applyCut('bottom')}
          >
            <b>{english ? 'D' : '底'}</b>
          </button>
          <button
            type="button"
            className={styles.cutOnly}
            aria-label={english ? 'YZ left face: index by effort, multi-effort tracks only, from the low-cost side' : 'YZ 左面：指数 × 档位，仅多档位轨迹，从低成本一侧看'}
            title={english ? 'YZ left · index × effort · multi-effort only' : 'YZ 左面 · 指数 × 档位 · 仅多档位轨迹'}
            aria-pressed={view === '3d' && cut === 'left'}
            onClick={() => applyCut('left')}
          >
            <b>{english ? 'L' : '左'}</b>
          </button>
          <button
            type="button"
            className={styles.cutOnly}
            aria-label={english ? 'YZ right face: index by effort, multi-effort tracks only, from the high-cost side' : 'YZ 右面：指数 × 档位，仅多档位轨迹，从高成本一侧看'}
            title={english ? 'YZ right · index × effort · multi-effort only' : 'YZ 右面 · 指数 × 档位 · 仅多档位轨迹'}
            aria-pressed={view === '3d' && cut === 'right'}
            onClick={() => applyCut('right')}
          >
            <b>{english ? 'R' : '右'}</b>
          </button>
          <button type="button" aria-label={english ? '2D scatter' : '二维散点'} aria-pressed={view === '2d'} onClick={() => setView('2d')}>
            <b>2D</b>
          </button>
        </div>
        {view === '3d' ? <label className={styles.facePicker}>
          <span>{english ? 'FACE' : '面'}</span>
          <select
            aria-label={english ? 'Choose a face' : '选择切面'}
            value={cut}
            onChange={event => applyCut(event.target.value as KillLineView)}
          >
            <option value="free">{english ? '3D' : '三维'}</option>
            <option value="front">{english ? 'FRONT' : '前'}</option>
            <option value="back">{english ? 'BACK' : '后'}</option>
            <option value="top">{english ? 'TOP' : '顶'}</option>
            <option value="bottom">{english ? 'BOTTOM' : '底'}</option>
            <option value="left">{english ? 'LEFT' : '左'}</option>
            <option value="right">{english ? 'RIGHT' : '右'}</option>
          </select>
        </label> : null}
        {view === '3d' ? (
          <>
            <button
              type="button"
              className={`${styles.planeToggle} ${styles.cutOnly}`}
              aria-label={english ? 'Show dynamic kill surfaces' : '显示动态斩杀面'}
              aria-pressed={showSurfaces}
              onClick={() => setShowSurfaces(value => !value)}
            >
              {english ? 'SURFACE' : '斩杀面'}
            </button>
            <button
              type="button"
              className={styles.bodyToggle}
              aria-label={
                english
                  ? `Kill body mode: ${bodyMode}. Activate to cycle.`
                  : `斩杀体模式：${bodyMode === 'selected' ? '选中模型' : bodyMode === 'all' ? '全部多档位模型' : '关闭'}。按下切换。`
              }
              title={
                english
                  ? `BODY SEL: selected model · BODY ALL: ${planeModelCount} multi-effort outlines · BODY OFF`
                  : `体·选：选中模型 · 体·全：${planeModelCount} 个多档位模型轮廓 · 体·关`
              }
              aria-pressed={bodyMode !== 'off'}
              onClick={cycleBodyMode}
            >
              {bodyLabel}
            </button>
          </>
        ) : (
          <button
            type="button"
            className={styles.planeToggle}
            aria-label={english ? 'Show 2D kill line' : '显示二维斩杀线'}
            aria-pressed={showSurfaces}
            onClick={() => setShowSurfaces(value => !value)}
          >
            {english ? 'KILL LINE' : '斩杀线'}
          </button>
        )}
        <div className={styles.familyControls} data-selection={filterMode}>
          <div className={styles.familyScroll} role="group" aria-label={english ? 'Filter by model family' : '按模型家族筛选'}>
            <button
              type="button"
              className={styles.familyChip}
              aria-pressed={families.length === 0}
              onClick={() => setFamilies([])}
            >
              <span>{english ? 'ALL' : '全部'}</span><b>{availableModels.length}</b>
            </button>
            {familyStats.map(item => (
              <button
                key={item.family}
                type="button"
                className={styles.familyChip}
                aria-pressed={families.includes(item.family)}
                aria-label={english ? `${item.family}, ${item.count} models` : `${item.family}，${item.count} 个模型`}
                onClick={() => toggleFamily(item.family)}
              >
                <i aria-hidden="true" style={{ backgroundColor: item.color }} />
                <span>{item.family}</span><b>{item.count}</b>
              </button>
            ))}
          </div>
          <label className={styles.familySelectWrap}>
            <span className={styles.srOnly}>{english ? 'Model family' : '模型家族'}</span>
            <select
              className={styles.familySelect}
              value={families.length === 1 ? families[0] : ''}
              onChange={event => {
                const next = event.target.value;
                setFilterMode('single');
                setFamilies(next ? [next] : []);
              }}
            >
              <option value="">{english ? `ALL ${availableModels.length}` : `全部 ${availableModels.length}`}</option>
              {familyStats.map(item => (
                <option key={item.family} value={item.family}>
                  {item.family} · {item.count}
                </option>
              ))}
            </select>
          </label>
          <div className={styles.filterMode} role="group" aria-label={english ? 'Selection mode' : '筛选方式'}>
            <button type="button" aria-pressed={filterMode === 'multi'} onClick={() => chooseMode('multi')}>
              {english ? 'MULTI' : '多选'}
            </button>
            <button type="button" aria-pressed={filterMode === 'single'} onClick={() => chooseMode('single')}>
              {english ? 'SINGLE' : '单选'}
            </button>
          </div>
        </div>
        <div className={styles.dockInfo}>
          <button
            type="button"
            className={styles.methodToggle}
            aria-expanded={panel === 'method'}
            aria-controls={panel === 'method' ? 'killline-data-panel' : undefined}
            data-killline-panel-trigger
            onClick={event => {
              panelTriggerRef.current = event.currentTarget;
              setPanel(current => current === 'method' ? null : 'method');
            }}
          >
            {english ? 'Data guide' : '数据口径'}
          </button>
          <button
            type="button"
            className={styles.pending}
            aria-expanded={panel === 'release'}
            aria-controls={panel === 'release' ? 'killline-data-panel' : undefined}
            aria-label={english ? `New model: ${KILLLINE_PENDING.name}` : `新模型：${KILLLINE_PENDING.name}`}
            data-killline-panel-trigger
            onClick={event => {
              panelTriggerRef.current = event.currentTarget;
              setPanel(current => current === 'release' ? null : 'release');
            }}
          >
            <i aria-hidden="true" />
            {english ? 'New model' : '新模型'}
          </button>
          <span className={styles.dockCount} aria-live="polite">
            {shownModelCount}/{availableModels.length}<span>{english ? ' models' : ' 个模型'}</span>
          </span>
          <button
            ref={dockToggleRef}
            type="button"
            className={styles.collapse}
            aria-label={english ? 'Hide control bar' : '收起控制条'}
            aria-expanded="true"
            aria-controls="killline-dock-panel"
            onClick={toggleDock}
          >
            <svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2.5 7.5 6 4l3.5 3.5" /></svg>
          </button>
        </div>
        {panel ? (
          <div
            ref={panelRef}
            className={styles.dataPanel}
            id="killline-data-panel"
            role="region"
            aria-label={panel === 'method' ? (english ? 'Chart methodology' : '图表数据口径') : KILLLINE_PENDING.name}
          >
            {panel === 'method' ? (
              <>
                <h2>{english ? 'Chart methodology' : '图表数据口径'}</h2>
                <p>
                  {english
                    ? `Artificial Analysis ${KILLLINE_SOURCE.version} · ${KILLLINE_SOURCE.snapshot} snapshot + 2023–2026 mainstream catalog · ${KILLLINE_MODEL_COUNT} models, ${KILLLINE_POINT_COUNT} configurations.`
                    : `Artificial Analysis ${KILLLINE_SOURCE.version}（${KILLLINE_SOURCE.snapshot}）基准 + 2023–2026 主流大模型历代谱系 · 共 ${KILLLINE_MODEL_COUNT} 个模型、${KILLLINE_POINT_COUNT} 个配置。`}
                </p>
                <p>
                  {english
                    ? 'X: weighted benchmark cost per task (USD, logarithmic). Y: unified composite score aligned to AA Intelligence Index v5.0.2. Z: chart effort slots. Legacy and newly released models outside the snapshot are aligned onto the same composite scale.'
                    : 'X 轴为基准任务加权平均成本（美元，对数刻度），Y 轴为统一综合评分（对齐 AA Intelligence Index v5.0.2 刻度），Z 轴为图中档位。历代与最新模型均按同一综合评分口径对齐入图。'}
                </p>
                <p>
                  {english
                    ? `${KILLLINE_NO_COST_COUNT} models have no published cost. Hollow points at the left edge are excluded from the value frontier.`
                    : `${KILLLINE_NO_COST_COUNT} 个模型尚未公布成本，沿成本轴左端以空心点展示，计算性价比前沿时排除。`}
                </p>
                <p>
                  {english
                    ? `Click any model point to generate dynamic kill surfaces and a 3D kill volume from its (cost, index, effort) coordinates—marking every point it strictly dominates (higher cost, lower score, equal/higher effort). When nothing is selected, reference lines show index ≥ ${KILLLINE_SCORE_THRESHOLD} and cost ≤ $${KILLLINE_COST_THRESHOLD}.`
                    : `点击任意模型点，即以该点的三坐标（成本、综合分、推理档位）实时生成动态斩杀面与三维斩杀体，并标出所有被其严格斩杀的模型（更贵、分更低且档位不更低）。未选点时显示默认参考线（指数 ≥ ${KILLLINE_SCORE_THRESHOLD}、成本 ≤ $${KILLLINE_COST_THRESHOLD}/任务）。`}
                </p>
                <p>
                  {english
                    ? 'The dashed frontier marks the strongest score available at each cost among visible points. Kill body volume is the percentage of the normalized chart box spanned by the model’s effort track.'
                    : '虚线为当前可见点的性价比前沿。斩杀体体量是某模型的档位轨迹所围体积占归一化坐标箱的百分比。'}
                </p>
                <a href={KILLLINE_SOURCE.methodologyUrl} target="_blank" rel="noopener noreferrer">
                  {english ? 'Artificial Analysis methodology ↗' : 'Artificial Analysis 评测方法 ↗'}
                </a>
              </>
            ) : (
              <>
                <h2>{KILLLINE_PENDING.name}</h2>
                <p>
                  {KILLLINE_PENDING.release} · {english ? 'DeepSeek self-reported · compared with 1017' : 'DeepSeek 自测 · 对比 1017'}
                </p>
                <ul className={styles.pendingList}>
                  {KILLLINE_PENDING.benchmarks.map(benchmark => (
                    <li key={benchmark.label}>
                      <span>{benchmark.label}</span>
                      <b>{benchmark.value.toFixed(1)}</b>
                      <em>{(benchmark.value - benchmark.previous).toLocaleString(english ? 'en' : 'zh', { signDisplay: 'always', minimumFractionDigits: 1, maximumFractionDigits: 1 })}</em>
                    </li>
                  ))}
                </ul>
                <div className={styles.lineage}>
                  <span>{english ? 'DEEPSEEK LINEAGE · AA COVERAGE' : 'DeepSeek 谱系 · AA 收录情况'}</span>
                  <ul>
                    {KILLLINE_DEEPSEEK_LINEAGE.map(row => (
                      <li key={row.id} data-status={row.status}>
                        <b>{row.name}</b>
                        <em>{row.release}</em>
                        <i>
                          {row.status === 'pending'
                            ? english ? 'PENDING' : '待评级'
                            : row.status === 'legacy'
                              ? row.score !== null
                                ? `INDEX ${row.score} · ${formatKillLineCost(row.cost ?? 0, english)}`
                                : english ? 'LEGACY' : '历史'
                              : `INDEX ${row.score} · ${formatKillLineCost(row.cost ?? 0, english)}`}
                        </i>
                      </li>
                    ))}
                  </ul>
                </div>
                <p>
                  {english
                    ? 'Full DeepSeek lineage (V2 → V2.5 → V3 → R1 → V3.1 → V3.2 → V4 → V4.1) is plotted on the unified composite scale. V4.1 Flash 1214 has been independently evaluated by Artificial Analysis (aligned index 41.0 at ~$0.86/task).'
                    : '图中已完整收录 DeepSeek 从 V2、V2.5、V3、R1、V3.1、V3.2 到 V4 / V4.1 的全部 14 代主力版本。V4.1 Flash 1214 已完成 Artificial Analysis 第三方实测（对齐统一刻度 41.0，每任务加权成本约 $0.86）。'}
                </p>
                <p>
                  {english
                    ? 'OSWorld V2.1 uses the 82-task offline subset. THU-ResearchMath is a private 65-problem set. The 1214 release has no score and cost pair in this Artificial Analysis snapshot.'
                    : 'OSWorld V2.1 使用 82 题离线子集，THU-ResearchMath 为 65 道私有测试题。当前 Artificial Analysis 快照没有 1214 的指数和成本坐标。'}
                </p>
                <a href={KILLLINE_PENDING.sourceUrl} target="_blank" rel="noopener noreferrer">
                  {english ? 'DeepSeek model card ↗' : 'DeepSeek 官方模型卡 ↗'}
                </a>
              </>
            )}
          </div>
        ) : null}
      </div>
      ) : (
        <button
          ref={dockToggleRef}
          type="button"
          className={styles.dockDot}
          aria-label={english ? 'Show control bar' : '展开控制条'}
          title={english ? 'Show control bar' : '展开控制条'}
          aria-expanded="false"
          onClick={toggleDock}
        >
          <svg viewBox="0 0 16 16" aria-hidden="true">
            <rect x="3" y="4" width="10" height="1.6" />
            <rect x="3" y="7.2" width="10" height="1.6" />
            <rect x="3" y="10.4" width="10" height="1.6" />
          </svg>
          <span className={styles.dockDotCount}>{shownModelCount}</span>
        </button>
      )}
    </section>
  );
}
