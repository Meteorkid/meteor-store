// @ts-nocheck
/* eslint-disable */
import { useEffect, useRef, useState } from 'react'
import Canvas3D from './components/Canvas3D'
import Sidebar from './components/Sidebar'
import InfoPanel from './components/InfoPanel'
import QuizPanel from './components/QuizPanel'
import ClinicalGuideDrawer from './components/ClinicalGuideDrawer'
import useStore from './store/useStore'
import { configureModelBaseUrl } from './utils/gltfLoader'
import './App.css'

const MODEL_MODES = [
  { id: 'ct', labelZh: 'CT骨骼', labelEn: 'CT 183' },
  { id: 'bp3d', labelZh: '精细242', labelEn: 'BP3D 242' },
  { id: 'male', labelZh: '男多系统', labelEn: 'Male' },
  { id: 'female', labelZh: '女多系统', labelEn: 'Female' },
]

export default function App({ locale = 'zh', modelBaseUrl }) {
  // 在子组件首次渲染 3D 画布前同步写入模型基地址（R2 或同源回落）
  configureModelBaseUrl(modelBaseUrl)
  const isZh = locale !== 'en'
  const modelMode = useStore((s) => s.modelMode)
  const setModelMode = useStore((s) => s.setModelMode)
  const quizMode = useStore((s) => s.quizMode)
  const startQuiz = useStore((s) => s.startQuiz)
  const stopQuiz = useStore((s) => s.stopQuiz)
  const theme = useStore((s) => s.theme)
  const toggleTheme = useStore((s) => s.toggleTheme)
  const sidebarOpen = useStore((s) => s.sidebarOpen)
  const [guideOpen, setGuideOpen] = useState(false)
  const infoPanelOpen = useStore((s) => s.infoPanelOpen)
  const toggleSidebar = useStore((s) => s.toggleSidebar)
  const toggleInfoPanel = useStore((s) => s.toggleInfoPanel)
  const closePanels = useStore((s) => s.closePanels)
  const resetView = useStore((s) => s.resetView)
  const selectBone = useStore((s) => s.selectBone)
  const undoViewAction = useStore((s) => s.undoViewAction)
  const redoViewAction = useStore((s) => s.redoViewAction)
  const presentMode = useStore((s) => s.presentMode)
  const presentAutoRotate = useStore((s) => s.presentAutoRotate)
  const togglePresentMode = useStore((s) => s.togglePresentMode)
  const setPresentAutoRotate = useStore((s) => s.setPresentAutoRotate)
  const setMeasureMode = useStore((s) => s.setMeasureMode)
  const closeContextMenu = useStore((s) => s.closeContextMenu)

  const sidebarTriggerRef = useRef(null)
  const infoTriggerRef = useRef(null)
  const lastOpenRef = useRef(null)
  const isMultiSystem = modelMode === 'male' || modelMode === 'female'

  useEffect(() => {
    document.querySelectorAll('.skeleton-anatomy-root').forEach((el) => {
      el.setAttribute('data-theme', theme)
    })
  }, [theme])

  useEffect(() => {
    const onKeyDown = (e) => {
      const tag = e.target?.tagName
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return
      if ((e.metaKey || e.ctrlKey) && (e.key === 'z' || e.key === 'Z')) {
        e.preventDefault()
        if (e.shiftKey) redoViewAction()
        else undoViewAction()
        return
      }
      if (e.key === 'p' || e.key === 'P') {
        togglePresentMode()
        return
      }
      if (e.key === 'r' || e.key === 'R') {
        resetView()
        return
      }
      if (e.key === 'Escape') {
        const st = useStore.getState()
        if (st.contextMenu) {
          closeContextMenu()
        } else if (st.measureMode !== 'off') {
          setMeasureMode('off')
        } else if (st.presentMode) {
          togglePresentMode()
        } else {
          closePanels()
          selectBone(null)
        }
        return
      }
      if ((!sidebarOpen && !infoPanelOpen) || e.key !== 'Tab') return
      const panel = document.getElementById(sidebarOpen ? 'skeleton-sidebar' : 'skeleton-info-panel')
      const focusable = panel
        ? [...panel.querySelectorAll('button:not(:disabled), input:not(:disabled), [tabindex]:not([tabindex="-1"])')]
        : []
      if (focusable.length === 0) return
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [sidebarOpen, infoPanelOpen, closePanels, resetView, selectBone, undoViewAction, redoViewAction, togglePresentMode, setMeasureMode, closeContextMenu])

  useEffect(() => {
    const current = sidebarOpen ? 'sidebar' : infoPanelOpen ? 'info' : null
    const previous = lastOpenRef.current
    lastOpenRef.current = current
    if (previous && !current) {
      const trigger = previous === 'sidebar' ? sidebarTriggerRef.current : infoTriggerRef.current
      trigger?.focus()
    }
  }, [sidebarOpen, infoPanelOpen])

  return (
    <div className={`app ${presentMode ? 'is-presenting' : ''}`}>
      <header className="app-header">
        <button
          ref={sidebarTriggerRef}
          type="button"
          className="mobile-toggle"
          onClick={toggleSidebar}
          aria-label={sidebarOpen ? (isZh ? '关闭骨骼列表' : 'Close bone list') : (isZh ? '打开骨骼列表' : 'Open bone list')}
          aria-expanded={sidebarOpen}
          aria-controls="skeleton-sidebar"
        >
          <span aria-hidden="true">{sidebarOpen ? '✕' : '☰'}</span>
        </button>
        <h1>{isZh ? '人体骨骼 3D 图谱' : 'Human Anatomy 3D Atlas'}</h1>
        {isZh && <span className="app-subtitle">Human Anatomy 3D Atlas</span>}

        <div className="model-switcher" role="group" aria-label={isZh ? '切换 3D 模型' : 'Switch 3D model'}>
          {MODEL_MODES.map((m) => (
            <button
              key={m.id}
              type="button"
              className={`model-switch-btn ${modelMode === m.id ? 'active' : ''}`}
              onClick={() => setModelMode(m.id)}
            >
              {isZh ? m.labelZh : m.labelEn}
            </button>
          ))}
        </div>

        <div className="header-actions">
          <button
            type="button"
            className={`clin-ref-btn ${guideOpen ? 'active' : ''}`}
            onClick={() => setGuideOpen((v) => !v)}
            title={isZh ? '上肢神经损伤 / 下肢肌节 / 颅底孔裂 / 穿刺急救 / 手术入路速查表' : 'Bedside reference: nerves, myotomes, foramina, procedures & approaches'}
          >
            {isZh ? '临床速查' : 'Clin Ref'}
          </button>
          <button
            type="button"
            className={`quiz-toggle-btn ${quizMode ? 'active' : ''}`}
            onClick={quizMode ? stopQuiz : () => startQuiz()}
            title={isMultiSystem ? (isZh ? '开启多系统肌肉/器官/血管/神经互动测验' : 'Start multi-system anatomy quiz') : undefined}
          >
            {quizMode ? (isZh ? '退出测验' : 'Exit quiz') : (isZh ? '开始测验' : 'Start quiz')}
          </button>
          <button
            type="button"
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? (isZh ? '切换到浅色主题' : 'Switch to light theme') : (isZh ? '切换到深色主题' : 'Switch to dark theme')}
          >
            <span aria-hidden="true">{theme === 'dark' ? '☀' : '☾'}</span>
          </button>
          <button
            ref={infoTriggerRef}
            type="button"
            className="mobile-toggle"
            onClick={toggleInfoPanel}
            aria-label={infoPanelOpen ? (isZh ? '关闭骨骼详情' : 'Close bone details') : (isZh ? '打开骨骼详情' : 'Open bone details')}
            aria-expanded={infoPanelOpen}
            aria-controls="skeleton-info-panel"
          >
            <span aria-hidden="true">{infoPanelOpen ? '✕' : 'ℹ'}</span>
          </button>
        </div>
      </header>
      <div className="app-body">
        <Sidebar locale={locale} />
        <div className="canvas-container">
          <Canvas3D locale={locale} />
        </div>
        {quizMode ? <QuizPanel locale={locale} /> : <InfoPanel locale={locale} />}
      </div>
      <button
        type="button"
        className={`mobile-overlay ${(sidebarOpen || infoPanelOpen) ? 'visible' : ''}`}
        onClick={closePanels}
        aria-label={isZh ? '关闭面板' : 'Close panel'}
        tabIndex={(sidebarOpen || infoPanelOpen) ? 0 : -1}
      />
      {presentMode && (
        <div className="present-hud" role="toolbar" aria-label={isZh ? '演示模式控制' : 'Presentation controls'}>
          <span>{isZh ? '课堂演示模式' : 'Presentation'}</span>
          <button
            type="button"
            className="toolbar-btn toolbar-btn-compact"
            onClick={() => setPresentAutoRotate(!presentAutoRotate)}
          >
            {presentAutoRotate ? (isZh ? '⏸ 暂停' : '⏸ Pause') : (isZh ? '▶ 旋转' : '▶ Rotate')}
          </button>
          <button
            type="button"
            className="toolbar-btn active"
            onClick={togglePresentMode}
          >
            {isZh ? '退出演示 (Esc)' : 'Exit (Esc)'}
          </button>
        </div>
      )}
      <ClinicalGuideDrawer open={guideOpen} onClose={() => setGuideOpen(false)} locale={locale} />
    </div>
  )
}
