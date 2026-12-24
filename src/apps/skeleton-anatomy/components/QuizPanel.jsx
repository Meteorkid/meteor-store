// @ts-nocheck
/* eslint-disable */
import { useState } from 'react'
import useStore, { getQuizPool } from '../store/useStore'
import { getBoneById, boneCategories } from '../data/boneData'
import { getBoneMeta } from '../data/boneAnatomyMeta'

const QUIZ_MODES = [
  { id: 'identify', labelZh: '识名', labelEn: 'Name' },
  { id: 'find', labelZh: '寻骨', labelEn: 'Find' },
  { id: 'relation', labelZh: '关系', labelEn: 'Joint' },
  { id: 'clinical', labelZh: '临床', labelEn: 'Clinic' },
]

function QuizBody({
  isZh,
  bone,
  meta,
  category,
  poolSize,
  quizModeType,
  quizInputMode,
  quizCorrectOptionId,
  quizOptions,
  quizResult,
  quizWrongBone,
  setQuizInputMode,
  submitQuizAttempt,
  nextQuizBone,
}) {
  const [showHint, setShowHint] = useState(false)
  const [inputValue, setInputValue] = useState('')

  const answerId = quizCorrectOptionId || bone.id
  const answerBone = getBoneById(answerId) || bone
  const answerMeta = getBoneMeta(answerBone.id)
  const wrongBoneObj = quizWrongBone ? getBoneById(quizWrongBone) : null

  const handleTextSubmit = () => {
    if (!inputValue.trim() || quizResult) return
    const q = inputValue.trim().toLowerCase()
    const isCorrect =
      q === bone.nameZh.toLowerCase() ||
      q === bone.nameEn.toLowerCase() ||
      q === bone.id.toLowerCase() ||
      Boolean(meta?.latinName && q === meta.latinName.toLowerCase()) ||
      Boolean(meta?.aliases?.some((a) => a.toLowerCase() === q))
    submitQuizAttempt(isCorrect)
  }

  const showOptions =
    quizModeType === 'relation' ||
    quizModeType === 'clinical' ||
    (quizModeType === 'identify' && quizInputMode === 'choice')

  return (
    <>
      <div className="quiz-question">
        {quizModeType === 'identify' && (
          <div className="quiz-prompt-row">
            <p>{isZh ? <>请识别 3D 中高亮的<strong>青色骨骼</strong>：</> : <>Identify the highlighted <strong>cyan bone</strong>:</>}</p>
            <div className="quiz-input-toggle">
              <button type="button" className={quizInputMode === 'choice' ? 'active' : ''} onClick={() => setQuizInputMode('choice')}>
                {isZh ? '选择' : 'Quiz'}
              </button>
              <button type="button" className={quizInputMode === 'text' ? 'active' : ''} onClick={() => setQuizInputMode('text')}>
                {isZh ? '输入' : 'Type'}
              </button>
            </div>
          </div>
        )}
        {quizModeType === 'find' && (
          <div className="quiz-find-target">
            <p className="quiz-find-tip">{isZh ? `请在 3D 模型中点击以下骨骼（共 ${poolSize} 块范围）：` : `Click this bone in 3D (${poolSize} pool):`}</p>
            <div className="quiz-find-name">{isZh ? bone.nameZh : bone.nameEn}</div>
            <div className="quiz-find-en">{isZh ? bone.nameEn : bone.nameZh}</div>
            {meta?.latinName && <div className="quiz-find-latin">{meta.latinName}</div>}
          </div>
        )}
        {quizModeType === 'relation' && (
          <div className="quiz-relation-target">
            <p>{isZh ? <>以下哪块骨骼与 3D 高亮的<strong>「{bone.nameZh}」</strong>直接构成关节？</> : <>Which bone articulates directly with <strong>{bone.nameEn}</strong>?</>}</p>
            <div className="quiz-find-en">{bone.nameEn} · {meta?.latinName}</div>
          </div>
        )}
        {quizModeType === 'clinical' && (
          <div className="quiz-clinical-target">
            <p className="quiz-clinical-badge">{isZh ? '临床病例推理' : 'Clinical Vignette'}</p>
            <p className="quiz-clinical-stem">{isZh ? (meta?.clinicalQuestion || bone.descriptionZh) : bone.descriptionEn}</p>
          </div>
        )}
        <div className="quiz-hint-area">
          <button type="button" className="quiz-hint-btn" onClick={() => setShowHint(!showHint)}>
            {showHint ? (isZh ? '隐藏提示' : 'Hide hint') : (isZh ? '显示提示' : 'Show hint')}
          </button>
          {showHint && (
            <div className="quiz-hint">
              <p>{isZh ? `分类：${category?.name}` : `Category: ${category?.nameEn}`}</p>
              <p>{isZh ? bone.descriptionZh.slice(0, 36) : bone.descriptionEn.slice(0, 60)}…</p>
            </div>
          )}
        </div>
      </div>

      {showOptions && (
        <div className="quiz-options">
          {quizOptions.map((optId) => {
            const opt = getBoneById(optId)
            if (!opt) return null
            const optMeta = getBoneMeta(optId)
            let statusClass = ''
            if (quizResult) {
              if (optId === answerId) statusClass = 'option-correct'
              else if (optId === quizWrongBone) statusClass = 'option-wrong'
            }
            return (
              <button
                key={optId}
                type="button"
                className={`quiz-option-btn ${statusClass}`}
                disabled={!!quizResult}
                onClick={() => submitQuizAttempt(optId === answerId, optId)}
              >
                <span className="opt-zh">{isZh ? opt.nameZh : opt.nameEn}</span>
                <span className="opt-en">{isZh ? opt.nameEn : opt.nameZh}{optMeta?.latinName ? ` · ${optMeta.latinName}` : ''}</span>
              </button>
            )
          })}
        </div>
      )}

      {quizModeType === 'identify' && quizInputMode === 'text' && (
        <div className="quiz-input-area">
          <input
            type="text"
            placeholder={isZh ? '输入中文、英文、拉丁名或缩写' : 'Name, Latin, or alias'}
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={(e) => { if (e.key === 'Enter') { if (quizResult) nextQuizBone(); else handleTextSubmit() } }}
            disabled={!!quizResult}
            autoFocus
          />
          {!quizResult && <button type="button" className="quiz-submit" onClick={handleTextSubmit}>{isZh ? '提交' : 'Submit'}</button>}
        </div>
      )}

      {quizResult && (
        <div className={`quiz-result ${quizResult}`}>
          {quizResult === 'correct' ? (
            <p>✓ {isZh ? '回答正确！' : 'Correct! '}<strong>{isZh ? answerBone.nameZh : answerBone.nameEn}</strong> ({isZh ? answerBone.nameEn : answerBone.nameZh})</p>
          ) : (
            <p>✕ {wrongBoneObj && isZh ? `你选了「${wrongBoneObj.nameZh}」，` : ''}{isZh ? '正确答案：' : 'Answer: '}<strong>{isZh ? answerBone.nameZh : answerBone.nameEn}</strong></p>
          )}
          <div className="quiz-answer-detail">
            <span className="info-category-badge">{isZh ? category?.name : category?.nameEn}</span>
            {answerMeta?.latinName && <div className="quiz-answer-latin">{answerMeta.latinName}</div>}
            <p>{isZh ? (answerMeta?.clinicalNote || answerBone.descriptionZh) : answerBone.descriptionEn}</p>
          </div>
          <button type="button" className="quiz-next" onClick={nextQuizBone}>{isZh ? '下一题 →' : 'Next →'}</button>
        </div>
      )}
    </>
  )
}

export default function QuizPanel({ locale = 'zh' }) {
  const isZh = locale !== 'en'
  const quizMode = useStore((s) => s.quizMode)
  const quizModeType = useStore((s) => s.quizModeType)
  const quizInputMode = useStore((s) => s.quizInputMode)
  const quizScope = useStore((s) => s.quizScope)
  const quizBone = useStore((s) => s.quizBone)
  const quizCorrectOptionId = useStore((s) => s.quizCorrectOptionId)
  const quizOptions = useStore((s) => s.quizOptions)
  const quizResult = useStore((s) => s.quizResult)
  const quizWrongBone = useStore((s) => s.quizWrongBone)
  const quizScore = useStore((s) => s.quizScore)
  const quizStreak = useStore((s) => s.quizStreak)
  const quizWrongList = useStore((s) => s.quizWrongList)
  const setQuizModeType = useStore((s) => s.setQuizModeType)
  const setQuizInputMode = useStore((s) => s.setQuizInputMode)
  const setQuizScope = useStore((s) => s.setQuizScope)
  const nextQuizBone = useStore((s) => s.nextQuizBone)
  const submitQuizAttempt = useStore((s) => s.submitQuizAttempt)
  const stopQuiz = useStore((s) => s.stopQuiz)
  const resetQuizScore = useStore((s) => s.resetQuizScore)
  const clearQuizWrongList = useStore((s) => s.clearQuizWrongList)

  if (!quizMode) return null
  const bone = quizBone ? getBoneById(quizBone) : null
  const meta = bone ? getBoneMeta(bone.id) : null
  const category = bone ? boneCategories.find((c) => c.id === bone.category) : null
  const poolSize = getQuizPool(quizScope, quizWrongList, quizModeType).length

  return (
    <div className="quiz-panel">
      <div className="quiz-header">
        <h3>{isZh ? '骨骼测验' : 'Bone Quiz'}</h3>
        <div className="quiz-score">
          {quizScore.correct} / {quizScore.total}
          {quizScore.total > 0 && <span className="quiz-accuracy">({Math.round((quizScore.correct / quizScore.total) * 100)}%)</span>}
          {quizStreak >= 2 && <span className="quiz-streak">🔥{quizStreak}</span>}
        </div>
        <button type="button" className="quiz-close" onClick={resetQuizScore} aria-label={isZh ? '重置分数' : 'Reset score'}>↺</button>
        <button type="button" className="quiz-close" onClick={stopQuiz} aria-label={isZh ? '退出测验' : 'Exit quiz'}>✕</button>
      </div>

      <div className="quiz-controls">
        <div className="quiz-mode-tabs">
          {QUIZ_MODES.map((m) => (
            <button key={m.id} type="button" className={`quiz-tab ${quizModeType === m.id ? 'active' : ''}`} onClick={() => setQuizModeType(m.id)}>
              {isZh ? m.labelZh : m.labelEn}
            </button>
          ))}
        </div>
        {quizModeType !== 'clinical' && (
          <select className="quiz-scope-select" value={quizScope} onChange={(e) => setQuizScope(e.target.value)} aria-label={isZh ? '出题范围' : 'Scope'}>
            <option value="mesh">{isZh ? '独立网格 (180)' : 'Mesh-backed (180)'}</option>
            <option value="all">{isZh ? '全部骨骼 (206)' : 'All bones (206)'}</option>
            <option value="wrong" disabled={quizWrongList.length === 0}>{isZh ? `错题复习 (${quizWrongList.length})` : `Mistakes (${quizWrongList.length})`}</option>
            {boneCategories.map((cat) => (
              <option key={cat.id} value={cat.id}>{isZh ? cat.name : cat.nameEn} ({cat.count})</option>
            ))}
          </select>
        )}
      </div>

      {quizWrongList.length > 0 && (
        <div className="quiz-wrong-bar">
          <span>{isZh ? `错题本：${quizWrongList.length} 块` : `Mistakes: ${quizWrongList.length}`}</span>
          <div className="quiz-wrong-actions">
            {quizScope !== 'wrong' && <button type="button" className="quiz-wrong-btn" onClick={() => setQuizScope('wrong')}>{isZh ? '去复习' : 'Review'}</button>}
            <button type="button" className="quiz-wrong-btn muted" onClick={clearQuizWrongList}>{isZh ? '清空' : 'Clear'}</button>
          </div>
        </div>
      )}

      {bone && (
        <QuizBody
          key={`${quizBone}-${quizModeType}-${quizCorrectOptionId || ''}`}
          isZh={isZh}
          bone={bone}
          meta={meta}
          category={category}
          poolSize={poolSize}
          quizModeType={quizModeType}
          quizInputMode={quizInputMode}
          quizCorrectOptionId={quizCorrectOptionId}
          quizOptions={quizOptions}
          quizResult={quizResult}
          quizWrongBone={quizWrongBone}
          setQuizInputMode={setQuizInputMode}
          submitQuizAttempt={submitQuizAttempt}
          nextQuizBone={nextQuizBone}
        />
      )}
    </div>
  )
}
