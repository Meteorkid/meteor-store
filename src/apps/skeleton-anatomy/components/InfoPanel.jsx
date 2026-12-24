// @ts-nocheck
/* eslint-disable */
import { useEffect, useRef } from 'react'
import useStore from '../store/useStore'
import { bones, getBoneById, boneCategories } from '../data/boneData'
import { getBoneMeta } from '../data/boneAnatomyMeta'
import { getVerifiedFmaId } from '../data/bp3dManifest'
import { EAR_OSSICLE_IDS, ESTIMATED_BONE_IDS, getPairedBoneId } from '../utils/meshBoneMap'

const ALL_BONE_IDS = new Set(bones.map((b) => b.id))
const EAR_OSSICLE_SET = new Set(EAR_OSSICLE_IDS)

export default function InfoPanel({ locale = 'zh' }) {
  const isZh = locale !== 'en'
  const modelMode = useStore((s) => s.modelMode)
  const selectedBone = useStore((s) => s.selectedBone)
  const selectedExtra = useStore((s) => s.selectedExtra)
  const selectedMultiPart = useStore((s) => s.selectedMultiPart)
  const infoPanelOpen = useStore((s) => s.infoPanelOpen)
  const closePanels = useStore((s) => s.closePanels)
  const viewMode = useStore((s) => s.viewMode)
  const showArticulations = useStore((s) => s.showArticulations)
  const setViewMode = useStore((s) => s.setViewMode)
  const toggleShowArticulations = useStore((s) => s.toggleShowArticulations)
  const focusBone = useStore((s) => s.focusBone)
  const closeButtonRef = useRef(null)

  useEffect(() => {
    if (infoPanelOpen) closeButtonRef.current?.focus()
  }, [infoPanelOpen])

  const closeButton = (
    <button
      ref={closeButtonRef}
      type="button"
      className="drawer-close"
      onClick={closePanels}
      aria-label={isZh ? '关闭骨骼详情' : 'Close details'}
    >
      <span aria-hidden="true">✕</span>
    </button>
  )

  if (modelMode === 'male' || modelMode === 'female') {
    const className = ['info-panel', selectedMultiPart ? '' : 'collapsed', infoPanelOpen ? 'open' : ''].filter(Boolean).join(' ')
    if (!selectedMultiPart) {
      return (
        <div id="skeleton-info-panel" className={className} aria-label={isZh ? '结构详情' : 'Structure details'} role={infoPanelOpen ? 'dialog' : undefined} aria-modal={infoPanelOpen || undefined}>
          {closeButton}
          <div className="info-placeholder">
            <div className="info-icon" aria-hidden="true">🫀</div>
            <h3>{isZh ? '点击任意解剖结构查看详情' : 'Select a structure to view details'}</h3>
            <p>{isZh ? '左侧可调节六大系统显隐与透明度' : 'Use the sidebar to toggle system layers and opacity'}</p>
          </div>
        </div>
      )
    }
    return (
      <div id="skeleton-info-panel" className={className} aria-label={isZh ? '结构详情' : 'Structure details'} role={infoPanelOpen ? 'dialog' : undefined} aria-modal={infoPanelOpen || undefined}>
        {closeButton}
        <div className="info-header">
          <span className="info-category-badge">{selectedMultiPart.systemName}</span>
          <span className="info-mesh-badge mesh">CC BY 4.0</span>
        </div>
        <h2 className="info-bone-name-zh">{isZh ? selectedMultiPart.nameZh : selectedMultiPart.nameEn}</h2>
        <p className="info-bone-name-en">{isZh ? selectedMultiPart.nameEn : selectedMultiPart.nameZh}</p>
        <div className="info-section">
          <h4>{isZh ? '结构键名' : 'Key'}</h4>
          <p className="info-id">{selectedMultiPart.key}</p>
        </div>
        <div className="info-section">
          <h4>{isZh ? '来源许可' : 'Attribution'}</h4>
          <p>{isZh ? 'open-anatomy-3d（基于 BodyParts3D 4.0 © DBCLS 与 HuBMAP HRA，CC BY 4.0），仅供教学可视化。' : 'open-anatomy-3d (BodyParts3D 4.0 © DBCLS & HuBMAP HRA, CC BY 4.0).'}</p>
        </div>
      </div>
    )
  }

  if (selectedExtra) {
    const kindLabel = { disc: isZh ? '椎间盘' : 'Disc', cartilage: isZh ? '肋软骨' : 'Cartilage', sesamoid: isZh ? '籽骨' : 'Sesamoid' }[selectedExtra.kind] || 'Structure'
    const className = ['info-panel', infoPanelOpen ? 'open' : ''].filter(Boolean).join(' ')
    return (
      <div id="skeleton-info-panel" className={className} aria-label={isZh ? '骨骼详情' : 'Structure details'} role={infoPanelOpen ? 'dialog' : undefined} aria-modal={infoPanelOpen || undefined}>
        {closeButton}
        <div className="info-header">
          <span className="info-category-badge">{kindLabel}</span>
          <span className="info-mesh-badge mesh">{isZh ? '独立 3D 网格' : '3D Mesh'}</span>
        </div>
        <h2 className="info-bone-name-zh">{isZh ? selectedExtra.nameZh : selectedExtra.nameEn}</h2>
        <p className="info-bone-name-en">{isZh ? selectedExtra.nameEn : selectedExtra.nameZh}</p>
        {selectedExtra.fma && <p className="info-bone-name-latin">FMA · {selectedExtra.fma}</p>}
        <div className="info-section">
          <h4>{isZh ? '位置与功能' : 'Location and function'}</h4>
          <p>{isZh ? selectedExtra.descriptionZh : selectedExtra.descriptionEn}</p>
        </div>
        <div className="info-section">
          <h4>{isZh ? '数据来源' : 'Source'}</h4>
          <p>BodyParts3D 3.0 © DBCLS (CC BY-SA 2.1 JP), via organui/skeleton-3d.</p>
        </div>
      </div>
    )
  }

  const bone = selectedBone ? getBoneById(selectedBone) : null
  const category = bone ? boneCategories.find((c) => c.id === bone.category) : null
  const meta = bone ? getBoneMeta(bone.id) : null
  const fmaId = bone ? getVerifiedFmaId(bone.id) : null
  const pairedId = bone ? getPairedBoneId(bone.id, ALL_BONE_IDS) : null
  const pairedBone = pairedId ? getBoneById(pairedId) : null
  const estimatedSet = modelMode === 'bp3d' ? EAR_OSSICLE_SET : ESTIMATED_BONE_IDS
  const isEstimated = bone ? estimatedSet.has(bone.id) : false
  const isIsolated = viewMode === 'isolate'
  const articulatingBones = meta ? meta.articulations.map((id) => getBoneById(id)).filter(Boolean) : []

  const className = [
    'info-panel',
    bone ? '' : 'collapsed',
    infoPanelOpen ? 'open' : '',
  ].filter(Boolean).join(' ')

  if (!bone) {
    return (
      <div id="skeleton-info-panel" className={className} aria-label={isZh ? '骨骼详情' : 'Bone details'} role={infoPanelOpen ? 'dialog' : undefined} aria-modal={infoPanelOpen || undefined}>
        {closeButton}
        <div className="info-placeholder">
          <div className="info-icon" aria-hidden="true">🦴</div>
          <h3>{isZh ? '点击任意骨骼查看详情' : 'Select a bone to view details'}</h3>
          <p>{isZh ? '鼠标左键旋转 · 滚轮缩放 · 右键平移' : 'Drag to rotate · Scroll to zoom · Right-drag to pan'}</p>
        </div>
      </div>
    )
  }

  return (
    <div id="skeleton-info-panel" className={className} aria-label={isZh ? '骨骼详情' : 'Bone details'} role={infoPanelOpen ? 'dialog' : undefined} aria-modal={infoPanelOpen || undefined}>
      {closeButton}
      <div className="info-header">
        <span className="info-category-badge">
          {(isZh ? category?.name : category?.nameEn) || bone.category}
          {meta?.subGroupName && isZh ? ` · ${meta.subGroupName}` : ''}
        </span>
        <span className={`info-mesh-badge ${isEstimated ? 'estimated' : 'mesh'}`}>
          {isEstimated ? (isZh ? '估算定位' : 'Estimated') : (isZh ? '独立 3D 网格' : '3D Mesh')}
        </span>
      </div>

      <h2 className="info-bone-name-zh">{isZh ? bone.nameZh : bone.nameEn}</h2>
      <p className="info-bone-name-en">{isZh ? bone.nameEn : bone.nameZh}</p>
      {(meta?.latinName || fmaId) && (
        <p className="info-bone-name-latin">
          {meta?.latinName ? `TA2 · ${meta.latinName}` : ''}
          {fmaId ? ` · ${fmaId}` : ''}
        </p>
      )}

      <div className="info-actions">
        <button type="button" className="info-action-btn" onClick={() => focusBone(bone.id)}>
          {isZh ? '定位视角' : 'Focus'}
        </button>
        <button
          type="button"
          className={`info-action-btn ${isIsolated ? 'active' : ''}`}
          onClick={() => setViewMode(isIsolated ? 'normal' : 'isolate')}
        >
          {isIsolated ? (isZh ? '退出隔离' : 'Unisolate') : (isZh ? '隔离此骨' : 'Isolate')}
        </button>
        <button
          type="button"
          className={`info-action-btn ${viewMode === 'ghost' ? 'active' : ''}`}
          onClick={() => setViewMode(viewMode === 'ghost' ? 'normal' : 'ghost')}
        >
          {viewMode === 'ghost' ? (isZh ? '关闭透视' : 'Solid') : (isZh ? '透视周围' : 'X-Ray')}
        </button>
        <button
          type="button"
          className={`info-action-btn ${showArticulations ? 'active' : ''}`}
          onClick={toggleShowArticulations}
        >
          {showArticulations ? (isZh ? '关节联动 ✓' : 'Joints ✓') : (isZh ? '关节联动' : 'Joints')}
        </button>
        {pairedBone && (
          <button type="button" className="info-action-btn" onClick={() => focusBone(pairedBone.id)}>
            {isZh ? `对侧：${pairedBone.nameZh.slice(0, 1)}` : `Opposite`}
          </button>
        )}
      </div>

      <div className="info-section">
        <h4>{isZh ? '位置与功能' : 'Location and function'}</h4>
        <p>{isZh ? bone.descriptionZh : bone.descriptionEn}</p>
      </div>

      {meta?.clinicalNote && isZh && (
        <div className="info-section info-clinical">
          <h4>临床要点</h4>
          <p>{meta.clinicalNote}</p>
        </div>
      )}

      {meta?.landmarks?.length > 0 && isZh && (
        <div className="info-section">
          <h4>骨性标志</h4>
          <div className="info-chip-list">
            {meta.landmarks.map((lm) => <span key={lm} className="info-tag">{lm}</span>)}
          </div>
        </div>
      )}

      {articulatingBones.length > 0 && (
        <div className="info-section">
          <h4>{isZh ? `相邻关节骨 (${articulatingBones.length})` : `Articulations (${articulatingBones.length})`}</h4>
          <div className="info-chip-list">
            {articulatingBones.map((nb) => (
              <button key={nb.id} type="button" className="info-link-chip" onClick={() => focusBone(nb.id)}>
                {isZh ? nb.nameZh : nb.nameEn}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="info-section">
        <h4>{isZh ? 'Description' : '中文说明'}</h4>
        <p className="info-desc-en">{isZh ? bone.descriptionEn : bone.descriptionZh}</p>
      </div>

      <div className="info-section">
        <h4>{isZh ? '编号' : 'ID'}</h4>
        <p className="info-id">{bone.id}</p>
      </div>
    </div>
  )
}
