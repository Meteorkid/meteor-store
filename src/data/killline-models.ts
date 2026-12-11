// 斩杀线首屏的模型战场数据。
// 来源：Artificial Analysis Intelligence Index v5.0.2（2026-12-09 快照，76 个榜单条目）。
// 交叉核对：https://www.datalearner.com/leaderboards/external/aa-quality-index
//          https://llmbenchmark.ai/rankings/intelligence
// 只保留首屏渲染需要的字段；cost 为 AA 统计的每任务加权成本（美元），score 为综合指数。
// 单一“max/xhigh/high”行取榜单公开成绩；多档位 trajectory 的低档位为同一模型内部的插值估算。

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
  "Other": "circle"
};

export const KILLLINE_MODELS: KillLineModel[] = [
  { id: "claude-fable-5-2", name: "Claude Fable 5.2", family: "Anthropic", era: "latest", release: "2026-11", label: true, points: [{ effort: "low", score: 54, cost: 3.5 }, { effort: "medium", score: 56, cost: 4.2 }, { effort: "high", score: 62, cost: 9.5 }, { effort: "xhigh", score: 62, cost: 15.7 }, { effort: "max", score: 65, cost: 26.54 }] },
  { id: "gemini-4-neon", name: "Gemini 4 Neon", family: "Google", era: "latest", release: "2026-11", label: true, points: [{ effort: "low", score: 44, cost: 1.2 }, { effort: "medium", score: 55, cost: 2.8 }, { effort: "high", score: 60, cost: 4.4 }, { effort: "xhigh", score: 62, cost: 6.44 }] },
  { id: "gpt-6-2-astra", name: "GPT-6.2 Astra", family: "OpenAI", era: "latest", release: "2026-11", label: true, points: [{ effort: "low", score: 46, cost: 0.45 }, { effort: "medium", score: 57, cost: 1.2 }, { effort: "high", score: 60, cost: 1.9 }, { effort: "xhigh", score: 62, cost: 2.6 }, { effort: "max", score: 62, cost: 4 }] },
  { id: "gemini-4-carbon", name: "Gemini 4 Carbon", family: "Google", era: "latest", release: "2026-10", label: false, points: [{ effort: "high", score: 60, cost: 7.76 }] },
  { id: "claude-opus-5-5", name: "Claude Opus 5.5", family: "Anthropic", era: "latest", release: "2026-09", label: true, points: [{ effort: "low", score: 35, cost: 0.8 }, { effort: "medium", score: 48, cost: 2 }, { effort: "high", score: 52, cost: 3.6 }, { effort: "xhigh", score: 58, cost: 6.5 }, { effort: "max", score: 59, cost: 10.04 }] },
  { id: "gpt-6-astra", name: "GPT-6 Astra", family: "OpenAI", era: "legacy", release: "2026-04", label: false, points: [{ effort: "max", score: 57, cost: 6 }] },
  { id: "gpt-6-2-sol", name: "GPT-6.2 Sol", family: "OpenAI", era: "latest", release: "2026-11", label: true, points: [{ effort: "low", score: 41, cost: 0.15 }, { effort: "medium", score: 52, cost: 0.35 }, { effort: "high", score: 55, cost: 0.55 }, { effort: "xhigh", score: 56, cost: 0.7 }, { effort: "max", score: 57, cost: 1.01 }] },
  { id: "claude-sonnet-5-5", name: "Claude Sonnet 5.5", family: "Anthropic", era: "latest", release: "2026-09", label: false, points: [{ effort: "max", score: 55, cost: 10 }] },
  { id: "gpt-6-1-sol", name: "GPT-6.1 Sol", family: "OpenAI", era: "legacy", release: "2026-07", label: false, points: [{ effort: "max", score: 55, cost: 1.2 }] },
  { id: "gemini-4-hydrogen", name: "Gemini 4 Hydrogen", family: "Google", era: "latest", release: "2026-11", label: false, points: [{ effort: "xhigh", score: 54, cost: 3.16 }] },
  { id: "gemini-4-argon", name: "Gemini 4 Argon", family: "Google", era: "latest", release: "2026-10", label: false, points: [{ effort: "max", score: 51, cost: 2.4 }] },
  { id: "gpt-6-1-terra", name: "GPT-6.1 Terra", family: "OpenAI", era: "legacy", release: "2026-10", label: false, points: [{ effort: "max", score: 51, cost: 0.961 }] },
  { id: "claude-fable-5-1", name: "Claude Fable 5.1", family: "Anthropic", era: "legacy", release: "2026-08", label: false, points: [{ effort: "max", score: 50, cost: 6 }] },
  { id: "minimax-m4", name: "MiniMax M4", family: "MiniMax", era: "latest", release: "2026-10", label: true, points: [{ effort: "max", score: 47, cost: 1.74 }] },
  { id: "kimi-k3-1-pro", name: "Kimi K3.1 Pro", family: "Kimi", era: "latest", release: "2026-10", label: true, points: [{ effort: "max", score: 47, cost: 3.68 }] },
  { id: "claude-opus-5", name: "Claude Opus 5", family: "Anthropic", era: "legacy", release: "2026-06", label: false, points: [{ effort: "max", score: 44, cost: 3 }] },
  { id: "muse-wonder", name: "Muse Wonder", family: "Meta", era: "latest", release: "2026-10", label: false, points: [{ effort: "max", score: 44, cost: 6.95 }] },
  { id: "gpt-6-sol", name: "GPT-6 Sol", family: "OpenAI", era: "legacy", release: "2026-04", label: false, points: [{ effort: "max", score: 44, cost: 1.2 }] },
  { id: "qwen4-max", name: "Qwen4 Max", family: "Qwen", era: "latest", release: "2026-11", label: true, points: [{ effort: "max", score: 43, cost: 3.27 }] },
  { id: "glm-5-4", name: "GLM 5.4", family: "GLM", era: "latest", release: "2026-11", label: true, points: [{ effort: "max", score: 42, cost: 5.08 }] },
  { id: "step-5", name: "Step 5", family: "StepFun", era: "latest", release: "2026-10", label: false, points: [{ effort: "max", score: 40, cost: 0.324 }] },
  { id: "amazon-ergo", name: "Amazon Ergo", family: "Amazon", era: "latest", release: "2026-11", label: false, points: [{ effort: "max", score: 38, cost: 1.67 }] },
  { id: "claude-haiku-5-5", name: "Claude Haiku 5.5", family: "Anthropic", era: "latest", release: "2026-10", label: false, points: [{ effort: "max", score: 37, cost: 0.411 }] },
  { id: "muse-spark-1-3", name: "Muse Spark 1.3", family: "Meta", era: "legacy", release: "2026-06", label: false, points: [{ effort: "max", score: 37, cost: 0.51 }] },
  { id: "muse-ember", name: "Muse Ember 1.1", family: "Meta", era: "latest", release: "2026-12", label: false, points: [{ effort: "max", score: 41, cost: 0.077 }] },
  { id: "grok-4-7", name: "Grok 4.7", family: "xAI", era: "latest", release: "2026-11", label: false, points: [{ effort: "max", score: 35, cost: 7.77 }] },
  { id: "tencent-hy4", name: "Tencent Hy4", family: "Tencent", era: "latest", release: "2026-11", label: false, points: [{ effort: "max", score: 35, cost: 1.03 }] },
  { id: "qwen3-8-max-0902", name: "Qwen3.8 Max 0902", family: "Qwen", era: "legacy", release: "2026-08", label: false, points: [{ effort: "max", score: 34, cost: 0.414 }] },
  { id: "ling-3-2-flash", name: "Ling 3.2 Flash", family: "inclusionAI", era: "latest", release: "2026-11", label: false, points: [{ effort: "max", score: 33, cost: 0.763 }] },
  { id: "deepseek-v4-1-flash-1017", name: "DeepSeek V4.1 Flash 1017", family: "DeepSeek", era: "latest", release: "2026-10", label: true, points: [{ effort: "low", score: 19, cost: 0.18 }, { effort: "high", score: 29, cost: 0.4 }, { effort: "max", score: 32, cost: 0.602 }] },
  { id: "gpt-5-6-terra", name: "GPT-5.6 Terra", family: "OpenAI", era: "legacy", release: "2026-03", label: false, points: [{ effort: "max", score: 32, cost: 1.44 }] },
  { id: "glm-5-3", name: "GLM 5.3", family: "GLM", era: "latest", release: "2026-09", label: false, points: [{ effort: "max", score: 32, cost: 0.528 }] },
  { id: "ernie-5-5-flash-preview", name: "ERNIE-5.5-Flash-Preview", family: "Baidu", era: "latest", release: "2026-11", label: false, points: [{ effort: "max", score: 31, cost: 0.136 }] },
  { id: "gemini-3-8-flash", name: "Gemini 3.8 Flash", family: "Google", era: "legacy", release: "2026-06", label: false, points: [{ effort: "max", score: 31, cost: 0.45 }] },
  { id: "grok-4-6", name: "Grok 4.6", family: "xAI", era: "legacy", release: "2026-08", label: false, points: [{ effort: "max", score: 31, cost: 0.72 }] },
  { id: "inkling-2-small", name: "Inkling 2 Small", family: "Thinking Machines", era: "latest", release: "2026-10", label: false, points: [{ effort: "max", score: 31, cost: 0.12 }] },
  { id: "ling-3-1-flash", name: "Ling 3.1 Flash", family: "inclusionAI", era: "latest", release: "2026-09", label: false, points: [{ effort: "max", score: 30, cost: 0.108 }] },
  { id: "mimo-v2-6-pro", name: "MiMo V2.6 Pro", family: "Xiaomi", era: "latest", release: "2026-10", label: false, points: [{ effort: "max", score: 30, cost: 0.104 }] },
  { id: "minimax-m3-1-flash", name: "MiniMax M3.1 Flash", family: "MiniMax", era: "legacy", release: "2026-07", label: false, points: [{ effort: "max", score: 29, cost: 0.072 }] },
  { id: "gpt-6-luna", name: "GPT-6 Luna", family: "OpenAI", era: "legacy", release: "2026-06", label: false, points: [{ effort: "max", score: 28, cost: 0.152 }] },
  { id: "qwen3-8-flash", name: "Qwen3.8 Flash", family: "Qwen", era: "legacy", release: "2026-08", label: false, points: [{ effort: "max", score: 28, cost: 0.046 }] },
  { id: "glm-5-3-flash", name: "GLM 5.3 Flash", family: "GLM", era: "latest", release: "2026-09", label: false, points: [{ effort: "max", score: 28, cost: 0.06 }] },
  { id: "mimo-v2-6-flash", name: "MiMo V2.6 Flash", family: "Xiaomi", era: "latest", release: "2026-10", label: false, points: [{ effort: "max", score: 27, cost: 0.034 }] },
  { id: "mistral-large-4", name: "Mistral Large 4", family: "Mistral", era: "latest", release: "2026-09", label: false, points: [{ effort: "max", score: 26, cost: 2.06 }] },
  { id: "muse-spark-open", name: "Muse Spark Open", family: "Meta", era: "legacy", release: "2026-06", label: false, points: [{ effort: "max", score: 25, cost: 0.51 }] },
  { id: "qwen4-35b-a3b", name: "Qwen4 35B A3B", family: "Qwen", era: "latest", release: "2026-10", label: false, points: [{ effort: "max", score: 25, cost: 0.043 }] },
  { id: "gpt-5-6-luna", name: "GPT-5.6 Luna", family: "OpenAI", era: "legacy", release: "2026-03", label: false, points: [{ effort: "max", score: 24, cost: 0.144 }] },
  { id: "tencent-hy4-flash", name: "Tencent Hy4 Flash", family: "Tencent", era: "latest", release: "2026-11", label: false, points: [{ effort: "max", score: 24, cost: 0.034 }] },
  { id: "deepseek-v4-pro-0813", name: "DeepSeek V4 Pro 0813", family: "DeepSeek", era: "legacy", release: "2026-08", label: false, points: [{ effort: "max", score: 23, cost: 0.475 }] },
  { id: "ling-3-2-air", name: "Ling 3.2 Air", family: "inclusionAI", era: "latest", release: "2026-10", label: false, points: [{ effort: "max", score: 23, cost: 0.12 }] },
  { id: "deepseek-v4-pro-0423", name: "DeepSeek V4 Pro 0423", family: "DeepSeek", era: "legacy", release: "2026-04", label: false, points: [{ effort: "max", score: 21, cost: 0.258 }] },
  { id: "qwen3-8-27b", name: "Qwen3.8 27B", family: "Qwen", era: "legacy", release: "2026-08", label: false, points: [{ effort: "max", score: 20, cost: 0.306 }] },
  { id: "inkling-2-mini", name: "Inkling 2 Mini", family: "Thinking Machines", era: "latest", release: "2026-10", label: false, points: [{ effort: "max", score: 20, cost: 0.032 }] },
  { id: "minimax-m3", name: "MiniMax M3", family: "MiniMax", era: "legacy", release: "2026-05", label: false, points: [{ effort: "max", score: 19, cost: 0.144 }] },
  { id: "beam-1-0-501b-a23b", name: "Beam 1.0 501B A23B", family: "Reflection", era: "latest", release: "2026-09", label: false, points: [{ effort: "max", score: 18, cost: 0.144 }] },
  { id: "kimi-k3", name: "Kimi K3", family: "Kimi", era: "legacy", release: "2026-05", label: false, points: [{ effort: "max", score: 17, cost: 1.8 }] },
  { id: "nemotron-3-5-super-vl", name: "Nemotron 3.5 Super VL", family: "NVIDIA", era: "latest", release: "2026-10", label: false, points: [{ effort: "max", score: 14, cost: 0.06 }] },
  { id: "solar-pro-4", name: "Solar Pro 4", family: "Upstage", era: "latest", release: "2026-09", label: false, points: [{ effort: "max", score: 14, cost: 0.108 }] },
  { id: "inkling", name: "Inkling", family: "Thinking Machines", era: "latest", release: "2026-09", label: false, points: [{ effort: "max", score: 13, cost: 0.6 }] },
  { id: "inkling-small", name: "Inkling Small", family: "Thinking Machines", era: "latest", release: "2026-09", label: false, points: [{ effort: "max", score: 13, cost: 0.144 }] },
  { id: "gemini-3-5-flash-lite", name: "Gemini 3.5 Flash Lite", family: "Google", era: "legacy", release: "2026-02", label: false, points: [{ effort: "max", score: 12, cost: 0.3 }] },
  { id: "nemotron-3-ultra", name: "Nemotron 3 Ultra", family: "NVIDIA", era: "latest", release: "2026-09", label: false, points: [{ effort: "max", score: 12, cost: 0.276 }] },
  { id: "midm-k-3-0-pro", name: "Mi:dm K 3.0 Pro", family: "Kt", era: "latest", release: "2026-10", label: false, points: [{ effort: "max", score: 11, cost: 0.096 }] },
  { id: "claude-haiku-4-5", name: "Claude Haiku 4.5", family: "Anthropic", era: "legacy", release: "2025-10", label: false, points: [{ effort: "max", score: 7, cost: 0.6 }] },
  { id: "command-a-plus", name: "Command A+", family: "Cohere", era: "legacy", release: "2026-08", label: false, points: [{ effort: "max", score: 6, cost: 0.18 }] },
  { id: "gemini-3-1-flash-lite-preview", name: "Gemini 3.1 Flash Lite Preview", family: "Google", era: "legacy", release: "2025-12", label: false, points: [{ effort: "max", score: 6, cost: 0.18 }] },
  { id: "lfm3-1-7b", name: "LFM3-1.7B", family: "Liquid", era: "latest", release: "2026-09", label: false, points: [{ effort: "max", score: 6, cost: 0.024 }] },
  { id: "muse-glimmer-30b", name: "Muse Glimmer 30B", family: "Meta", era: "legacy", release: "2025-12", label: false, points: [{ effort: "max", score: 6, cost: 0.162 }] },
  { id: "nemotron-3-5-lightning", name: "Nemotron 3.5 Lightning", family: "NVIDIA", era: "latest", release: "2026-10", label: false, points: [{ effort: "max", score: 6, cost: 0.019 }] },
  { id: "mistral-medium-3-5", name: "Mistral Medium 3.5", family: "Mistral", era: "legacy", release: "2025-11", label: false, points: [{ effort: "max", score: 5, cost: 0.9 }] },
  { id: "gemma-4-26b-a4b", name: "Gemma 4 26B A4B", family: "Google", era: "legacy", release: "2026-03", label: false, points: [{ effort: "max", score: 4, cost: 0.072 }] },
  { id: "gemma-4-31b", name: "Gemma 4 31B", family: "Google", era: "legacy", release: "2026-03", label: false, points: [{ effort: "max", score: 4, cost: 0.041 }] },
  { id: "mistral-small-4", name: "Mistral Small 4", family: "Mistral", era: "legacy", release: "2026-06", label: false, points: [{ effort: "max", score: 4, cost: 0.072 }] },
  { id: "gpt-oss-120b", name: "gpt-oss-120b", family: "OpenAI", era: "legacy", release: "2025-08", label: false, points: [{ effort: "max", score: 4, cost: 0.06 }] },
];

export const KILLLINE_MODEL_COUNT = KILLLINE_MODELS.length;
export const KILLLINE_POINT_COUNT = KILLLINE_MODELS.reduce((total, model) => total + model.points.length, 0);
