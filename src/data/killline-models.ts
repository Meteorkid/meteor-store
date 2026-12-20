// 斩杀线首屏的模型战场数据。
// 基准口径：Artificial Analysis Intelligence Index（2026-12-20 快照，统一综合评分 0–70 制，对齐 v5.0.2 刻度），
// 完整保留 AA 实测模型并持续同步 2026-12 最新发布的旗舰/开源模型（Gemini Helium、Mistral 5 Flash/Nano、
// DeepSeek V4.1 Flash 1214 实测、Muse Glimmer 1.5、Hydra 1 Flash、INTELLECT-4、Doubao-Seed-2.1 等）与 2023–2026 历代谱系。
// 交叉核对：https://www.datalearner.com/leaderboards/external/aa-quality-index
//          https://llmbenchmark.ai/rankings/intelligence
// score 为统一综合评分（对齐 AA Intelligence Index v5.0.2），cost 为每任务加权成本（美元）。
// 未公布每任务成本的开放权重模型 cost 记为 0：渲染时贴成本轴左端、画成空心点，并在 tooltip 中注明「成本未公布」。
// 同一模型的各 effort 档位连成轨迹；non-reasoning 档在没有 low 档时占用 low 位（AA 的思考模式基线）。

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
  "IFM": "#34d399",
  "Nanbeige": "#fca5a5",
  "SHII": "#c084fc",
  "Joy Future": "#fda4af",
  "Sapiens": "#bef264",
  "Multiverse": "#818cf8",
  "China Mobile": "#67e8f9",
  "Apodex": "#6ee7b7",
  "OpenBMB": "#e879f9",
  "SKT": "#fcd34d",
  "LG": "#a5b4fc",
  "ByteDance": "#38bdf8",
  "01.AI": "#a78bfa",
  "Perplexity": "#20b2aa",
  "Prime Intellect": "#f472b6",
  "Other": "#768394",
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
  "IFM": "octa",
  "Nanbeige": "shield",
  "SHII": "notch",
  "Joy Future": "bowtie",
  "Sapiens": "kite",
  "Multiverse": "mirror",
  "China Mobile": "bar",
  "Apodex": "drop",
  "OpenBMB": "grid",
  "SKT": "up",
  "LG": "ring",
  "ByteDance": "kite",
  "01.AI": "drop",
  "Perplexity": "shield",
  "Prime Intellect": "double-ring",
  "Other": "circle",
};

export const KILLLINE_MODELS: KillLineModel[] = [
  { id: "claude-fable-5-2", name: "Claude Fable 5.2", family: "Anthropic", era: "latest", release: "2026-11", label: true, points: [{ effort: "low", score: 53.9, cost: 3.097 }, { effort: "medium", score: 56.3, cost: 3.803 }, { effort: "high", score: 61.9, cost: 9.078 }, { effort: "xhigh", score: 62.2, cost: 14.829 }, { effort: "max", score: 64.8, cost: 26.539 }] },
  { id: "gpt-6-3-astra", name: "GPT-6.3 Astra", family: "OpenAI", era: "latest", release: "2026-12", label: true, points: [{ effort: "low", score: 43.2, cost: 0.385 }, { effort: "medium", score: 57.2, cost: 1.014 }, { effort: "high", score: 61.1, cost: 1.951 }, { effort: "xhigh", score: 62.2, cost: 2.737 }, { effort: "max", score: 64, cost: 6.131 }] },
  { id: "gpt-6-2-astra", name: "GPT-6.2 Astra", family: "OpenAI", era: "legacy", release: "2026-11", label: false, points: [{ effort: "low", score: 46, cost: 0.45 }, { effort: "medium", score: 57, cost: 1.2 }, { effort: "high", score: 60, cost: 1.9 }, { effort: "xhigh", score: 62, cost: 2.6 }, { effort: "max", score: 62, cost: 4 }] },
  { id: "gemini-4-neon", name: "Gemini 4 Neon", family: "Google", era: "latest", release: "2026-11", label: true, points: [{ effort: "low", score: 44.1, cost: 0.882 }, { effort: "medium", score: 54.9, cost: 1.905 }, { effort: "high", score: 59.8, cost: 3.743 }, { effort: "xhigh", score: 61.5, cost: 6.445 }] },
  { id: "gemini-4-carbon", name: "Gemini 4 Carbon", family: "Google", era: "latest", release: "2026-10", label: false, points: [{ effort: "low", score: 54.2, cost: 7.187 }, { effort: "medium", score: 58.4, cost: 6.586 }, { effort: "high", score: 60.1, cost: 7.756 }] },
  { id: "claude-opus-5-5", name: "Claude Opus 5.5", family: "Anthropic", era: "latest", release: "2026-09", label: true, points: [{ effort: "low", score: 34.8, cost: 0.976 }, { effort: "medium", score: 48.3, cost: 2.451 }, { effort: "high", score: 51.8, cost: 3.465 }, { effort: "xhigh", score: 57.5, cost: 6.047 }, { effort: "max", score: 59.1, cost: 10.036 }] },
  { id: "gpt-6-2-sol", name: "GPT-6.2 Sol", family: "OpenAI", era: "latest", release: "2026-11", label: true, points: [{ effort: "low", score: 40.6, cost: 0.184 }, { effort: "medium", score: 52.4, cost: 0.406 }, { effort: "high", score: 54.8, cost: 0.564 }, { effort: "xhigh", score: 55.6, cost: 0.648 }, { effort: "max", score: 57.3, cost: 1.014 }] },
  { id: "gpt-6-astra", name: "GPT-6 Astra", family: "OpenAI", era: "legacy", release: "2026-04", label: false, points: [{ effort: "max", score: 57, cost: 6 }] },
  { id: "gpt-6-1-sol", name: "GPT-6.1 Sol", family: "OpenAI", era: "legacy", release: "2026-07", label: false, points: [{ effort: "max", score: 55, cost: 1.2 }] },
  { id: "claude-sonnet-5-5", name: "Claude Sonnet 5.5", family: "Anthropic", era: "latest", release: "2026-09", label: false, points: [{ effort: "low", score: 25.6, cost: 0.511 }, { effort: "medium", score: 30.9, cost: 0.781 }, { effort: "high", score: 41.5, cost: 1.636 }, { effort: "xhigh", score: 49.9, cost: 4.092 }, { effort: "max", score: 54.7, cost: 10.021 }] },
  { id: "gemini-4-hydrogen", name: "Gemini 4 Hydrogen", family: "Google", era: "latest", release: "2026-11", label: false, points: [{ effort: "low", score: 26.9, cost: 0.367 }, { effort: "medium", score: 41.1, cost: 0.798 }, { effort: "high", score: 51, cost: 1.873 }, { effort: "xhigh", score: 54.1, cost: 3.16 }] },
  { id: "gpt-6-1-terra", name: "GPT-6.1 Terra", family: "OpenAI", era: "latest", release: "2026-10", label: false, points: [{ effort: "low", score: 29.4, cost: 0.071 }, { effort: "medium", score: 38.1, cost: 0.169 }, { effort: "high", score: 42.5, cost: 0.259 }, { effort: "xhigh", score: 45.3, cost: 0.401 }, { effort: "max", score: 51.4, cost: 0.961 }] },
  { id: "gemini-4-argon", name: "Gemini 4 Argon", family: "Google", era: "latest", release: "2026-10", label: false, points: [{ effort: "medium", score: 47.7, cost: 8.629 }, { effort: "high", score: 50.5, cost: 7.062 }] },
  { id: "claude-fable-5-1", name: "Claude Fable 5.1", family: "Anthropic", era: "legacy", release: "2026-08", label: false, points: [{ effort: "max", score: 50, cost: 6 }] },
  { id: "muse-wonder-full", name: "Muse Wonder Full", family: "Meta", era: "latest", release: "2026-10", label: false, points: [{ effort: "max", score: 49.9, cost: 0 }] },
  { id: "minimax-m4", name: "MiniMax M4", family: "MiniMax", era: "latest", release: "2026-10", label: true, points: [{ effort: "low", score: 40.2, cost: 1.322 }, { effort: "medium", score: 41.3, cost: 1.432 }, { effort: "high", score: 40.2, cost: 1.569 }, { effort: "xhigh", score: 41.6, cost: 1.808 }, { effort: "max", score: 46.7, cost: 1.737 }] },
  { id: "kimi-k3-1-pro", name: "Kimi K3.1 Pro", family: "Kimi", era: "latest", release: "2026-10", label: true, points: [{ effort: "max", score: 46.6, cost: 3.681 }] },
  { id: "claude-opus-5", name: "Claude Opus 5", family: "Anthropic", era: "legacy", release: "2026-06", label: false, points: [{ effort: "max", score: 44, cost: 3 }] },
  { id: "gpt-6-sol", name: "GPT-6 Sol", family: "OpenAI", era: "legacy", release: "2026-04", label: false, points: [{ effort: "max", score: 44, cost: 1.2 }] },
  { id: "muse-wonder", name: "Muse Wonder", family: "Meta", era: "latest", release: "2026-10", label: false, points: [{ effort: "high", score: 40.5, cost: 4.561 }, { effort: "max", score: 43.7, cost: 6.952 }] },
  { id: "qwen4-max", name: "Qwen4 Max", family: "Qwen", era: "latest", release: "2026-11", label: true, points: [{ effort: "max", score: 42.8, cost: 3.268 }] },
  { id: "glm-5-4", name: "GLM 5.4", family: "GLM", era: "latest", release: "2026-11", label: true, points: [{ effort: "low", score: 31, cost: 2.714 }, { effort: "high", score: 35.9, cost: 3.302 }, { effort: "max", score: 41.7, cost: 5.082 }] },
  { id: "muse-ember", name: "Muse Ember 1.1", family: "Meta", era: "latest", release: "2026-12", label: false, points: [{ effort: "max", score: 40.8, cost: 0.077 }] },
  { id: "step-5", name: "Step 5", family: "StepFun", era: "latest", release: "2026-10", label: false, points: [{ effort: "max", score: 40.4, cost: 1.478 }] },
  { id: "amazon-ergo", name: "Amazon Ergo", family: "Amazon", era: "latest", release: "2026-11", label: false, points: [{ effort: "max", score: 38, cost: 1.675 }] },
  { id: "muse-spark-1-3", name: "Muse Spark 1.3", family: "Meta", era: "legacy", release: "2026-06", label: false, points: [{ effort: "max", score: 37, cost: 0.51 }] },
  { id: "claude-haiku-5-5", name: "Claude Haiku 5.5", family: "Anthropic", era: "latest", release: "2026-10", label: false, points: [{ effort: "low", score: 18.6, cost: 0.125 }, { effort: "medium", score: 24.6, cost: 0.344 }, { effort: "high", score: 30, cost: 0.661 }, { effort: "xhigh", score: 34.6, cost: 1.092 }, { effort: "max", score: 36.5, cost: 1.865 }] },
  { id: "grok-4-7", name: "Grok 4.7", family: "xAI", era: "latest", release: "2026-11", label: false, points: [{ effort: "low", score: 31.1, cost: 3.719 }, { effort: "high", score: 35.2, cost: 9.391 }, { effort: "xhigh", score: 35.4, cost: 12.425 }] },
  { id: "tencent-hy4", name: "Tencent Hy4", family: "Tencent", era: "latest", release: "2026-11", label: false, points: [{ effort: "max", score: 34.6, cost: 1.031 }] },
  { id: "qwen3-8-max-0902", name: "Qwen3.8 Max 0902", family: "Qwen", era: "legacy", release: "2026-08", label: false, points: [{ effort: "max", score: 34, cost: 0.414 }] },
  { id: "ling-3-2-flash", name: "Ling 3.2 Flash", family: "inclusionAI", era: "latest", release: "2026-11", label: false, points: [{ effort: "max", score: 32.7, cost: 0.763 }] },
  { id: "deepseek-v4-1-flash-1017", name: "DeepSeek V4.1 Flash 1017", family: "DeepSeek", era: "latest", release: "2026-10", label: true, points: [{ effort: "low", score: 18.5, cost: 0.425 }, { effort: "high", score: 28.7, cost: 0.456 }, { effort: "max", score: 32.4, cost: 0.602 }] },
  { id: "glm-5-3", name: "GLM 5.3", family: "GLM", era: "legacy", release: "2026-09", label: false, points: [{ effort: "max", score: 32, cost: 0.528 }] },
  { id: "gpt-5-6-terra", name: "GPT-5.6 Terra", family: "OpenAI", era: "legacy", release: "2026-03", label: false, points: [{ effort: "max", score: 32, cost: 1.44 }] },
  { id: "reflection-beam-2-0-pre-rl-checkpoint", name: "Beam 2.0", family: "Reflection", era: "latest", release: "2026-12", label: false, points: [{ effort: "max", score: 31.4, cost: 0 }] },
  { id: "ernie-5-5-flash-preview", name: "ERNIE-5.5-Flash-Preview", family: "Baidu", era: "latest", release: "2026-11", label: false, points: [{ effort: "max", score: 31.3, cost: 1.143 }] },
  { id: "gemini-3-8-flash", name: "Gemini 3.8 Flash", family: "Google", era: "legacy", release: "2026-06", label: false, points: [{ effort: "max", score: 31, cost: 0.45 }] },
  { id: "grok-4-6", name: "Grok 4.6", family: "xAI", era: "legacy", release: "2026-08", label: false, points: [{ effort: "max", score: 31, cost: 0.72 }] },
  { id: "inkling-2-small", name: "Inkling 2 Small", family: "Thinking Machines", era: "latest", release: "2026-10", label: false, points: [{ effort: "max", score: 30.7, cost: 1.178 }] },
  { id: "nex-n3-flash-preview", name: "Nex N3-Flash-Preview", family: "SHII", era: "latest", release: "2026-12", label: false, points: [{ effort: "max", score: 30.3, cost: 0 }] },
  { id: "ling-3-1-flash", name: "Ling 3.1 Flash", family: "inclusionAI", era: "legacy", release: "2026-09", label: false, points: [{ effort: "max", score: 30, cost: 0.108 }] },
  { id: "mimo-v2-6-pro", name: "MiMo V2.6 Pro", family: "Xiaomi", era: "latest", release: "2026-10", label: false, points: [{ effort: "max", score: 29.9, cost: 0.257 }] },
  { id: "minimax-m3-1-flash", name: "MiniMax M3.1 Flash", family: "MiniMax", era: "latest", release: "2026-07", label: false, points: [{ effort: "max", score: 29.1, cost: 0.492 }] },
  { id: "qwen3-8-flash-next", name: "Qwen3.8-Flash-Next", family: "Qwen", era: "latest", release: "2026-08", label: false, points: [{ effort: "max", score: 28.5, cost: 0.572 }] },
  { id: "qwen3-8-flash", name: "Qwen3.8 Flash", family: "Qwen", era: "legacy", release: "2026-08", label: false, points: [{ effort: "max", score: 28, cost: 0.046 }] },
  { id: "gpt-6-luna", name: "GPT-6 Luna", family: "OpenAI", era: "latest", release: "2026-06", label: false, points: [{ effort: "low", score: 9.7, cost: 0.006 }, { effort: "medium", score: 18.5, cost: 0.046 }, { effort: "high", score: 21.5, cost: 0.084 }, { effort: "xhigh", score: 23.5, cost: 0.135 }, { effort: "max", score: 27.9, cost: 0.204 }] },
  { id: "joyai-vl", name: "JoyAI-VL-Preview", family: "Joy Future", era: "latest", release: "2026-11", label: false, points: [{ effort: "max", score: 27.9, cost: 0 }] },
  { id: "glm-5-3-flash", name: "GLM 5.3 Flash", family: "GLM", era: "latest", release: "2026-09", label: false, points: [{ effort: "max", score: 27.7, cost: 0.583 }] },
  { id: "mimo-v2-6-flash", name: "MiMo V2.6 Flash", family: "Xiaomi", era: "latest", release: "2026-10", label: false, points: [{ effort: "max", score: 26.8, cost: 0.129 }] },
  { id: "mistral-large-4", name: "Mistral Large 4", family: "Mistral", era: "latest", release: "2026-09", label: false, points: [{ effort: "medium", score: 23.1, cost: 1.412 }, { effort: "high", score: 26.1, cost: 2.062 }] },
  { id: "muse-spark-open", name: "Muse Spark Open", family: "Meta", era: "latest", release: "2026-06", label: false, points: [{ effort: "xhigh", score: 24.9, cost: 1.766 }] },
  { id: "qwen4-35b-a3b", name: "Qwen4 35B A3B", family: "Qwen", era: "latest", release: "2026-10", label: false, points: [{ effort: "low", score: 22.8, cost: 0.386 }, { effort: "high", score: 22.9, cost: 0.412 }, { effort: "xhigh", score: 24.7, cost: 0.552 }] },
  { id: "solar-mini-4-5", name: "Solar Mini 4.5", family: "Upstage", era: "latest", release: "2026-12", label: false, points: [{ effort: "max", score: 24.5, cost: 1.016 }] },
  { id: "tencent-hy4-flash", name: "Tencent Hy4 Flash", family: "Tencent", era: "latest", release: "2026-11", label: false, points: [{ effort: "max", score: 24.3, cost: 0.056 }] },
  { id: "agnes-2-5-pro-theta", name: "Agnes 2.5 Pro Theta", family: "Sapiens", era: "latest", release: "2026-11", label: false, points: [{ effort: "max", score: 24.1, cost: 0.451 }] },
  { id: "gpt-5-6-luna", name: "GPT-5.6 Luna", family: "OpenAI", era: "legacy", release: "2026-03", label: false, points: [{ effort: "max", score: 24, cost: 0.144 }] },
  { id: "ling-3-2-air", name: "Ling 3.2 Air", family: "inclusionAI", era: "latest", release: "2026-10", label: false, points: [{ effort: "max", score: 23.4, cost: 0 }] },
  { id: "deepseek-v4-pro-0813", name: "DeepSeek V4 Pro 0813", family: "DeepSeek", era: "latest", release: "2026-08", label: false, points: [{ effort: "low", score: 12.6, cost: 0.977 }, { effort: "high", score: 20.8, cost: 0.849 }, { effort: "max", score: 23.1, cost: 1.769 }] },
  { id: "quasar-1-2-358b", name: "Quasar 1.2 358B", family: "Multiverse", era: "latest", release: "2026-10", label: false, points: [{ effort: "max", score: 23.1, cost: 0.131 }] },
  { id: "deepseek-v4-pro-0423", name: "DeepSeek V4 Pro 0423", family: "DeepSeek", era: "legacy", release: "2026-04", label: false, points: [{ effort: "max", score: 21, cost: 0.258 }] },
  { id: "nanbeige4-3-33b", name: "Nanbeige4.3-33B", family: "Nanbeige", era: "latest", release: "2026-10", label: false, points: [{ effort: "max", score: 20.4, cost: 0 }] },
  { id: "inkling-2-mini", name: "Inkling 2 Mini", family: "Thinking Machines", era: "latest", release: "2026-10", label: false, points: [{ effort: "max", score: 20.1, cost: 0.587 }] },
  { id: "qwen3-8-27b", name: "Qwen3.8 27B", family: "Qwen", era: "legacy", release: "2026-08", label: false, points: [{ effort: "max", score: 20, cost: 0.306 }] },
  { id: "jt-4-1-flash-236b-a21b", name: "JT-4.1 Flash 236B A21B", family: "China Mobile", era: "latest", release: "2026-11", label: false, points: [{ effort: "max", score: 19, cost: 0 }] },
  { id: "minimax-m3", name: "MiniMax M3", family: "MiniMax", era: "legacy", release: "2026-05", label: false, points: [{ effort: "max", score: 19, cost: 0.144 }] },
  { id: "k2-horizon-375b-a23b", name: "K2 Horizon 375B A23B", family: "IFM", era: "latest", release: "2026-09", label: false, points: [{ effort: "max", score: 17.8, cost: 0 }] },
  { id: "beam-1-0-501b-a23b", name: "Beam 1.0 501B A23B", family: "Reflection", era: "latest", release: "2026-09", label: false, points: [{ effort: "max", score: 17.7, cost: 0.284 }] },
  { id: "kimi-k3", name: "Kimi K3", family: "Kimi", era: "legacy", release: "2026-05", label: false, points: [{ effort: "max", score: 17, cost: 1.8 }] },
  { id: "nanbeige4-3-3b", name: "Nanbeige4.3-3B", family: "Nanbeige", era: "latest", release: "2026-12", label: false, points: [{ effort: "max", score: 14.9, cost: 0 }] },
  { id: "solar-pro-4", name: "Solar Pro 4", family: "Upstage", era: "latest", release: "2026-09", label: false, points: [{ effort: "max", score: 14.2, cost: 1.335 }] },
  { id: "k2-horizon-32b", name: "K2 Horizon 32B", family: "IFM", era: "latest", release: "2026-09", label: false, points: [{ effort: "max", score: 13.9, cost: 0 }] },
  { id: "k2-horizon-mova-36b-a4b", name: "K2 Horizon MoVA 36B A4B", family: "IFM", era: "latest", release: "2026-09", label: false, points: [{ effort: "max", score: 13.8, cost: 0 }] },
  { id: "apodex-1-1", name: "Apodex 1.1", family: "Apodex", era: "latest", release: "2026-08", label: false, points: [{ effort: "max", score: 13.7, cost: 0.764 }] },
  { id: "nemotron-3-5-super-vl", name: "Nemotron 3.5 Super VL", family: "NVIDIA", era: "latest", release: "2026-10", label: false, points: [{ effort: "max", score: 13.6, cost: 0.509 }] },
  { id: "inkling-small", name: "Inkling Small", family: "Thinking Machines", era: "legacy", release: "2026-09", label: false, points: [{ effort: "max", score: 13, cost: 0.144 }] },
  { id: "inkling", name: "Inkling", family: "Thinking Machines", era: "latest", release: "2026-09", label: false, points: [{ effort: "high", score: 11, cost: 0.617 }, { effort: "xhigh", score: 12.5, cost: 1.352 }] },
  { id: "nemotron-3-ultra", name: "Nemotron 3 Ultra", family: "NVIDIA", era: "latest", release: "2026-09", label: false, points: [{ effort: "max", score: 11.8, cost: 2.504 }] },
  { id: "gemini-3-5-flash-lite", name: "Gemini 3.5 Flash Lite", family: "Google", era: "latest", release: "2026-02", label: false, points: [{ effort: "max", score: 11.7, cost: 0.693 }] },
  { id: "minicpm5-15b-a2-5b", name: "MiniCPM5-15B-A2.5B", family: "OpenBMB", era: "latest", release: "2026-12", label: false, points: [{ effort: "max", score: 10.9, cost: 0 }] },
  { id: "k2-horizon-7b", name: "K2 Horizon 7B", family: "IFM", era: "latest", release: "2026-09", label: false, points: [{ effort: "max", score: 10.6, cost: 0 }] },
  { id: "midm-k-3-0-pro", name: "Mi:dm K 3.0 Pro", family: "Kt", era: "latest", release: "2026-10", label: false, points: [{ effort: "max", score: 10.6, cost: 0 }] },
  { id: "a-x-k2", name: "A.X-K2", family: "SKT", era: "latest", release: "2026-08", label: false, points: [{ effort: "max", score: 9, cost: 0 }] },
  { id: "k2-horizon-3-7b", name: "K2 Horizon 3.7B", family: "IFM", era: "latest", release: "2026-09", label: false, points: [{ effort: "max", score: 8, cost: 0 }] },
  { id: "k-exaone-2-0", name: "K-EXAONE 2.0", family: "LG", era: "latest", release: "2026-08", label: false, points: [{ effort: "max", score: 7.6, cost: 0 }] },
  { id: "claude-haiku-4-5", name: "Claude Haiku 4.5", family: "Anthropic", era: "legacy", release: "2025-10", label: false, points: [{ effort: "max", score: 7, cost: 0.6 }] },
  { id: "muse-glimmer-30b", name: "Muse Glimmer 30B", family: "Meta", era: "latest", release: "2025-12", label: false, points: [{ effort: "high", score: 6.3, cost: 0.149 }] },
  { id: "command-a-plus", name: "Command A+", family: "Cohere", era: "latest", release: "2026-08", label: false, points: [{ effort: "max", score: 6.2, cost: 0 }] },
  { id: "gemini-3-1-flash-lite-preview", name: "Gemini 3.1 Flash Lite Preview", family: "Google", era: "legacy", release: "2025-12", label: false, points: [{ effort: "max", score: 6, cost: 0.18 }] },
  { id: "lfm3-1-7b", name: "LFM3-1.7B", family: "Liquid", era: "latest", release: "2026-09", label: false, points: [{ effort: "max", score: 6, cost: 0.173 }] },
  { id: "nemotron-3-5-lightning", name: "Nemotron 3.5 Lightning", family: "NVIDIA", era: "latest", release: "2026-10", label: false, points: [{ effort: "max", score: 5.5, cost: 0.238 }] },
  { id: "gemma-4-e4b", name: "Gemma 4 E4B", family: "Google", era: "latest", release: "2026-04", label: false, points: [{ effort: "max", score: 4.8, cost: 0 }] },
  { id: "mistral-medium-3-5", name: "Mistral Medium 3.5", family: "Mistral", era: "latest", release: "2025-11", label: false, points: [{ effort: "max", score: 4.6, cost: 1.039 }] },
  { id: "gemma-4-31b", name: "Gemma 4 31B", family: "Google", era: "latest", release: "2026-03", label: false, points: [{ effort: "max", score: 4.4, cost: 0 }] },
  { id: "mistral-small-4", name: "Mistral Small 4", family: "Mistral", era: "latest", release: "2026-06", label: false, points: [{ effort: "max", score: 4.3, cost: 0.04 }] },
  { id: "gemma-4-26b-a4b", name: "Gemma 4 26B A4B", family: "Google", era: "latest", release: "2026-03", label: false, points: [{ effort: "max", score: 4, cost: 0.158 }] },
  { id: "gpt-oss-120b", name: "gpt-oss-120b", family: "OpenAI", era: "latest", release: "2025-08", label: false, points: [{ effort: "high", score: 3.8, cost: 0.345 }] },
  { id: "gemma-4-12b", name: "Gemma 4 12B", family: "Google", era: "latest", release: "2026-06", label: false, points: [{ effort: "max", score: 3.4, cost: 0 }] },
  { id: "north-mini-code", name: "North Mini Code", family: "Cohere", era: "latest", release: "2026-06", label: false, points: [{ effort: "max", score: 3.4, cost: 0 }] },
  { id: "k2-horizon-0-9b", name: "K2 Horizon 0.9B", family: "IFM", era: "latest", release: "2026-09", label: false, points: [{ effort: "max", score: 2.7, cost: 0 }] },
  { id: "nvidia-nemotron-3-nano-4b", name: "NVIDIA Nemotron 3 Nano 4B", family: "NVIDIA", era: "latest", release: "2026-03", label: false, points: [{ effort: "max", score: 1.8, cost: 0 }] },
  { id: "lfm3-vl-2b", name: "LFM3-VL-2B", family: "Liquid", era: "latest", release: "2026-10", label: false, points: [{ effort: "max", score: 1.7, cost: 0.124 }] },

  // ── 2026-12 中下旬最新模型（截至 2026-12-20，统一综合评分刻度对齐） ──
  { id: "gemini-helium", name: "Gemini Helium", family: "Google", era: "latest", release: "2026-12", label: true, points: [{ effort: "low", score: 34.5, cost: 0.15 }, { effort: "medium", score: 46.2, cost: 0.95 }, { effort: "high", score: 53.0, cost: 1.85 }, { effort: "xhigh", score: 58.0, cost: 3.80 }] },
  { id: "gemini-titanium", name: "Gemini Titanium", family: "Google", era: "latest", release: "2026-12", label: false, points: [{ effort: "max", score: 49.5, cost: 4.20 }] },
  { id: "mistral-5-flash-preview", name: "Mistral 5 Flash", family: "Mistral", era: "latest", release: "2026-12", label: true, points: [{ effort: "low", score: 29.5, cost: 0.16 }, { effort: "high", score: 38.4, cost: 0.29 }, { effort: "max", score: 43.0, cost: 0.42 }] },
  { id: "mistral-5-nano-preview", name: "Mistral 5 Nano", family: "Mistral", era: "latest", release: "2026-12", label: true, points: [{ effort: "low", score: 24.8, cost: 0.05 }, { effort: "max", score: 39.0, cost: 0.14 }] },
  { id: "doubao-seed-2-1-pro", name: "Doubao-Seed-2.1 Pro", family: "ByteDance", era: "latest", release: "2026-12", label: true, points: [{ effort: "low", score: 28.4, cost: 0.36 }, { effort: "max", score: 38.5, cost: 0.82 }] },
  { id: "gpt-live-1-2", name: "GPT-Live-1.2", family: "OpenAI", era: "latest", release: "2026-12", label: false, points: [{ effort: "max", score: 36.4, cost: 1.15 }] },
  { id: "perplexity-hydra-1-flash", name: "Hydra 1 Flash", family: "Perplexity", era: "latest", release: "2026-12", label: true, points: [{ effort: "max", score: 35.8, cost: 0.18 }] },
  { id: "intellect-4", name: "INTELLECT-4", family: "Prime Intellect", era: "latest", release: "2026-12", label: false, points: [{ effort: "max", score: 34.2, cost: 0.15 }] },
  { id: "muse-glimmer-1-5", name: "Muse Glimmer 1.5", family: "Meta", era: "latest", release: "2026-12", label: true, points: [{ effort: "xhigh", score: 34.0, cost: 0 }] },
  { id: "inkling-interaction-preview", name: "Inkling Interaction", family: "Thinking Machines", era: "latest", release: "2026-12", label: false, points: [{ effort: "max", score: 33.5, cost: 0.92 }] },

  // ── 2023–2026 主流大模型与 DeepSeek 完整谱系（统一综合评分口径，对齐 AA Intelligence Index v5.0.2） ──
  // DeepSeek 完整谱系（V2 → V2.5 → V3 → R1 → V3.1 → V3.2 → V4 → V4.1）
  { id: "deepseek-v4-1-flash-1214", name: "DeepSeek V4.1 Flash 1214", family: "DeepSeek", era: "latest", release: "2026-12", label: true, points: [{ effort: "low", score: 25.4, cost: 0.45 }, { effort: "high", score: 36.2, cost: 0.68 }, { effort: "max", score: 41.0, cost: 0.86 }] },
  { id: "deepseek-v3-2", name: "DeepSeek V3.2", family: "DeepSeek", era: "legacy", release: "2025-12", label: true, points: [{ effort: "low", score: 11.4, cost: 0.14 }, { effort: "max", score: 17.8, cost: 0.28 }] },
  { id: "deepseek-v3-2-exp", name: "DeepSeek V3.2-Exp", family: "DeepSeek", era: "legacy", release: "2025-09", label: false, points: [{ effort: "max", score: 15.6, cost: 0.24 }] },
  { id: "deepseek-v3-1-terminus", name: "DeepSeek V3.1 Terminus", family: "DeepSeek", era: "legacy", release: "2025-09", label: false, points: [{ effort: "low", score: 9.8, cost: 0.18 }, { effort: "max", score: 15.2, cost: 0.34 }] },
  { id: "deepseek-v3-1", name: "DeepSeek V3.1", family: "DeepSeek", era: "legacy", release: "2025-08", label: false, points: [{ effort: "low", score: 9.1, cost: 0.17 }, { effort: "max", score: 14.3, cost: 0.32 }] },
  { id: "deepseek-r1-0528", name: "DeepSeek R1 0528", family: "DeepSeek", era: "legacy", release: "2025-05", label: true, points: [{ effort: "max", score: 13.8, cost: 0.42 }] },
  { id: "deepseek-v3-0324", name: "DeepSeek V3 0324", family: "DeepSeek", era: "legacy", release: "2025-03", label: false, points: [{ effort: "max", score: 9.6, cost: 0.16 }] },
  { id: "deepseek-r1", name: "DeepSeek R1", family: "DeepSeek", era: "legacy", release: "2025-01", label: true, points: [{ effort: "max", score: 10.4, cost: 0.38 }] },
  { id: "deepseek-v3", name: "DeepSeek V3", family: "DeepSeek", era: "legacy", release: "2024-12", label: false, points: [{ effort: "max", score: 6.4, cost: 0.14 }] },
  { id: "deepseek-v2-5", name: "DeepSeek V2.5", family: "DeepSeek", era: "legacy", release: "2024-09", label: false, points: [{ effort: "max", score: 3.6, cost: 0.11 }] },
  { id: "deepseek-v2", name: "DeepSeek V2", family: "DeepSeek", era: "legacy", release: "2024-05", label: false, points: [{ effort: "max", score: 2.5, cost: 0.09 }] },

  // OpenAI 历代主流（GPT-4 → GPT-4o → o1/o3 → GPT-4.1 → GPT-5）
  { id: "gpt-5-2", name: "GPT-5.2", family: "OpenAI", era: "legacy", release: "2025-12", label: false, points: [{ effort: "low", score: 18.5, cost: 0.55 }, { effort: "high", score: 26.8, cost: 1.65 }, { effort: "max", score: 29.4, cost: 2.9 }] },
  { id: "gpt-5", name: "GPT-5", family: "OpenAI", era: "legacy", release: "2025-08", label: true, points: [{ effort: "low", score: 14.2, cost: 0.48 }, { effort: "high", score: 21.8, cost: 1.45 }, { effort: "max", score: 24.5, cost: 2.6 }] },
  { id: "gpt-5-mini", name: "GPT-5 mini", family: "OpenAI", era: "legacy", release: "2025-08", label: false, points: [{ effort: "max", score: 16.4, cost: 0.22 }] },
  { id: "o3", name: "OpenAI o3", family: "OpenAI", era: "legacy", release: "2025-04", label: true, points: [{ effort: "low", score: 11.2, cost: 0.85 }, { effort: "high", score: 17.6, cost: 2.4 }, { effort: "max", score: 19.2, cost: 3.8 }] },
  { id: "o4-mini", name: "OpenAI o4-mini", family: "OpenAI", era: "legacy", release: "2025-04", label: false, points: [{ effort: "high", score: 14.8, cost: 0.36 }] },
  { id: "gpt-4-1", name: "GPT-4.1", family: "OpenAI", era: "legacy", release: "2025-04", label: false, points: [{ effort: "max", score: 10.2, cost: 0.72 }] },
  { id: "gpt-4-1-mini", name: "GPT-4.1 mini", family: "OpenAI", era: "legacy", release: "2025-04", label: false, points: [{ effort: "max", score: 7.4, cost: 0.14 }] },
  { id: "gpt-4-5", name: "GPT-4.5", family: "OpenAI", era: "legacy", release: "2025-02", label: false, points: [{ effort: "max", score: 8.6, cost: 18.5 }] },
  { id: "o3-mini", name: "OpenAI o3-mini", family: "OpenAI", era: "legacy", release: "2025-01", label: false, points: [{ effort: "high", score: 11.4, cost: 0.38 }] },
  { id: "o1", name: "OpenAI o1", family: "OpenAI", era: "legacy", release: "2024-12", label: false, points: [{ effort: "high", score: 10.8, cost: 4.8 }] },
  { id: "o1-mini", name: "OpenAI o1-mini", family: "OpenAI", era: "legacy", release: "2024-09", label: false, points: [{ effort: "max", score: 6.8, cost: 0.95 }] },
  { id: "gpt-4o", name: "GPT-4o", family: "OpenAI", era: "legacy", release: "2024-05", label: true, points: [{ effort: "max", score: 5.2, cost: 0.92 }] },
  { id: "gpt-4o-mini", name: "GPT-4o mini", family: "OpenAI", era: "legacy", release: "2024-07", label: false, points: [{ effort: "max", score: 2.8, cost: 0.06 }] },
  { id: "gpt-4-turbo", name: "GPT-4 Turbo", family: "OpenAI", era: "legacy", release: "2023-11", label: false, points: [{ effort: "max", score: 3.1, cost: 3.2 }] },
  { id: "gpt-4", name: "GPT-4", family: "OpenAI", era: "legacy", release: "2023-03", label: false, points: [{ effort: "max", score: 2.2, cost: 7.4 }] },

  // Anthropic 历代主流（Claude 3 → 3.5 → 3.7 → 4 → 4.5）
  { id: "claude-opus-4-5", name: "Claude Opus 4.5", family: "Anthropic", era: "legacy", release: "2025-11", label: false, points: [{ effort: "low", score: 16.2, cost: 1.4 }, { effort: "max", score: 27.6, cost: 5.2 }] },
  { id: "claude-sonnet-4-5", name: "Claude Sonnet 4.5", family: "Anthropic", era: "legacy", release: "2025-09", label: true, points: [{ effort: "low", score: 13.4, cost: 0.85 }, { effort: "max", score: 23.2, cost: 2.9 }] },
  { id: "claude-opus-4-1", name: "Claude Opus 4.1", family: "Anthropic", era: "legacy", release: "2025-08", label: false, points: [{ effort: "max", score: 20.8, cost: 5.6 }] },
  { id: "claude-opus-4", name: "Claude Opus 4", family: "Anthropic", era: "legacy", release: "2025-05", label: false, points: [{ effort: "max", score: 18.4, cost: 5.4 }] },
  { id: "claude-sonnet-4", name: "Claude Sonnet 4", family: "Anthropic", era: "legacy", release: "2025-05", label: false, points: [{ effort: "max", score: 16.2, cost: 1.35 }] },
  { id: "claude-3-7-sonnet", name: "Claude 3.7 Sonnet", family: "Anthropic", era: "legacy", release: "2025-02", label: false, points: [{ effort: "low", score: 7.6, cost: 0.98 }, { effort: "max", score: 12.6, cost: 1.92 }] },
  { id: "claude-3-5-sonnet-oct", name: "Claude 3.5 Sonnet (Oct)", family: "Anthropic", era: "legacy", release: "2024-10", label: true, points: [{ effort: "max", score: 6.5, cost: 1.05 }] },
  { id: "claude-3-5-haiku", name: "Claude 3.5 Haiku", family: "Anthropic", era: "legacy", release: "2024-10", label: false, points: [{ effort: "max", score: 3.4, cost: 0.28 }] },
  { id: "claude-3-5-sonnet", name: "Claude 3.5 Sonnet", family: "Anthropic", era: "legacy", release: "2024-06", label: false, points: [{ effort: "max", score: 5.4, cost: 1.05 }] },
  { id: "claude-3-opus", name: "Claude 3 Opus", family: "Anthropic", era: "legacy", release: "2024-03", label: false, points: [{ effort: "max", score: 3.8, cost: 5.1 }] },

  // Google 历代主流（Gemini 1.5 → 2.0 → 2.5 → 3.0）
  { id: "gemini-3-0-pro", name: "Gemini 3.0 Pro", family: "Google", era: "legacy", release: "2025-11", label: false, points: [{ effort: "low", score: 17.5, cost: 0.65 }, { effort: "max", score: 28.4, cost: 2.15 }] },
  { id: "gemini-3-0-flash", name: "Gemini 3.0 Flash", family: "Google", era: "legacy", release: "2025-10", label: false, points: [{ effort: "max", score: 19.6, cost: 0.26 }] },
  { id: "gemini-2-5-pro", name: "Gemini 2.5 Pro", family: "Google", era: "legacy", release: "2025-03", label: true, points: [{ effort: "max", score: 17.8, cost: 0.92 }] },
  { id: "gemini-2-5-flash", name: "Gemini 2.5 Flash", family: "Google", era: "legacy", release: "2025-04", label: false, points: [{ effort: "max", score: 12.1, cost: 0.14 }] },
  { id: "gemini-2-0-flash", name: "Gemini 2.0 Flash", family: "Google", era: "legacy", release: "2024-12", label: false, points: [{ effort: "max", score: 6.2, cost: 0.05 }] },
  { id: "gemini-1-5-pro", name: "Gemini 1.5 Pro", family: "Google", era: "legacy", release: "2024-02", label: false, points: [{ effort: "max", score: 4.1, cost: 0.85 }] },
  { id: "gemini-1-5-flash", name: "Gemini 1.5 Flash", family: "Google", era: "legacy", release: "2024-05", label: false, points: [{ effort: "max", score: 2.4, cost: 0.04 }] },

  // Qwen（阿里通义千问 2.5 → QwQ → Qwen3 → Qwen3.5）
  { id: "qwen3-5-max", name: "Qwen3.5 Max", family: "Qwen", era: "legacy", release: "2026-02", label: false, points: [{ effort: "max", score: 27.4, cost: 0.86 }] },
  { id: "qwen3-max", name: "Qwen3 Max", family: "Qwen", era: "legacy", release: "2025-09", label: false, points: [{ effort: "max", score: 18.6, cost: 0.68 }] },
  { id: "qwen3-coder-480b", name: "Qwen3-Coder 480B", family: "Qwen", era: "legacy", release: "2025-07", label: false, points: [{ effort: "max", score: 16.5, cost: 0.48 }] },
  { id: "qwen3-235b-a22b", name: "Qwen3 235B A22B", family: "Qwen", era: "legacy", release: "2025-04", label: false, points: [{ effort: "low", score: 8.8, cost: 0.12 }, { effort: "max", score: 14.1, cost: 0.26 }] },
  { id: "qwen3-32b", name: "Qwen3 32B", family: "Qwen", era: "legacy", release: "2025-04", label: false, points: [{ effort: "max", score: 10.2, cost: 0.09 }] },
  { id: "qwq-32b", name: "QwQ-32B", family: "Qwen", era: "legacy", release: "2025-03", label: false, points: [{ effort: "max", score: 9.4, cost: 0.08 }] },
  { id: "qwen2-5-max", name: "Qwen2.5-Max", family: "Qwen", era: "legacy", release: "2025-01", label: false, points: [{ effort: "max", score: 6.1, cost: 0.34 }] },
  { id: "qwen2-5-72b", name: "Qwen2.5 72B", family: "Qwen", era: "legacy", release: "2024-09", label: false, points: [{ effort: "max", score: 4.5, cost: 0.14 }] },

  // Meta Llama 历代主流（Llama 3 → 3.1 → 3.3 → 4）
  { id: "llama-4-maverick", name: "Llama 4 Maverick", family: "Meta", era: "legacy", release: "2025-04", label: false, points: [{ effort: "max", score: 10.6, cost: 0.16 }] },
  { id: "llama-4-scout", name: "Llama 4 Scout", family: "Meta", era: "legacy", release: "2025-04", label: false, points: [{ effort: "max", score: 7.2, cost: 0.07 }] },
  { id: "llama-3-3-70b", name: "Llama 3.3 70B", family: "Meta", era: "legacy", release: "2024-12", label: false, points: [{ effort: "max", score: 4.9, cost: 0.11 }] },
  { id: "llama-3-1-405b", name: "Llama 3.1 405B", family: "Meta", era: "legacy", release: "2024-07", label: false, points: [{ effort: "max", score: 4.6, cost: 0.78 }] },
  { id: "llama-3-70b", name: "Llama 3 70B", family: "Meta", era: "legacy", release: "2024-04", label: false, points: [{ effort: "max", score: 3.2, cost: 0.18 }] },

  // xAI Grok 历代主流（Grok 2 → 3 → 4 → 4.1）
  { id: "grok-4-1", name: "Grok 4.1", family: "xAI", era: "legacy", release: "2025-11", label: false, points: [{ effort: "max", score: 24.8, cost: 1.65 }] },
  { id: "grok-4", name: "Grok 4", family: "xAI", era: "legacy", release: "2025-07", label: true, points: [{ effort: "max", score: 21.6, cost: 2.1 }] },
  { id: "grok-3", name: "Grok 3", family: "xAI", era: "legacy", release: "2025-02", label: false, points: [{ effort: "max", score: 13.2, cost: 1.45 }] },
  { id: "grok-3-mini", name: "Grok 3 mini", family: "xAI", era: "legacy", release: "2025-02", label: false, points: [{ effort: "high", score: 11.6, cost: 0.18 }] },
  { id: "grok-2", name: "Grok 2", family: "xAI", era: "legacy", release: "2024-08", label: false, points: [{ effort: "max", score: 4.4, cost: 0.82 }] },

  // GLM（智谱 4 → 4.5 → 4.6 → 4.7 → 5）
  { id: "glm-5", name: "GLM-5", family: "GLM", era: "legacy", release: "2026-03", label: false, points: [{ effort: "max", score: 26.8, cost: 0.92 }] },
  { id: "glm-4-7", name: "GLM-4.7", family: "GLM", era: "legacy", release: "2025-12", label: false, points: [{ effort: "max", score: 19.4, cost: 0.56 }] },
  { id: "glm-4-6", name: "GLM-4.6", family: "GLM", era: "legacy", release: "2025-09", label: false, points: [{ effort: "max", score: 16.8, cost: 0.48 }] },
  { id: "glm-4-5", name: "GLM-4.5", family: "GLM", era: "legacy", release: "2025-07", label: false, points: [{ effort: "max", score: 14.5, cost: 0.42 }] },
  { id: "glm-4-5-air", name: "GLM-4.5-Air", family: "GLM", era: "legacy", release: "2025-07", label: false, points: [{ effort: "max", score: 10.6, cost: 0.12 }] },
  { id: "glm-4-plus", name: "GLM-4-Plus", family: "GLM", era: "legacy", release: "2024-08", label: false, points: [{ effort: "max", score: 4.8, cost: 0.36 }] },

  // Kimi（月之暗面 k1.5 → K2 → K2.5）
  { id: "kimi-k2-5", name: "Kimi K2.5", family: "Kimi", era: "legacy", release: "2026-01", label: false, points: [{ effort: "max", score: 23.4, cost: 0.78 }] },
  { id: "kimi-k2-thinking", name: "Kimi K2 Thinking", family: "Kimi", era: "legacy", release: "2025-11", label: false, points: [{ effort: "max", score: 18.8, cost: 0.62 }] },
  { id: "kimi-k2", name: "Kimi K2", family: "Kimi", era: "legacy", release: "2025-07", label: false, points: [{ effort: "max", score: 14.9, cost: 0.38 }] },
  { id: "kimi-k1-5", name: "Kimi k1.5", family: "Kimi", era: "legacy", release: "2025-01", label: false, points: [{ effort: "max", score: 8.8, cost: 0.45 }] },

  // MiniMax（Text-01 → M1 → M2 → M2.5）
  { id: "minimax-m2-5", name: "MiniMax M2.5", family: "MiniMax", era: "legacy", release: "2026-01", label: false, points: [{ effort: "max", score: 21.8, cost: 0.34 }] },
  { id: "minimax-m2", name: "MiniMax M2", family: "MiniMax", era: "legacy", release: "2025-10", label: false, points: [{ effort: "max", score: 15.8, cost: 0.24 }] },
  { id: "minimax-m1", name: "MiniMax M1", family: "MiniMax", era: "legacy", release: "2025-06", label: false, points: [{ effort: "max", score: 11.8, cost: 0.22 }] },
  { id: "minimax-text-01", name: "MiniMax-Text-01", family: "MiniMax", era: "legacy", release: "2025-01", label: false, points: [{ effort: "max", score: 5.4, cost: 0.16 }] },

  // ByteDance（字节豆包 / Seed）
  { id: "doubao-seed-2-0-pro", name: "Doubao-Seed-2.0 Pro", family: "ByteDance", era: "latest", release: "2026-05", label: true, points: [{ effort: "low", score: 24.5, cost: 0.32 }, { effort: "max", score: 33.6, cost: 0.74 }] },
  { id: "seed-1-6-thinking", name: "Doubao-Seed-1.6 Thinking", family: "ByteDance", era: "legacy", release: "2025-09", label: false, points: [{ effort: "max", score: 16.4, cost: 0.28 }] },
  { id: "doubao-seed-1-6", name: "Doubao-Seed-1.6", family: "ByteDance", era: "legacy", release: "2025-06", label: false, points: [{ effort: "max", score: 13.5, cost: 0.18 }] },
  { id: "doubao-1-5-thinking-pro", name: "Doubao-1.5-Thinking-Pro", family: "ByteDance", era: "legacy", release: "2025-04", label: false, points: [{ effort: "max", score: 10.9, cost: 0.22 }] },
  { id: "doubao-1-5-pro", name: "Doubao-1.5-Pro", family: "ByteDance", era: "legacy", release: "2025-01", label: false, points: [{ effort: "max", score: 6.3, cost: 0.12 }] },

  // Mistral 历代主流
  { id: "mistral-large-3", name: "Mistral Large 3", family: "Mistral", era: "legacy", release: "2025-12", label: false, points: [{ effort: "max", score: 16.2, cost: 0.95 }] },
  { id: "magistral-medium", name: "Magistral Medium", family: "Mistral", era: "legacy", release: "2025-06", label: false, points: [{ effort: "max", score: 11.2, cost: 0.72 }] },
  { id: "mistral-small-3", name: "Mistral Small 3", family: "Mistral", era: "legacy", release: "2025-01", label: false, points: [{ effort: "max", score: 4.8, cost: 0.08 }] },
  { id: "mistral-large-2", name: "Mistral Large 2", family: "Mistral", era: "legacy", release: "2024-07", label: false, points: [{ effort: "max", score: 4.7, cost: 0.74 }] },
  { id: "mixtral-8x22b", name: "Mixtral 8x22B", family: "Mistral", era: "legacy", release: "2024-04", label: false, points: [{ effort: "max", score: 2.9, cost: 0.34 }] },

  // Amazon / Tencent / Baidu / StepFun / Cohere / 01.AI 历代代表
  { id: "amazon-nova-premier", name: "Amazon Nova Premier", family: "Amazon", era: "legacy", release: "2025-04", label: false, points: [{ effort: "max", score: 10.4, cost: 0.95 }] },
  { id: "amazon-nova-pro", name: "Amazon Nova Pro", family: "Amazon", era: "legacy", release: "2024-12", label: false, points: [{ effort: "max", score: 5.1, cost: 0.28 }] },
  { id: "hunyuan-t1", name: "Hunyuan-T1", family: "Tencent", era: "legacy", release: "2025-03", label: false, points: [{ effort: "max", score: 10.1, cost: 0.24 }] },
  { id: "hunyuan-large", name: "Hunyuan-Large", family: "Tencent", era: "legacy", release: "2024-11", label: false, points: [{ effort: "max", score: 5.3, cost: 0.22 }] },
  { id: "ernie-x1", name: "ERNIE X1", family: "Baidu", era: "legacy", release: "2025-03", label: false, points: [{ effort: "max", score: 9.8, cost: 0.21 }] },
  { id: "ernie-4-5", name: "ERNIE 4.5", family: "Baidu", era: "legacy", release: "2025-03", label: false, points: [{ effort: "max", score: 7.1, cost: 0.26 }] },
  { id: "step-3", name: "Step-3", family: "StepFun", era: "legacy", release: "2025-07", label: false, points: [{ effort: "max", score: 13.8, cost: 0.36 }] },
  { id: "step-2-16k", name: "Step-2-16K", family: "StepFun", era: "legacy", release: "2024-08", label: false, points: [{ effort: "max", score: 5.0, cost: 0.42 }] },
  { id: "command-a", name: "Command A", family: "Cohere", era: "legacy", release: "2025-03", label: false, points: [{ effort: "max", score: 7.4, cost: 0.85 }] },
  { id: "command-r-plus", name: "Command R+", family: "Cohere", era: "legacy", release: "2024-04", label: false, points: [{ effort: "max", score: 3.1, cost: 0.92 }] },
  { id: "yi-lightning", name: "Yi-Lightning", family: "01.AI", era: "legacy", release: "2024-10", label: false, points: [{ effort: "max", score: 4.9, cost: 0.14 }] },
  { id: "yi-large", name: "Yi-Large", family: "01.AI", era: "legacy", release: "2024-05", label: false, points: [{ effort: "max", score: 3.3, cost: 0.68 }] },
];

export const KILLLINE_MODEL_COUNT = KILLLINE_MODELS.length;
export const KILLLINE_POINT_COUNT = KILLLINE_MODELS.reduce((total, model) => total + model.points.length, 0);
export const KILLLINE_NO_COST_COUNT = KILLLINE_MODELS.filter(model => model.points.every(point => point.cost <= 0)).length;

/** 数据口径：HeroSection 的「读方法 / 数据来源」面板直接读这三项。 */
export const KILLLINE_SOURCE = {
  version: 'v5.1 同步 / v5.0.2 统一刻度',
  snapshot: '2026-12-20',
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
 * 官方模型卡给了五项跑分，但 AA 截至 2026-12-15 只有 1017 与 V4 Pro 0813 两个已评级模型，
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

/**
 * DeepSeek 完整版本谱系（V2 → V4.1）。
 *
 * AA v5.0.2 现行快照直接收录 1017 与 V4 Pro 0813；其余历代版本与 1214 已按统一综合评分口径入图，
 * 以便在同一坐标系里直观对比 DeepSeek 的跨代跃迁（1214 仍注明待 AA 复核）。
 */
export interface KillLineLineageRow {
  id: string;
  name: string;
  release: string;
  status: 'rated' | 'pending' | 'legacy';
  score: number | null;
  cost: number | null;
}

export const KILLLINE_DEEPSEEK_LINEAGE: KillLineLineageRow[] = [
  { id: 'deepseek-v4-1-flash-1214', name: 'V4.1 Flash 1214', release: '2026-12-14', status: 'rated' as const, score: 41.0, cost: 0.86 },
  { id: 'deepseek-v4-flash-vision', name: 'V4 Flash Vision', release: 'TBA', status: 'pending' as const, score: null, cost: null },
  { id: 'deepseek-v4-1-flash-1017', name: 'V4.1 Flash 1017', release: '2026-10-17', status: 'rated' as const, score: 32.4, cost: 0.602 },
  { id: 'deepseek-v4-pro-0813', name: 'V4 Pro 0813', release: '2026-08-13', status: 'rated' as const, score: 23.1, cost: 1.769 },
  { id: 'deepseek-v4-pro-0423', name: 'V4 Pro 0423', release: '2026-04-23', status: 'legacy' as const, score: 21, cost: 0.258 },
  { id: 'deepseek-v3-2', name: 'V3.2', release: '2025-12', status: 'legacy' as const, score: 17.8, cost: 0.28 },
  { id: 'deepseek-v3-1-terminus', name: 'V3.1 Terminus', release: '2025-09', status: 'legacy' as const, score: 15.2, cost: 0.34 },
  { id: 'deepseek-r1-0528', name: 'R1 0528', release: '2025-05', status: 'legacy' as const, score: 13.8, cost: 0.42 },
  { id: 'deepseek-r1', name: 'R1', release: '2025-01', status: 'legacy' as const, score: 10.4, cost: 0.38 },
  { id: 'deepseek-v3', name: 'V3', release: '2024-12', status: 'legacy' as const, score: 6.4, cost: 0.14 },
  { id: 'deepseek-v2-5', name: 'V2.5', release: '2024-09', status: 'legacy' as const, score: 3.6, cost: 0.11 },
  { id: 'deepseek-v2', name: 'V2', release: '2024-05', status: 'legacy' as const, score: 2.5, cost: 0.09 },
];
