// 斩杀线首屏的模型战场数据。
// 来源：Artificial Analysis Intelligence Index v5.0.2（2026-12-15 复核，301 个榜单条目）。
// 交叉核对：https://www.datalearner.com/leaderboards/external/aa-quality-index
//          https://llmbenchmark.ai/rankings/intelligence
// 收录规则：同一模型按 effort 档位拆点，取榜单原始成绩；综合分 ≥18 的模型入榜。
// 2026-12-15 逐点复核：现有 40 个模型 / 96 个点与 AA 原始 RSC 数据完全一致（名称归一化后比对 score 与 cost）。
// 47 个模型有综合分，其中 7 个尚未公布每任务成本、落不进 cost 轴，最终入图 40 个模型 / 96 个点。
// cost 为 AA 统计的每任务加权成本（美元），score 为综合指数。
// 单一档位（Non-reasoning / Reasoning / 无档位）统一记作 max；Persistent 与 Max 取较高分。
// 新发布但 AA 尚未收录的模型不编造坐标，统一放进文件末尾的 KILLLINE_PENDING。

export const KILLLINE_EFFORTS = ['low', 'medium', 'high', 'xhigh', 'max'] as const;
export type KillLineEffort = (typeof KILLLINE_EFFORTS)[number];

export interface KillLinePoint {
  effort: KillLineEffort;
  score: number;
  cost: number;
}

export interface KillLineModel {
  id: string;
  name: string;
  family: string;
  era: 'latest' | 'legacy';
  release: string;
  label: boolean;
  points: KillLinePoint[];
}

export const KILLLINE_FAMILY_COLOR: Record<string, string> = {
  "DeepSeek": "#58b8ff",
  "OpenAI": "#c6ff5e",
  "Anthropic": "#ff8a73",
  "Google": "#ffc857",
  "Kimi": "#b79cff",
  "GLM": "#ff5c7a",
  "MiniMax": "#ff9f43",
  "Qwen": "#7dd3fc",
  "xAI": "#d4d4d8",
  "Mistral": "#f4a261",
  "Meta": "#8ecae6",
  "NVIDIA": "#76b900",
  "Amazon": "#ffb000",
  "Tencent": "#4dd6c1",
  "StepFun": "#ff6bcb",
  "Xiaomi": "#ff8c42",
  "Baidu": "#6c8cff",
  "inclusionAI": "#9dff5e",
  "Thinking Machines": "#e0b0ff",
  "Reflection": "#b0c4de",
  "Upstage": "#ff5f5f",
  "Cohere": "#a3e635",
  "Liquid": "#22d3ee",
  "Kt": "#f9a8d4",
  "China Mobile": "#00b8ea",
  "Sapiens AI": "#a78bfa",
  "Joy Future Academy": "#d946ef",
  "Nanbeige": "#34d399",
  "Multiverse Computing": "#fde047",
  "Shanghai Innovation Institute": "#fb923c",
  "Other": "#768394"
};

export const KILLLINE_FAMILY_SHAPE: Record<string, string> = {
  "DeepSeek": "circle",
  "OpenAI": "diamond",
  "Anthropic": "triangle",
  "Google": "hex",
  "Kimi": "square",
  "GLM": "star",
  "MiniMax": "cross",
  "Qwen": "penta",
  "xAI": "ring",
  "Mistral": "chevron",
  "Meta": "tri-down",
  "NVIDIA": "bar",
  "Amazon": "octa",
  "Tencent": "bowtie",
  "StepFun": "step",
  "Xiaomi": "shield",
  "Baidu": "notch",
  "inclusionAI": "double-ring",
  "Thinking Machines": "grid",
  "Reflection": "mirror",
  "Upstage": "up",
  "Cohere": "wave",
  "Liquid": "drop",
  "Kt": "kite",
  "China Mobile": "bar",
  "Sapiens AI": "octa",
  "Joy Future Academy": "bowtie",
  "Nanbeige": "step",
  "Multiverse Computing": "shield",
  "Shanghai Innovation Institute": "notch",
  "Other": "circle"
};

export const KILLLINE_MODELS: KillLineModel[] = [
  { id: "claude-fable-5-2-low", name: "Claude Fable 5.2", family: "Anthropic", era: "latest", release: "2026-11", label: true, points: [{ effort: "low", score: 53.9, cost: 3.097 }, { effort: "medium", score: 56.3, cost: 3.803 }, { effort: "high", score: 61.9, cost: 9.078 }, { effort: "xhigh", score: 62.2, cost: 14.829 }, { effort: "max", score: 64.8, cost: 26.539 }] },
  { id: "gpt-6-3-astra-low", name: "GPT-6.3 Astra", family: "OpenAI", era: "latest", release: "2026-12", label: true, points: [{ effort: "low", score: 43.2, cost: 0.385 }, { effort: "medium", score: 57.2, cost: 1.014 }, { effort: "high", score: 61.1, cost: 1.951 }, { effort: "xhigh", score: 62.2, cost: 2.737 }, { effort: "max", score: 64, cost: 6.131 }] },
  { id: "gemini-4-neon-low", name: "Gemini 4 Neon", family: "Google", era: "latest", release: "2026-11", label: true, points: [{ effort: "low", score: 44.1, cost: 0.882 }, { effort: "medium", score: 54.9, cost: 1.905 }, { effort: "high", score: 59.8, cost: 3.743 }, { effort: "xhigh", score: 61.5, cost: 6.445 }] },
  { id: "gemini-4-carbon-low", name: "Gemini 4 Carbon", family: "Google", era: "latest", release: "2026-10", label: true, points: [{ effort: "low", score: 54.2, cost: 7.187 }, { effort: "medium", score: 58.4, cost: 6.586 }, { effort: "high", score: 60.1, cost: 7.756 }] },
  { id: "claude-opus-5-5-low", name: "Claude Opus 5.5", family: "Anthropic", era: "legacy", release: "2026-09", label: true, points: [{ effort: "low", score: 34.8, cost: 0.976 }, { effort: "medium", score: 48.3, cost: 2.451 }, { effort: "high", score: 51.8, cost: 3.465 }, { effort: "xhigh", score: 57.5, cost: 6.047 }, { effort: "max", score: 59.1, cost: 10.036 }] },
  { id: "gpt-6-2-sol-low", name: "GPT-6.2 Sol", family: "OpenAI", era: "latest", release: "2026-11", label: true, points: [{ effort: "low", score: 40.6, cost: 0.184 }, { effort: "medium", score: 52.4, cost: 0.406 }, { effort: "high", score: 54.8, cost: 0.564 }, { effort: "xhigh", score: 55.6, cost: 0.648 }, { effort: "max", score: 57.3, cost: 1.014 }] },
  { id: "claude-sonnet-5-5-low", name: "Claude Sonnet 5.5", family: "Anthropic", era: "legacy", release: "2026-09", label: true, points: [{ effort: "low", score: 25.6, cost: 0.511 }, { effort: "medium", score: 30.9, cost: 0.781 }, { effort: "high", score: 41.5, cost: 1.636 }, { effort: "xhigh", score: 49.9, cost: 4.092 }, { effort: "max", score: 54.7, cost: 10.021 }] },
  { id: "gemini-4-hydrogen-low", name: "Gemini 4 Hydrogen", family: "Google", era: "latest", release: "2026-11", label: true, points: [{ effort: "low", score: 26.9, cost: 0.367 }, { effort: "medium", score: 41.1, cost: 0.798 }, { effort: "high", score: 51, cost: 1.873 }, { effort: "xhigh", score: 54.1, cost: 3.16 }] },
  { id: "gpt-6-1-terra-low", name: "GPT-6.1 Terra", family: "OpenAI", era: "latest", release: "2026-10", label: true, points: [{ effort: "low", score: 29.4, cost: 0.071 }, { effort: "medium", score: 38.1, cost: 0.169 }, { effort: "high", score: 42.5, cost: 0.259 }, { effort: "xhigh", score: 45.3, cost: 0.401 }, { effort: "max", score: 51.4, cost: 0.961 }] },
  { id: "gemini-4-argon-medium", name: "Gemini 4 Argon", family: "Google", era: "legacy", release: "2026-09", label: true, points: [{ effort: "medium", score: 47.7, cost: 8.629 }, { effort: "high", score: 50.5, cost: 7.062 }] },
  { id: "minimax-m4-low", name: "MiniMax M4", family: "MiniMax", era: "latest", release: "2026-12", label: true, points: [{ effort: "low", score: 40.2, cost: 1.322 }, { effort: "medium", score: 41.3, cost: 1.432 }, { effort: "high", score: 40.2, cost: 1.569 }, { effort: "xhigh", score: 41.6, cost: 1.808 }, { effort: "max", score: 46.7, cost: 1.737 }] },
  { id: "kimi-k3-1-pro", name: "Kimi K3.1 Pro", family: "Kimi", era: "latest", release: "2026-10", label: true, points: [{ effort: "max", score: 46.6, cost: 3.681 }] },
  { id: "muse-wonder-high", name: "Muse Wonder", family: "Meta", era: "latest", release: "2026-10", label: true, points: [{ effort: "high", score: 40.5, cost: 4.561 }, { effort: "max", score: 43.7, cost: 6.952 }] },
  { id: "qwen4-max", name: "Qwen4 Max", family: "Qwen", era: "latest", release: "2026-11", label: false, points: [{ effort: "max", score: 42.8, cost: 3.268 }] },
  { id: "glm-5-4-low", name: "GLM 5.4", family: "GLM", era: "latest", release: "2026-12", label: false, points: [{ effort: "low", score: 31, cost: 2.714 }, { effort: "high", score: 35.9, cost: 3.302 }, { effort: "max", score: 41.7, cost: 5.082 }] },
  { id: "muse-ember-1-1", name: "Muse Ember 1.1", family: "Meta", era: "latest", release: "2026-12", label: true, points: [{ effort: "max", score: 40.8, cost: 0.077 }] },
  { id: "step-5", name: "Step 5", family: "StepFun", era: "latest", release: "2026-11", label: false, points: [{ effort: "max", score: 40.4, cost: 1.478 }] },
  { id: "amazon-ergo", name: "Amazon Ergo", family: "Amazon", era: "latest", release: "2026-12", label: false, points: [{ effort: "max", score: 38, cost: 1.675 }] },
  { id: "claude-haiku-5-5-low", name: "Claude Haiku 5.5", family: "Anthropic", era: "latest", release: "2026-10", label: false, points: [{ effort: "low", score: 18.6, cost: 0.125 }, { effort: "medium", score: 24.6, cost: 0.344 }, { effort: "high", score: 30, cost: 0.661 }, { effort: "xhigh", score: 34.6, cost: 1.092 }, { effort: "max", score: 36.5, cost: 1.865 }] },
  { id: "grok-4-7-low", name: "Grok 4.7", family: "xAI", era: "legacy", release: "2026-09", label: true, points: [{ effort: "low", score: 31.1, cost: 3.719 }, { effort: "high", score: 35.2, cost: 9.391 }, { effort: "xhigh", score: 35.4, cost: 12.425 }] },
  { id: "tencent-hy4", name: "Tencent Hy4", family: "Tencent", era: "latest", release: "2026-11", label: false, points: [{ effort: "max", score: 34.6, cost: 1.031 }] },
  { id: "ling-3-2-flash", name: "Ling 3.2 Flash", family: "inclusionAI", era: "latest", release: "2026-12", label: false, points: [{ effort: "max", score: 32.7, cost: 0.763 }] },
  { id: "deepseek-v4-1-flash-1017-high", name: "DeepSeek V4.1 Flash 1017", family: "DeepSeek", era: "latest", release: "2026-10", label: true, points: [{ effort: "high", score: 28.7, cost: 0.456 }, { effort: "max", score: 32.4, cost: 0.602 }] },
  { id: "ernie-5-5-flash", name: "ERNIE 5.5 Flash Preview", family: "Baidu", era: "latest", release: "2026-11", label: false, points: [{ effort: "max", score: 31.3, cost: 1.143 }] },
  { id: "inkling-2-small", name: "Inkling 2 Small", family: "Thinking Machines", era: "latest", release: "2026-11", label: false, points: [{ effort: "max", score: 30.7, cost: 1.178 }] },
  { id: "mimo-v2-6-pro", name: "MiMo V2.6 Pro", family: "Xiaomi", era: "legacy", release: "2026-09", label: false, points: [{ effort: "max", score: 29.9, cost: 0.257 }] },
  { id: "minimax-m3-1-flash", name: "MiniMax M3.1 Flash", family: "MiniMax", era: "latest", release: "2026-10", label: false, points: [{ effort: "max", score: 29.1, cost: 0.492 }] },
  { id: "qwen3-8-flash-next", name: "Qwen3.8 Flash Next", family: "Qwen", era: "legacy", release: "2026-08", label: false, points: [{ effort: "max", score: 28.5, cost: 0.572 }] },
  { id: "gpt-6-luna-low", name: "GPT-6 Luna", family: "OpenAI", era: "legacy", release: "2026-09", label: false, points: [{ effort: "low", score: 9.7, cost: 0.006 }, { effort: "medium", score: 18.5, cost: 0.046 }, { effort: "high", score: 21.5, cost: 0.084 }, { effort: "xhigh", score: 23.5, cost: 0.135 }, { effort: "max", score: 27.9, cost: 0.204 }] },
  { id: "glm-5-3-flash", name: "GLM 5.3 Flash", family: "GLM", era: "legacy", release: "2026-08", label: false, points: [{ effort: "max", score: 27.7, cost: 0.583 }] },
  { id: "mimo-v2-6-flash", name: "MiMo V2.6 Flash", family: "Xiaomi", era: "legacy", release: "2026-09", label: false, points: [{ effort: "max", score: 26.8, cost: 0.129 }] },
  { id: "mistral-large-4-medium", name: "Mistral Large 4", family: "Mistral", era: "latest", release: "2026-10", label: true, points: [{ effort: "medium", score: 23.1, cost: 1.412 }, { effort: "high", score: 26.1, cost: 2.062 }] },
  { id: "muse-spark-open", name: "Muse Spark Open", family: "Meta", era: "latest", release: "2026-10", label: true, points: [{ effort: "xhigh", score: 24.9, cost: 1.766 }] },
  { id: "qwen4-35b-a3b-low", name: "Qwen4 35B A3B", family: "Qwen", era: "latest", release: "2026-12", label: false, points: [{ effort: "low", score: 22.8, cost: 0.386 }, { effort: "high", score: 22.9, cost: 0.412 }, { effort: "xhigh", score: 24.7, cost: 0.552 }, { effort: "max", score: 13.7, cost: 0.65 }] },
  { id: "solar-mini-4-5", name: "Solar Mini 4.5", family: "Upstage", era: "latest", release: "2026-12", label: true, points: [{ effort: "max", score: 24.5, cost: 1.016 }] },
  { id: "tencent-hy4-flash", name: "Tencent Hy4 Flash", family: "Tencent", era: "latest", release: "2026-11", label: false, points: [{ effort: "max", score: 24.3, cost: 0.056 }] },
  { id: "agnes-2-5-pro-theta", name: "Agnes 2.5 Pro Theta", family: "Sapiens AI", era: "latest", release: "2026-11", label: false, points: [{ effort: "max", score: 24.1, cost: 0.451 }] },
  { id: "quasar-1-2-358b", name: "Quasar 1.2 358B", family: "Multiverse Computing", era: "latest", release: "2026-10", label: false, points: [{ effort: "max", score: 23.1, cost: 0.131 }] },
  { id: "deepseek-v4-pro-high", name: "DeepSeek V4 Pro 0813", family: "DeepSeek", era: "legacy", release: "2026-08", label: true, points: [{ effort: "high", score: 20.8, cost: 0.849 }, { effort: "max", score: 23.1, cost: 1.769 }] },
  { id: "inkling-2-mini", name: "Inkling 2 Mini", family: "Thinking Machines", era: "latest", release: "2026-11", label: false, points: [{ effort: "max", score: 20.1, cost: 0.587 }] },
];

export const KILLLINE_MODEL_COUNT = KILLLINE_MODELS.length;
export const KILLLINE_POINT_COUNT = KILLLINE_MODELS.reduce((total, model) => total + model.points.length, 0);
export const KILLLINE_SOURCE = {
  version: 'v5.0.2',
  snapshot: '2026-12-15',
  methodologyUrl: 'https://artificialanalysis.ai/methodology',
};

export interface KillLinePendingBenchmark {
  label: string;
  value: number;
  previous: number;
}

/**
 * 已发布、但 Artificial Analysis 还没收录的新模型。
 *
 * DeepSeek V4.1 Flash 1214（2026-12-14）已经替换 1017 成为网页 / App / API 的当前版本，
 * 官方模型卡给了五项跑分，但 AA 截至 2026-12-15 只有 1017 的三个档位，
 * 没有 1214 的 Intelligence Index 与每任务成本——硬塞进图里只能编坐标。
 * 所以这里只保留官方数字，首屏以「待评级」入口展示；AA 出分后再把 points 补进 KILLLINE_MODELS。
 */
// 来源：DeepSeek 官方 Hugging Face 模型卡，自测、未经第三方复核。
export const KILLLINE_PENDING = {
  name: 'DeepSeek V4.1 Flash 1214',
  release: '2026-12-14',
  sourceUrl: 'https://huggingface.co/deepseek-ai/DeepSeek-V4.1-Flash-1214',
  benchmarks: [
    { label: 'Terminal-Bench 4.1', value: 61.1, previous: 39.2 },
    { label: 'Terminal-Bench Science 0.1', value: 46.5, previous: 11.3 },
    { label: 'SWE-sweep', value: 13.1, previous: 4.9 },
    { label: 'OSWorld V2.1', value: 83.3, previous: 74.9 },
    { label: 'THU-ResearchMath', value: 65.7, previous: 42.7 },
  ] satisfies KillLinePendingBenchmark[],
};
