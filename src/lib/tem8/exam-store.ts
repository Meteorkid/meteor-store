import type { Tem8AnswerMap } from './types';

export type Tem8SelfScores = { translation: number | null; writing: number | null };

export type Tem8ExamState = {
  answers: Tem8AnswerMap;
  translation: string;
  writing: string;
  submitted: boolean;
  running: boolean;
  deadline: number | null;
  remaining: number;
  selfScores: Tem8SelfScores;
};

type SavedState = Tem8ExamState & { version: 1 };

type Listener = () => void;

function initialState(remaining: number): Tem8ExamState {
  return {
    answers: {},
    translation: '',
    writing: '',
    submitted: false,
    running: true,
    deadline: null,
    remaining,
    selfScores: { translation: null, writing: null },
  };
}

function clamp(value: unknown, min: number, max: number): number | null {
  return typeof value === 'number' && Number.isFinite(value) ? Math.min(max, Math.max(min, Math.round(value))) : null;
}

/**
 * 整卷状态放在 React 之外的 store 里：localStorage 是外部状态，
 * 按全站约定用 useSyncExternalStore 读取，不在 effect 里同步 setState。
 *
 * 计时用绝对 deadline，后台标签页被节流也不会少算；暂停时才把剩余秒数落盘。
 */
export function createTem8ExamStore(storageKey: string, durationMinutes: number) {
  const initialRemaining = durationMinutes * 60;
  const serverSnapshot = initialState(initialRemaining);

  const isClient = typeof window !== 'undefined';
  let state: Tem8ExamState = { ...initialState(initialRemaining), deadline: isClient ? Date.now() + initialRemaining * 1000 : null };
  const listeners = new Set<Listener>();
  let timer: ReturnType<typeof setInterval> | null = null;

  function load(): Tem8ExamState | null {
    if (!isClient) return null;
    try {
      const raw = window.localStorage.getItem(storageKey);
      if (!raw) return null;
      const saved = JSON.parse(raw) as Partial<SavedState>;
      if (saved.version !== 1) return null;
      const base: Tem8ExamState = {
        answers: saved.answers && typeof saved.answers === 'object' ? saved.answers : {},
        translation: typeof saved.translation === 'string' ? saved.translation : '',
        writing: typeof saved.writing === 'string' ? saved.writing : '',
        submitted: Boolean(saved.submitted),
        running: Boolean(saved.running),
        deadline: typeof saved.deadline === 'number' ? saved.deadline : null,
        remaining: typeof saved.remaining === 'number' ? saved.remaining : initialRemaining,
        selfScores: {
          translation: clamp(saved.selfScores?.translation, 0, 15),
          writing: clamp(saved.selfScores?.writing, 0, 20),
        },
      };
      if (base.submitted) return { ...base, running: false, deadline: null };
      if (base.running && base.deadline) {
        const left = Math.max(0, Math.round((base.deadline - Date.now()) / 1000));
        if (left <= 0) return { ...base, remaining: 0, running: false, deadline: null, submitted: true };
        return { ...base, remaining: left };
      }
      return { ...base, remaining: Math.max(0, base.remaining) };
    } catch {
      return null;
    }
  }

  const loaded = load();
  if (loaded) {
    state = loaded;
  } else if (isClient) {
    state = { ...initialState(initialRemaining), deadline: Date.now() + initialRemaining * 1000 };
  }

  function persist() {
    if (!isClient) return;
    try {
      const remaining = state.running && state.deadline
        ? Math.max(0, Math.round((state.deadline - Date.now()) / 1000))
        : state.remaining;
      const payload: SavedState = { version: 1, ...state, remaining };
      window.localStorage.setItem(storageKey, JSON.stringify(payload));
    } catch {
      // 隐私模式或配额不足时继续答题，只是不再跨刷新恢复。
    }
  }

  function emit() {
    listeners.forEach(listener => listener());
  }

  function setState(next: Tem8ExamState, save = true) {
    state = next;
    if (save) persist();
    emit();
  }

  function tick() {
    if (!state.running || !state.deadline || state.submitted) return;
    const left = Math.max(0, Math.round((state.deadline - Date.now()) / 1000));
    if (left === state.remaining) return;
    if (left <= 0) {
      setState({ ...state, remaining: 0, running: false, deadline: null, submitted: true });
    } else {
      setState({ ...state, remaining: left }, false);
    }
  }

  function ensureTimer() {
    if (timer !== null) return;
    timer = setInterval(tick, 500);
  }

  function stopTimerIfIdle() {
    if (listeners.size > 0 || timer === null) return;
    clearInterval(timer);
    timer = null;
  }

  return {
    subscribe(listener: Listener) {
      listeners.add(listener);
      ensureTimer();
      return () => {
        listeners.delete(listener);
        stopTimerIfIdle();
      };
    },
    getSnapshot: () => state,
    getServerSnapshot: () => serverSnapshot,
    patch(partial: Partial<Pick<Tem8ExamState, 'answers' | 'translation' | 'writing' | 'selfScores'>>) {
      const next = { ...state, ...partial };
      setState(next);
    },
    pause() {
      if (!state.running || !state.deadline) return;
      const left = Math.max(0, Math.round((state.deadline - Date.now()) / 1000));
      setState({ ...state, remaining: left, running: false, deadline: null });
    },
    resume() {
      if (state.submitted) return;
      setState({ ...state, deadline: Date.now() + state.remaining * 1000, running: true });
    },
    submit() {
      if (state.submitted) return;
      setState({ ...state, submitted: true, running: false, deadline: null });
    },
    reset() {
      if (isClient) {
        try {
          window.localStorage.removeItem(storageKey);
        } catch {
          // ignore
        }
      }
      setState({ ...initialState(initialRemaining), deadline: Date.now() + initialRemaining * 1000 });
    },
  };
}

export type Tem8ExamStore = ReturnType<typeof createTem8ExamStore>;
