'use client';

import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { WorkbenchIcon } from './icons';
import { CoreAppArtwork } from './artwork-icons';
import {
  ACCENT_SWATCHES,
  WALLPAPER_OPTIONS,
  WIDGET_META,
  dropVisibleItem,
  moveVisibleItem,
  toggleListMember,
  type StudyAccent,
  type StudyColorScheme,
  type StudyCoreLayout,
  type StudyDensity,
  type StudyDesktopPrefs,
  type StudyLayoutPreset,
  type StudyWallpaper,
  type StudyWidgetId,
} from './desktop-prefs';
import type { WorkbenchCoreEntry, WorkbenchQuickAction } from './workbench-data';
import styles from './StudyWorkbenchHome.module.css';

type CustomizeTab = 'appearance' | 'widgets' | 'apps' | 'quick';

interface DesktopCustomizeSheetProps {
  open: boolean;
  english: boolean;
  prefs: StudyDesktopPrefs;
  coreEntries: WorkbenchCoreEntry[];
  quickActions: WorkbenchQuickAction[];
  onClose: () => void;
  onUpdate: (patch: Partial<StudyDesktopPrefs>) => void;
  onReset: () => void;
}

export default function DesktopCustomizeSheet({
  open, english, prefs, coreEntries, quickActions, onClose, onUpdate, onReset,
}: DesktopCustomizeSheetProps) {
  const [tab, setTab] = useState<CustomizeTab>('appearance');
  const [dragWidget, setDragWidget] = useState<StudyWidgetId | null>(null);
  const [dragApp, setDragApp] = useState<string | null>(null);
  const sheetRef = useRef<HTMLElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    // 打开抽屉时把焦点移到关闭按钮，保证键盘和屏幕阅读器用户立刻进入对话框。
    closeBtnRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key !== 'Tab' || !sheetRef.current) return;
      const focusables = Array.from(
        sheetRef.current.querySelectorAll<HTMLElement>(
          'button:not([disabled]), a[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      ).filter(el => el.offsetParent !== null);
      if (focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      const active = document.activeElement as HTMLElement | null;
      if (event.shiftKey) {
        if (!active || active === first || !sheetRef.current.contains(active)) {
          event.preventDefault();
          last.focus();
        }
      } else if (!active || active === last || !sheetRef.current.contains(active)) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const entryMap = new Map(coreEntries.map(item => [item.id, item]));
  const visibleWidgets = prefs.widgetOrder.filter(id => !prefs.hiddenWidgets.includes(id));
  const hiddenWidgets = prefs.widgetOrder.filter(id => prefs.hiddenWidgets.includes(id));

  const orderedApps = prefs.coreOrder.map(id => entryMap.get(id)).filter((item): item is WorkbenchCoreEntry => Boolean(item));
  const visibleApps = orderedApps.filter(item => !prefs.hiddenCore.includes(item.id));
  const hiddenApps = orderedApps.filter(item => prefs.hiddenCore.includes(item.id));

  const visibleQuick = quickActions.filter(item => !prefs.hiddenQuick.includes(item.id));
  const hiddenQuick = quickActions.filter(item => prefs.hiddenQuick.includes(item.id));

  const moveWidgetBy = (id: StudyWidgetId, delta: -1 | 1) => {
    onUpdate({ widgetOrder: moveVisibleItem(prefs.widgetOrder, prefs.hiddenWidgets, id, delta) });
  };

  const moveAppBy = (id: string, delta: -1 | 1) => {
    onUpdate({ coreOrder: moveVisibleItem(prefs.coreOrder, prefs.hiddenCore, id, delta) });
  };

  const schemeOptions: { id: StudyColorScheme; zh: string; en: string; icon: 'sun' | 'moon' | 'monitor' }[] = [
    { id: 'light', zh: '浅色', en: 'Light', icon: 'sun' },
    { id: 'dark', zh: '深色', en: 'Dark', icon: 'moon' },
    { id: 'system', zh: '跟随系统', en: 'System', icon: 'monitor' },
  ];

  const layoutOptions: { id: StudyLayoutPreset; zh: string; en: string; zhDesc: string; enDesc: string }[] = [
    { id: 'standard', zh: '标准三栏', en: 'Standard', zhDesc: '小组件 + 主窗 + 快捷', enDesc: 'Widgets + Main + Quick' },
    { id: 'focus', zh: '专注双栏', en: 'Focus', zhDesc: '收起左列小组件', enDesc: 'Hide left widget stack' },
    { id: 'wide', zh: '宽屏主窗', en: 'Wide', zhDesc: '主窗放宽，快捷置于下方', enDesc: 'Wide Launchpad window' },
  ];

  const coreLayoutOptions: { id: StudyCoreLayout; zh: string; en: string; zhDesc: string; enDesc: string }[] = [
    { id: 'bento', zh: '错落 Bento', en: 'Bento', zhDesc: '主推 + 标准 + 紧凑', enDesc: 'Hero + Standard + Compact' },
    { id: 'grid', zh: '等宽网格', en: 'Grid', zhDesc: '4 列 Launchpad', enDesc: '4-col Launchpad' },
    { id: 'list', zh: '双列清单', en: 'List', zhDesc: '紧凑横向条目', enDesc: 'Compact rows' },
  ];

  const densityOptions: { id: StudyDensity; zh: string; en: string }[] = [
    { id: 'comfortable', zh: '舒适', en: 'Comfortable' },
    { id: 'compact', zh: '紧凑', en: 'Compact' },
  ];

  return (
    <div className={styles.sheetBackdrop} role="presentation" onClick={event => {
      if (event.target === event.currentTarget) onClose();
    }}>
      <aside ref={sheetRef} className={styles.customizeSheet} role="dialog" aria-modal="true"
        aria-labelledby="study-customize-title" data-customize-sheet="true">
        <header className={styles.sheetHeader}>
          <div>
            <p className={styles.sheetKicker}>{english ? 'CUSTOMIZE' : '自定义工作台'}</p>
            <h2 id="study-customize-title">{english ? 'Personalize Desktop' : '编辑桌面与外观'}</h2>
          </div>
          <div className={styles.sheetHeadActions}>
            <button type="button" className={styles.sheetResetBtn} onClick={onReset}
              aria-label={english ? 'Reset desktop to defaults' : '恢复默认桌面设置'}>
              <WorkbenchIcon name="rotateCcw" size={13} />
              <span>{english ? 'Reset' : '恢复默认'}</span>
            </button>
            <button ref={closeBtnRef} type="button" className={styles.sheetCloseBtn} onClick={onClose}
              aria-label={english ? 'Close customize panel' : '关闭自定义面板'}>
              <WorkbenchIcon name="close" size={15} />
            </button>
          </div>
        </header>

        <div className={styles.sheetTabs} role="tablist" aria-label={english ? 'Customization sections' : '自定义分类'}>
          {([
            ['appearance', english ? 'Appearance' : '外观'],
            ['widgets', english ? 'Widgets' : '小组件'],
            ['apps', english ? 'Apps' : '核心应用'],
            ['quick', english ? 'Quick' : '快捷入口'],
          ] as [CustomizeTab, string][]).map(([id, label]) => (
            <button key={id} type="button" role="tab" aria-selected={tab === id}
              className={styles.sheetTab} onClick={() => setTab(id)}>
              {label}
            </button>
          ))}
        </div>

        <div className={styles.sheetBody}>
          {tab === 'appearance' && (
            <div className={styles.sheetSectionList}>
              <section className={styles.sheetBlock}>
                <h3>{english ? 'Color mode' : '外观模式'}</h3>
                <div className={styles.schemeGrid} role="group" aria-label={english ? 'Color mode' : '外观模式'}>
                  {schemeOptions.map(opt => (
                    <button key={opt.id} type="button" aria-pressed={prefs.colorScheme === opt.id}
                      data-scheme-option={opt.id}
                      className={styles.schemeBtn} onClick={() => onUpdate({ colorScheme: opt.id })}>
                      <WorkbenchIcon name={opt.icon} size={14} />
                      <span>{english ? opt.en : opt.zh}</span>
                    </button>
                  ))}
                </div>
              </section>

              <section className={styles.sheetBlock}>
                <h3>{english ? 'Desktop wallpaper' : '桌面材质壁纸'}</h3>
                <div className={styles.optionRow} role="group" aria-label={english ? 'Desktop wallpaper' : '桌面材质壁纸'}>
                  {WALLPAPER_OPTIONS.map((wp: { id: StudyWallpaper; zh: string; en: string }) => (
                    <button key={wp.id} type="button" aria-pressed={prefs.wallpaper === wp.id}
                      className={styles.pillChoice} onClick={() => onUpdate({ wallpaper: wp.id })}>
                      {english ? wp.en : wp.zh}
                    </button>
                  ))}
                </div>
              </section>

              <section className={styles.sheetBlock}>
                <h3>{english ? 'Accent color' : '系统强调色'}</h3>
                <div className={styles.swatchRow} role="group" aria-label={english ? 'Accent color' : '系统强调色'}>
                  {ACCENT_SWATCHES.map((sw: { id: StudyAccent; hex: string; zh: string; en: string }) => (
                    <button key={sw.id} type="button" aria-pressed={prefs.accent === sw.id}
                      className={styles.swatchBtn}
                      style={{ '--sw': sw.hex } as CSSProperties}
                      title={english ? sw.en : sw.zh}
                      aria-label={english ? sw.en : sw.zh}
                      onClick={() => onUpdate({ accent: sw.id })}>
                      {prefs.accent === sw.id && <WorkbenchIcon name="check" size={12} />}
                    </button>
                  ))}
                </div>
              </section>

              <section className={styles.sheetBlock}>
                <h3>{english ? 'Layout preset' : '桌面布局预设'}</h3>
                <div className={styles.layoutGrid} role="group" aria-label={english ? 'Layout preset' : '桌面布局预设'}>
                  {layoutOptions.map(opt => (
                    <button key={opt.id} type="button" aria-pressed={prefs.layout === opt.id}
                      className={styles.layoutBtn} onClick={() => onUpdate({ layout: opt.id })}>
                      <span className={styles.layoutWireframe} data-wireframe={opt.id} aria-hidden="true">
                        {opt.id === 'standard' && (
                          <>
                            <span className={styles.wfSide}><i /><i /><i /></span>
                            <span className={styles.wfMain} />
                            <span className={styles.wfRight} />
                          </>
                        )}
                        {opt.id === 'focus' && (
                          <>
                            <span className={styles.wfMain} />
                            <span className={styles.wfRight} />
                          </>
                        )}
                        {opt.id === 'wide' && (
                          <span className={styles.wfWideCol}>
                            <span className={styles.wfWideTop}>
                              <span className={styles.wfSide}><i /><i /></span>
                              <span className={styles.wfMain} />
                            </span>
                            <span className={styles.wfWideBottom} />
                          </span>
                        )}
                      </span>
                      <strong>{english ? opt.en : opt.zh}</strong>
                      <small>{english ? opt.enDesc : opt.zhDesc}</small>
                    </button>
                  ))}
                </div>
              </section>

              <section className={styles.sheetBlock}>
                <h3>{english ? 'Density' : '信息密度'}</h3>
                <div className={styles.optionRow} role="group" aria-label={english ? 'Density' : '信息密度'}>
                  {densityOptions.map(opt => (
                    <button key={opt.id} type="button" aria-pressed={prefs.density === opt.id}
                      className={styles.pillChoice} onClick={() => onUpdate({ density: opt.id })}>
                      {english ? opt.en : opt.zh}
                    </button>
                  ))}
                </div>
              </section>

              <section className={styles.sheetBlock}>
                <h3>{english ? 'Interface toggles' : '界面元素'}</h3>
                <div className={styles.toggleList}>
                  <button type="button" role="switch" aria-checked={prefs.showDock}
                    className={styles.switchRow} onClick={() => onUpdate({ showDock: !prefs.showDock })}>
                    <span>{english ? 'Show floating Dock' : '显示底部悬浮 Dock'}</span>
                    <i className={styles.switchTrack} aria-hidden="true"><b /></i>
                  </button>
                  <button type="button" role="switch" aria-checked={prefs.showCoreSubtitles}
                    className={styles.switchRow} onClick={() => onUpdate({ showCoreSubtitles: !prefs.showCoreSubtitles })}>
                    <span>{english ? 'Show app subtitles' : '显示核心应用副标题'}</span>
                    <i className={styles.switchTrack} aria-hidden="true"><b /></i>
                  </button>
                  <button type="button" role="switch" aria-checked={prefs.showStatusChips}
                    className={styles.switchRow} onClick={() => onUpdate({ showStatusChips: !prefs.showStatusChips })}>
                    <span>{english ? 'Show menu bar date' : '显示顶部菜单栏日期'}</span>
                    <i className={styles.switchTrack} aria-hidden="true"><b /></i>
                  </button>
                </div>
              </section>
            </div>
          )}

          {tab === 'widgets' && (
            <div className={styles.sheetSectionList}>
              <section className={styles.sheetBlock}>
                <h3>{english ? 'Active widgets (drag or use arrows)' : '已显示小组件（可拖拽或上下移动）'}</h3>
                <ul className={styles.manageList}>
                  {visibleWidgets.map((id, idx) => {
                    const meta = WIDGET_META[id];
                    return (
                      <li key={id} draggable
                        onDragStart={() => setDragWidget(id)}
                        onDragOver={event => event.preventDefault()}
                        onDrop={() => {
                          if (!dragWidget || dragWidget === id) return;
                          onUpdate({ widgetOrder: dropVisibleItem(prefs.widgetOrder, prefs.hiddenWidgets, dragWidget, id) });
                          setDragWidget(null);
                        }}
                        onDragEnd={() => setDragWidget(null)}
                        className={styles.manageRow}
                        data-manage-widget={id}>
                        <span className={styles.dragHandle} aria-hidden="true"><WorkbenchIcon name="grip" size={14} /></span>
                        <div className={styles.manageCopy}>
                          <strong>{english ? meta.en : meta.zh}</strong>
                          <small>{english ? meta.enDesc : meta.zhDesc}</small>
                        </div>
                        <div className={styles.manageBtns}>
                          <button type="button" className={styles.tinyIconBtn} disabled={idx === 0}
                            aria-label={english ? `Move ${meta.en} up` : `上移${meta.zh}`}
                            onClick={() => moveWidgetBy(id, -1)}>
                            <WorkbenchIcon name="chevronUp" size={13} />
                          </button>
                          <button type="button" className={styles.tinyIconBtn} disabled={idx === visibleWidgets.length - 1}
                            aria-label={english ? `Move ${meta.en} down` : `下移${meta.zh}`}
                            onClick={() => moveWidgetBy(id, 1)}>
                            <WorkbenchIcon name="chevronDown" size={13} />
                          </button>
                          <button type="button" className={styles.tinyIconBtn}
                            aria-label={english ? `Hide ${meta.en}` : `隐藏${meta.zh}`}
                            onClick={() => onUpdate({ hiddenWidgets: toggleListMember(prefs.hiddenWidgets, id) })}>
                            <WorkbenchIcon name="eyeOff" size={13} />
                          </button>
                        </div>
                      </li>
                    );
                  })}
                  {visibleWidgets.length === 0 && (
                    <li className={styles.emptyManage}>
                      {english ? 'All widgets are hidden. Restore any from below.' : '所有小组件已隐藏，可在下方组件库恢复。'}
                    </li>
                  )}
                </ul>
              </section>

              {hiddenWidgets.length > 0 && (
                <section className={styles.sheetBlock}>
                  <h3>{english ? 'Hidden widget library' : '已隐藏组件库'}</h3>
                  <ul className={styles.manageList}>
                    {hiddenWidgets.map(id => {
                      const meta = WIDGET_META[id];
                      return (
                        <li key={id} className={`${styles.manageRow} ${styles.manageRowHidden}`}>
                          <div className={styles.manageCopy}>
                            <strong>{english ? meta.en : meta.zh}</strong>
                            <small>{english ? meta.enDesc : meta.zhDesc}</small>
                          </div>
                          <button type="button" className={styles.restoreBtn}
                            onClick={() => onUpdate({ hiddenWidgets: toggleListMember(prefs.hiddenWidgets, id) })}>
                            <WorkbenchIcon name="eye" size={13} />
                            <span>{english ? 'Restore' : '恢复'}</span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </section>
              )}
            </div>
          )}

          {tab === 'apps' && (
            <div className={`${styles.sheetSectionList} ${styles.sheetSectionFill}`}>
              <section className={styles.sheetBlock}>
                <h3>{english ? 'Module layout' : '中央模块样式'}</h3>
                <div className={styles.layoutGrid} role="group" aria-label={english ? 'Module layout' : '中央模块样式'}>
                  {coreLayoutOptions.map(opt => (
                    <button key={opt.id} type="button" aria-pressed={prefs.coreLayout === opt.id}
                      data-core-layout-option={opt.id}
                      className={styles.layoutBtn} onClick={() => onUpdate({ coreLayout: opt.id })}>
                      <span className={styles.coreWireframe} data-core-wf={opt.id} aria-hidden="true">
                        {opt.id === 'bento' && (
                          <>
                            <span className={styles.cwfHeroRow}><i /><i /></span>
                            <span className={styles.cwfGridRow}><i /><i /><i /><i /></span>
                            <span className={styles.cwfCompactRow}><i /><i /><i /></span>
                          </>
                        )}
                        {opt.id === 'grid' && (
                          <>
                            <span className={styles.cwfGridRow}><i /><i /><i /><i /></span>
                            <span className={styles.cwfGridRow}><i /><i /><i /><i /></span>
                            <span className={styles.cwfGridRow}><i /><i /><i /><i /></span>
                          </>
                        )}
                        {opt.id === 'list' && (
                          <>
                            <span className={styles.cwfListRow}><i /><i /></span>
                            <span className={styles.cwfListRow}><i /><i /></span>
                            <span className={styles.cwfListRow}><i /><i /></span>
                            <span className={styles.cwfListRow}><i /><i /></span>
                          </>
                        )}
                      </span>
                      <strong>{english ? opt.en : opt.zh}</strong>
                      <small>{english ? opt.enDesc : opt.zhDesc}</small>
                    </button>
                  ))}
                </div>
              </section>

              <section className={`${styles.sheetBlock} ${styles.sheetBlockFill}`}>
                <h3>
                  {english
                    ? `Core apps (${visibleApps.length}/${orderedApps.length} · Dock shows first 8)`
                    : `核心应用（${visibleApps.length}/${orderedApps.length} · Dock 显示前 8 个）`}
                </h3>
                <ul className={`${styles.manageList} ${styles.manageListScroll}`}>
                  {visibleApps.map((entry, idx) => (
                    <li key={entry.id} draggable
                      onDragStart={() => setDragApp(entry.id)}
                      onDragOver={event => event.preventDefault()}
                      onDrop={() => {
                        if (!dragApp || dragApp === entry.id) return;
                        onUpdate({ coreOrder: dropVisibleItem(prefs.coreOrder, prefs.hiddenCore, dragApp, entry.id) });
                        setDragApp(null);
                      }}
                      onDragEnd={() => setDragApp(null)}
                      className={styles.manageRow}
                      data-manage-app={entry.id}>
                      <span className={styles.dragHandle} aria-hidden="true"><WorkbenchIcon name="grip" size={14} /></span>
                      <span className={styles.manageAppBadge} style={{ '--node': entry.accent } as CSSProperties}>
                        <CoreAppArtwork id={entry.id} size={20} />
                      </span>
                      <div className={styles.manageCopy}>
                        <strong>{english ? entry.en : entry.zh}</strong>
                        <small>{english ? entry.enSub : entry.zhSub}</small>
                      </div>
                      <div className={styles.manageBtns}>
                        <button type="button" className={styles.tinyIconBtn} disabled={idx === 0}
                          aria-label={english ? `Move ${entry.en} up` : `上移${entry.zh}`}
                          onClick={() => moveAppBy(entry.id, -1)}>
                          <WorkbenchIcon name="chevronUp" size={13} />
                        </button>
                        <button type="button" className={styles.tinyIconBtn} disabled={idx === visibleApps.length - 1}
                          aria-label={english ? `Move ${entry.en} down` : `下移${entry.zh}`}
                          onClick={() => moveAppBy(entry.id, 1)}>
                          <WorkbenchIcon name="chevronDown" size={13} />
                        </button>
                        <button type="button" className={styles.tinyIconBtn} disabled={visibleApps.length <= 1}
                          aria-label={english ? `Hide ${entry.en}` : `隐藏${entry.zh}`}
                          onClick={() => {
                            if (visibleApps.length <= 1) return;
                            onUpdate({ hiddenCore: toggleListMember(prefs.hiddenCore, entry.id) });
                          }}>
                          <WorkbenchIcon name="eyeOff" size={13} />
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              </section>

              {hiddenApps.length > 0 && (
                <section className={styles.sheetBlock}>
                  <h3>{english ? 'Hidden apps' : '已隐藏应用'}</h3>
                  <ul className={styles.manageList}>
                    {hiddenApps.map(entry => (
                      <li key={entry.id} className={`${styles.manageRow} ${styles.manageRowHidden}`}>
                        <span className={styles.manageAppBadge} style={{ '--node': entry.accent } as CSSProperties}>
                          <CoreAppArtwork id={entry.id} size={20} />
                        </span>
                        <div className={styles.manageCopy}>
                          <strong>{english ? entry.en : entry.zh}</strong>
                        </div>
                        <button type="button" className={styles.restoreBtn}
                          onClick={() => onUpdate({ hiddenCore: toggleListMember(prefs.hiddenCore, entry.id) })}>
                          <WorkbenchIcon name="eye" size={13} />
                          <span>{english ? 'Restore' : '恢复'}</span>
                        </button>
                      </li>
                    ))}
                  </ul>
                </section>
              )}
            </div>
          )}

          {tab === 'quick' && (
            <div className={styles.sheetSectionList}>
              <section className={styles.sheetBlock}>
                <h3>{english ? 'Quick access items' : '当前模式快捷入口（支持置顶与隐藏）'}</h3>
                <ul className={styles.manageList}>
                  {visibleQuick.map(action => {
                    const pinned = prefs.pinnedQuick.includes(action.id);
                    return (
                      <li key={action.id} className={styles.manageRow} data-manage-quick={action.id}>
                        <div className={styles.manageCopy}>
                          <strong>{english ? action.en : action.zh}</strong>
                          <small>{english ? action.enDesc : action.zhDesc}</small>
                        </div>
                        <div className={styles.manageBtns}>
                          <button type="button"
                            className={`${styles.tinyIconBtn} ${pinned ? styles.tinyIconBtnActive : ''}`}
                            aria-pressed={pinned}
                            aria-label={english ? `Pin ${action.en}` : `${pinned ? '取消置顶' : '置顶'}${action.zh}`}
                            onClick={() => onUpdate({ pinnedQuick: toggleListMember(prefs.pinnedQuick, action.id) })}>
                            <WorkbenchIcon name="pin" size={13} />
                          </button>
                          <button type="button" className={styles.tinyIconBtn}
                            aria-label={english ? `Hide ${action.en}` : `隐藏${action.zh}`}
                            onClick={() => onUpdate({ hiddenQuick: toggleListMember(prefs.hiddenQuick, action.id) })}>
                            <WorkbenchIcon name="eyeOff" size={13} />
                          </button>
                        </div>
                      </li>
                    );
                  })}
                  {visibleQuick.length === 0 && (
                    <li className={styles.emptyManage}>
                      {english ? 'All quick actions are hidden. Restore below.' : '所有快捷入口已隐藏，可在下方恢复。'}
                    </li>
                  )}
                </ul>
              </section>

              {hiddenQuick.length > 0 && (
                <section className={styles.sheetBlock}>
                  <h3>{english ? 'Hidden quick actions' : '已隐藏快捷入口'}</h3>
                  <ul className={styles.manageList}>
                    {hiddenQuick.map(action => (
                      <li key={action.id} className={`${styles.manageRow} ${styles.manageRowHidden}`}>
                        <div className={styles.manageCopy}>
                          <strong>{english ? action.en : action.zh}</strong>
                        </div>
                        <button type="button" className={styles.restoreBtn}
                          onClick={() => onUpdate({ hiddenQuick: toggleListMember(prefs.hiddenQuick, action.id) })}>
                          <WorkbenchIcon name="eye" size={13} />
                          <span>{english ? 'Restore' : '恢复'}</span>
                        </button>
                      </li>
                    ))}
                  </ul>
                </section>
              )}
            </div>
          )}
        </div>

        <footer className={styles.sheetFooter}>
          <span>{english ? 'Saved automatically in this browser.' : '设置自动保存在当前浏览器，刷新后保留。'}</span>
        </footer>
      </aside>
    </div>
  );
}
