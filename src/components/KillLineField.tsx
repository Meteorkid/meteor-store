'use client';

import { useCallback, useEffect, useRef, useState, type KeyboardEvent as ReactKeyboardEvent, type PointerEvent as ReactPointerEvent } from 'react';
import { useLocale } from 'next-intl';
import {
  KILLLINE_EFFORTS,
  KILLLINE_FAMILY_COLOR,
  KILLLINE_FAMILY_SHAPE,
  KILLLINE_MODELS,
  type KillLineModel,
  type KillLinePoint,
} from '@/data/killline-models';
import styles from './KillLineField.module.css';

const SCORE_MIN = 0;
const SCORE_MAX = 70;
const COST_MIN = 0.015;
const COST_MAX = 30;
const KILL_SCORE = 50;
const KILL_COST = 4;
const LOG_MIN = Math.log10(COST_MIN);
const LOG_MAX = Math.log10(COST_MAX);
const MONO = 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace';

type ViewMode = '3d' | '2d';

interface ScreenPoint {
  x: number;
  y: number;
  depth: number;
}

interface FieldPoint {
  key: string;
  model: KillLineModel;
  point: KillLinePoint;
  effortIndex: number;
  color: string;
  shape: string;
}

interface HitPoint extends ScreenPoint {
  key: string;
  model: KillLineModel;
  point: KillLinePoint;
  radius: number;
}

interface ActivePoint {
  key: string;
  model: KillLineModel;
  point: KillLinePoint;
  x: number;
  y: number;
}

interface ArenaState {
  mode: ViewMode;
  families: string[];
  yaw: number;
  pitch: number;
  zoom: number;
  width: number;
  height: number;
  dpr: number;
  dragging: boolean;
  moved: boolean;
  startX: number;
  startY: number;
  lastX: number;
  lastY: number;
  hoverKey: string | null;
  selectedKey: string | null;
  hits: HitPoint[];
}

const FIELD_POINTS: FieldPoint[] = KILLLINE_MODELS.flatMap(model =>
  model.points.map(point => ({
    key: `${model.id}:${point.effort}`,
    model,
    point,
    effortIndex: KILLLINE_EFFORTS.indexOf(point.effort),
    color: KILLLINE_FAMILY_COLOR[model.family] ?? KILLLINE_FAMILY_COLOR.Other,
    shape: KILLLINE_FAMILY_SHAPE[model.family] ?? 'circle',
  })),
);

const POINT_BY_KEY = new Map(FIELD_POINTS.map(point => [point.key, point]));

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

function hexToRgba(hex: string, alpha: number) {
  const value = hex.replace('#', '');
  const full = value.length === 3 ? value.split('').map(char => char + char).join('') : value;
  const number = Number.parseInt(full, 16);
  const red = (number >> 16) & 255;
  const green = (number >> 8) & 255;
  const blue = number & 255;
  return `rgba(${red}, ${green}, ${blue}, ${alpha})`;
}

function bestPoint(model: KillLineModel) {
  return model.points.reduce((best, point) => (point.score > best.score ? point : best), model.points[0]);
}

function effortLabel(effort: KillLinePoint['effort']) {
  return effort === 'medium' ? 'MED' : effort.toUpperCase();
}

function shapePath(ctx: CanvasRenderingContext2D, shape: string, x: number, y: number, radius: number) {
  ctx.beginPath();
  switch (shape) {
    case 'diamond':
      ctx.moveTo(x, y - radius);
      ctx.lineTo(x + radius, y);
      ctx.lineTo(x, y + radius);
      ctx.lineTo(x - radius, y);
      ctx.closePath();
      break;
    case 'triangle':
      ctx.moveTo(x, y - radius * 1.12);
      ctx.lineTo(x + radius * 1.05, y + radius * 0.62);
      ctx.lineTo(x - radius * 1.05, y + radius * 0.62);
      ctx.closePath();
      break;
    case 'hex':
      for (let index = 0; index < 6; index += 1) {
        const angle = (Math.PI / 3) * index - Math.PI / 6;
        const px = x + Math.cos(angle) * radius;
        const py = y + Math.sin(angle) * radius;
        if (index === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      break;
    case 'square':
      ctx.rect(x - radius * 0.82, y - radius * 0.82, radius * 1.64, radius * 1.64);
      break;
    case 'star':
      for (let index = 0; index < 10; index += 1) {
        const inner = index % 2 === 1;
        const length = inner ? radius * 0.46 : radius;
        const angle = (Math.PI / 5) * index - Math.PI / 2;
        const px = x + Math.cos(angle) * length;
        const py = y + Math.sin(angle) * length;
        if (index === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      break;
    case 'cross': {
      const arm = radius * 0.48;
      ctx.moveTo(x - arm, y - radius);
      ctx.lineTo(x + arm, y - radius);
      ctx.lineTo(x + arm, y - arm);
      ctx.lineTo(x + radius, y - arm);
      ctx.lineTo(x + radius, y + arm);
      ctx.lineTo(x + arm, y + arm);
      ctx.lineTo(x + arm, y + radius);
      ctx.lineTo(x - arm, y + radius);
      ctx.lineTo(x - arm, y + arm);
      ctx.lineTo(x - radius, y + arm);
      ctx.lineTo(x - radius, y - arm);
      ctx.lineTo(x - arm, y - arm);
      ctx.closePath();
      break;
    }
    case 'ring':
      ctx.arc(x, y, radius * 0.82, 0, Math.PI * 2);
      ctx.moveTo(x + radius * 0.38, y);
      ctx.arc(x, y, radius * 0.38, 0, Math.PI * 2, true);
      break;
    case 'bar':
      ctx.rect(x - radius, y - radius * 0.34, radius * 2, radius * 0.68);
      break;
    case 'penta':
      for (let index = 0; index < 5; index += 1) {
        const angle = (Math.PI * 2 / 5) * index - Math.PI / 2;
        const px = x + Math.cos(angle) * radius;
        const py = y + Math.sin(angle) * radius;
        if (index === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      break;
    case 'tri-down':
      ctx.moveTo(x - radius, y - radius * 0.75);
      ctx.lineTo(x + radius, y - radius * 0.75);
      ctx.lineTo(x, y + radius);
      ctx.closePath();
      break;
    case 'grid': {
      const cell = radius * 0.62;
      for (let row = 0; row < 2; row += 1) {
        for (let column = 0; column < 2; column += 1) {
          ctx.rect(x - cell + column * cell * 1.05, y - cell + row * cell * 1.05, cell * 0.72, cell * 0.72);
        }
      }
      break;
    }
    case 'mirror':
      ctx.moveTo(x, y - radius);
      ctx.lineTo(x + radius, y);
      ctx.lineTo(x, y + radius);
      ctx.lineTo(x - radius, y);
      ctx.closePath();
      ctx.moveTo(x, y - radius * 0.45);
      ctx.lineTo(x + radius * 0.45, y);
      ctx.lineTo(x, y + radius * 0.45);
      ctx.lineTo(x - radius * 0.45, y);
      ctx.closePath();
      break;
    case 'up':
      ctx.moveTo(x - radius, y + radius * 0.7);
      ctx.lineTo(x, y - radius);
      ctx.lineTo(x + radius, y + radius * 0.7);
      ctx.lineTo(x + radius * 0.38, y + radius * 0.7);
      ctx.lineTo(x, y - radius * 0.1);
      ctx.lineTo(x - radius * 0.38, y + radius * 0.7);
      ctx.closePath();
      break;
    case 'wave':
      ctx.moveTo(x - radius, y);
      ctx.quadraticCurveTo(x - radius * 0.5, y - radius, x, y);
      ctx.quadraticCurveTo(x + radius * 0.5, y + radius, x + radius, y);
      ctx.lineTo(x + radius, y + radius * 0.3);
      ctx.quadraticCurveTo(x + radius * 0.5, y + radius * 1.3, x, y + radius * 0.3);
      ctx.quadraticCurveTo(x - radius * 0.5, y - radius * 0.7, x - radius, y + radius * 0.3);
      ctx.closePath();
      break;
    case 'drop':
      ctx.moveTo(x, y - radius * 1.1);
      ctx.bezierCurveTo(x + radius * 0.85, y - radius * 0.1, x + radius * 0.8, y + radius * 0.55, x, y + radius);
      ctx.bezierCurveTo(x - radius * 0.8, y + radius * 0.55, x - radius * 0.85, y - radius * 0.1, x, y - radius * 1.1);
      ctx.closePath();
      break;
    case 'kite':
      ctx.moveTo(x, y - radius * 1.2);
      ctx.lineTo(x + radius * 0.78, y);
      ctx.lineTo(x, y + radius * 0.82);
      ctx.lineTo(x - radius * 0.78, y);
      ctx.closePath();
      break;
    default:
      ctx.arc(x, y, radius, 0, Math.PI * 2);
  }
}

function drawShape(
  ctx: CanvasRenderingContext2D,
  shape: string,
  x: number,
  y: number,
  radius: number,
  fill: string | null,
  stroke: string | null,
  width = 1,
) {
  shapePath(ctx, shape, x, y, radius);
  if (fill) {
    ctx.fillStyle = fill;
    ctx.fill();
  }
  if (stroke) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = width;
    ctx.stroke();
  }
}

interface KillLineFieldProps {
  mode: ViewMode;
  families?: string[];
}

const EMPTY_FAMILIES: string[] = [];


function draw2DScene(ctx: CanvasRenderingContext2D, state: ArenaState, models: KillLineModel[], points: FieldPoint[]): HitPoint[] {
  const { width, height } = state;
  const mobile = width < 560;
  const left = mobile ? 34 : 46;
  const right = mobile ? 12 : 20;
  const top = mobile ? 18 : 18;
  const bottom = mobile ? 34 : 36;
  const plotWidth = Math.max(1, width - left - right);
  const plotHeight = Math.max(1, height - top - bottom);
  const hits: HitPoint[] = [];

  const xFor = (cost: number) => left + ((Math.log10(cost) - LOG_MIN) / (LOG_MAX - LOG_MIN)) * plotWidth;
  const yFor = (score: number) => top + (1 - (score - SCORE_MIN) / (SCORE_MAX - SCORE_MIN)) * plotHeight;
  const project2D = (cost: number, score: number): ScreenPoint => ({ x: xFor(cost), y: yFor(score), depth: 0 });

  const costTicks = [0.03, 0.1, 0.3, 1, 3, 10, 30];
  const labelTicks = mobile ? [0.03, 0.3, 3, 30] : costTicks;
  const scoreTicks = [0, 10, 20, 30, 40, 50, 60, 70];

  ctx.save();
  ctx.strokeStyle = 'rgba(255,255,255,0.075)';
  ctx.lineWidth = 1;
  ctx.setLineDash([2, 5]);
  for (const cost of costTicks) {
    ctx.beginPath();
    ctx.moveTo(xFor(cost), top);
    ctx.lineTo(xFor(cost), top + plotHeight);
    ctx.stroke();
  }
  for (const score of scoreTicks) {
    ctx.beginPath();
    ctx.moveTo(left, yFor(score));
    ctx.lineTo(left + plotWidth, yFor(score));
    ctx.stroke();
  }
  ctx.restore();

  // Kill zone
  ctx.fillStyle = 'rgba(255,90,82,0.055)';
  ctx.fillRect(xFor(KILL_COST), yFor(KILL_SCORE), xFor(COST_MAX) - xFor(KILL_COST), yFor(SCORE_MIN) - yFor(KILL_SCORE));
  ctx.save();
  ctx.setLineDash([4, 5]);
  ctx.strokeStyle = 'rgba(255,90,82,0.55)';
  ctx.beginPath();
  ctx.moveTo(left, yFor(KILL_SCORE));
  ctx.lineTo(left + plotWidth, yFor(KILL_SCORE));
  ctx.stroke();
  ctx.restore();

  ctx.save();
  ctx.font = `${mobile ? 7 : 8}px ${MONO}`;
  ctx.fillStyle = 'rgba(255,138,131,0.86)';
  ctx.textAlign = 'left';
  ctx.fillText('KILL LINE / 50', left + 6, yFor(KILL_SCORE) - 7);
  ctx.fillStyle = 'rgba(255,138,131,0.52)';
  ctx.fillText('KILL ZONE', Math.min(xFor(KILL_COST) + 6, width - 62), yFor(SCORE_MIN) - 10);
  ctx.restore();

  // Axes
  ctx.save();
  ctx.strokeStyle = 'rgba(255,255,255,0.24)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(left, top);
  ctx.lineTo(left, top + plotHeight);
  ctx.lineTo(left + plotWidth, top + plotHeight);
  ctx.stroke();
  ctx.restore();

  ctx.save();
  ctx.font = `${mobile ? 7 : 8}px ${MONO}`;
  ctx.fillStyle = 'rgba(183,193,200,0.56)';
  ctx.textAlign = 'center';
  for (const cost of labelTicks) {
    ctx.fillText(cost < 0.1 ? `$${cost.toFixed(2)}` : cost < 1 ? `$${cost.toFixed(1)}` : `$${cost.toFixed(0)}`, xFor(cost), top + plotHeight + 16);
  }
  ctx.textAlign = 'right';
  for (const score of scoreTicks) {
    ctx.fillText(String(score), left - 8, yFor(score) + 3);
  }
  ctx.fillStyle = 'rgba(183,193,200,0.52)';
  ctx.textAlign = 'left';
  ctx.fillText('INDEX ↑', left - 1, top - 7);
  ctx.textAlign = 'right';
  ctx.fillText('COST / TASK →', left + plotWidth, top + plotHeight + 27);
  ctx.restore();

  const selectedModelId = state.selectedKey ? POINT_BY_KEY.get(state.selectedKey)?.model.id : null;
  const hoverKey = state.hoverKey;

  // Model tracks
  for (const model of models) {
    if (model.points.length < 2) continue;
    const isSelected = model.id === selectedModelId;
    const isHovered = hoverKey?.startsWith(`${model.id}:`);
    const color = KILLLINE_FAMILY_COLOR[model.family] ?? KILLLINE_FAMILY_COLOR.Other;
    const sorted = model.points.slice().sort((a, b) => KILLLINE_EFFORTS.indexOf(a.effort) - KILLLINE_EFFORTS.indexOf(b.effort));
    ctx.save();
    ctx.globalAlpha = hoverKey && !isHovered && !isSelected ? 0.22 : 1;
    ctx.beginPath();
    sorted.forEach((point, index) => {
      const screen = project2D(point.cost, point.score);
      if (index === 0) ctx.moveTo(screen.x, screen.y);
      else ctx.lineTo(screen.x, screen.y);
    });
    ctx.strokeStyle = isSelected ? color : hexToRgba(color, 0.32);
    ctx.lineWidth = isSelected ? 2 : 1;
    ctx.stroke();
    ctx.restore();
  }

  // Pareto frontier
  const sortedPoints = points.slice().sort((a, b) => a.point.cost - b.point.cost);
  const frontier: FieldPoint[] = [];
  let bestScore = -Infinity;
  for (const point of sortedPoints) {
    if (point.point.score > bestScore + 0.001) {
      frontier.push(point);
      bestScore = point.point.score;
    }
  }
  if (frontier.length > 1) {
    ctx.save();
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    frontier.forEach((point, index) => {
      const screen = project2D(point.point.cost, point.point.score);
      if (index === 0) ctx.moveTo(screen.x, screen.y);
      else ctx.lineTo(screen.x, screen.y);
    });
    ctx.strokeStyle = 'rgba(198,255,94,0.66)';
    ctx.lineWidth = 1.2;
    ctx.stroke();
    ctx.restore();
    const last = project2D(frontier[frontier.length - 1].point.cost, frontier[frontier.length - 1].point.score);
    ctx.save();
    ctx.font = `${mobile ? 7 : 8}px ${MONO}`;
    ctx.fillStyle = 'rgba(198,255,94,0.72)';
    ctx.textAlign = 'right';
    ctx.fillText('VALUE FRONTIER', Math.max(86, Math.min(last.x - 8, width - 8)), Math.max(12, last.y - 12));
    ctx.restore();
  }

  const projected = points.map(point => ({
    ...point,
    screen: project2D(point.point.cost, point.point.score),
  })).sort((a, b) => {
    if (a.key === state.selectedKey) return 1;
    if (b.key === state.selectedKey) return -1;
    return b.point.score - a.point.score;
  });

  for (const point of projected) {
    const isSelected = point.key === state.selectedKey;
    const isHovered = point.key === hoverKey;
    const dimmed = hoverKey && !isHovered;
    const legacy = point.model.era === 'legacy';
    const radius = isSelected ? 7.2 : point.point.effort === 'max' ? 4.8 : 3.6;
    const screen = point.screen;

    if (isSelected || isHovered) {
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      ctx.globalAlpha = dimmed ? 0.2 : 1;
      const glow = ctx.createRadialGradient(screen.x, screen.y, 0, screen.x, screen.y, radius * 3);
      glow.addColorStop(0, hexToRgba(point.color, 0.3));
      glow.addColorStop(1, hexToRgba(point.color, 0));
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(screen.x, screen.y, radius * 3, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    ctx.save();
    ctx.globalAlpha = (legacy && !isSelected ? 0.5 : 1) * (dimmed ? 0.2 : 1);
    drawShape(
      ctx,
      point.shape,
      screen.x,
      screen.y,
      radius,
      legacy && !isSelected ? 'rgba(6,10,14,0.82)' : isSelected ? point.color : hexToRgba(point.color, 0.95),
      isSelected ? '#f4ffe0' : legacy ? hexToRgba(point.color, 0.95) : 'rgba(5,7,10,0.72)',
      isSelected ? 2 : legacy ? 1.5 : 1,
    );
    ctx.restore();

    if (isSelected || isHovered) {
      ctx.save();
      ctx.globalAlpha = dimmed ? 0.2 : 1;
      ctx.beginPath();
      ctx.arc(screen.x, screen.y, radius + 5, 0, Math.PI * 2);
      ctx.strokeStyle = isSelected ? 'rgba(198,255,94,0.72)' : 'rgba(255,255,255,0.48)';
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.restore();
    }

    hits.push({ ...screen, key: point.key, model: point.model, point: point.point, radius });
  }

  const labelModels = models.filter(model => model.label || model.id === selectedModelId);
  const labelItems = labelModels
    .map(model => {
      const point = bestPoint(model);
      return { model, screen: project2D(point.cost, point.score) };
    })
    .sort((a, b) => {
      if (a.model.id === selectedModelId) return -1;
      if (b.model.id === selectedModelId) return 1;
      return a.screen.y - b.screen.y;
    });

  const placed: { x: number; y: number; width: number; height: number }[] = [];
  ctx.save();
  ctx.font = `${mobile ? 8 : 9}px ${MONO}`;
  ctx.textAlign = 'left';
  for (const item of labelItems) {
    const isSelected = item.model.id === selectedModelId;
    const isHovered = hoverKey?.startsWith(`${item.model.id}:`);
    if (mobile && !isSelected && placed.length >= 2) continue;
    const text = item.model.name.replace('DeepSeek ', 'DS ');
    const textWidth = ctx.measureText(text).width;
    let x = item.screen.x + 10;
    let y = item.screen.y - 9;
    if (x + textWidth > width - 8) x = item.screen.x - textWidth - 12;
    x = clamp(x, 8, width - textWidth - 8);
    if (y < 14) y = item.screen.y + 17;
    const box = { x: x - 3, y: y - 9, width: textWidth + 6, height: 13 };
    if (placed.some(other => !(box.x + box.width < other.x || box.x > other.x + other.width || box.y + box.height < other.y || box.y > other.y + other.height))) {
      continue;
    }
    placed.push(box);
    ctx.globalAlpha = hoverKey && !isHovered && !isSelected ? 0.24 : 1;
    ctx.strokeStyle = isSelected ? 'rgba(198,255,94,0.46)' : 'rgba(255,255,255,0.18)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(item.screen.x + (x > item.screen.x ? 4 : -4), item.screen.y);
    ctx.lineTo(x, y - 3);
    ctx.stroke();
    ctx.fillStyle = 'rgba(5,7,10,0.84)';
    ctx.fillRect(x - 3, y - 9, textWidth + 6, 13);
    ctx.fillStyle = isSelected ? '#eaffc4' : 'rgba(224,231,228,0.74)';
    ctx.fillText(text, x, y);
  }
  ctx.restore();

  return hits;
}

export default function KillLineField({ mode, families = EMPTY_FAMILIES }: KillLineFieldProps) {
  const english = useLocale() === 'en';
  const hostRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const ctxRef = useRef<CanvasRenderingContext2D | null>(null);
  const frameRef = useRef<number | null>(null);
  const stateRef = useRef<ArenaState>({
    mode,
    families,
    yaw: -0.62,
    pitch: 0.34,
    zoom: 1,
    width: 0,
    height: 0,
    dpr: 1,
    dragging: false,
    moved: false,
    startX: 0,
    startY: 0,
    lastX: 0,
    lastY: 0,
    hoverKey: null,
    selectedKey: null,
    hits: [],
  });
  const [hover, setHover] = useState<ActivePoint | null>(null);
  const [selected, setSelected] = useState<ActivePoint | null>(null);
  const [size, setSize] = useState({ width: 0, height: 0 });

  const draw = useCallback(() => {
    const canvas = canvasRef.current;
    const ctx = ctxRef.current;
    const state = stateRef.current;
    if (!canvas || !ctx || !state.width || !state.height) return;

    const { width, height, yaw, pitch, zoom } = state;
    const mobile = width < 560;
    ctx.clearRect(0, 0, width, height);
    ctx.fillStyle = '#070c0d';
    ctx.fillRect(0, 0, width, height);

    const background = ctx.createRadialGradient(width * 0.5, height * 0.42, 0, width * 0.5, height * 0.42, Math.max(width, height) * 0.68);
    background.addColorStop(0, '#0b1112');
    background.addColorStop(0.55, '#070c0d');
    background.addColorStop(1, '#030708');
    ctx.fillStyle = background;
    ctx.fillRect(0, 0, width, height);

    const models = state.families.length
      ? KILLLINE_MODELS.filter(model => state.families.includes(model.family))
      : KILLLINE_MODELS;
    const points = state.families.length
      ? FIELD_POINTS.filter(point => state.families.includes(point.model.family))
      : FIELD_POINTS;

    if (state.mode === '2d') {
      state.hits = draw2DScene(ctx, state, models, points);
      return;
    }

    const geometry = () => ({
      cx: width * 0.5,
      cy: height * (mobile ? 0.43 : 0.5),
      scale: Math.min(width / (mobile ? 2.85 : 2.65), height / (mobile ? 2.35 : 2.3)) * zoom,
    });

    const normalize = (cost: number, score: number, effortIndex: number) => ({
      x: ((Math.log10(cost) - LOG_MIN) / (LOG_MAX - LOG_MIN)) * 2 - 1,
      y: ((score - SCORE_MIN) / (SCORE_MAX - SCORE_MIN)) * 2 - 1,
      z: (effortIndex / (KILLLINE_EFFORTS.length - 1)) * 2 - 1,
    });

    const project = (cost: number, score: number, effortIndex: number): ScreenPoint => {
      const normalized = normalize(cost, score, effortIndex);
      const x = normalized.x * (mobile ? 0.8 : 0.96);
      const y = normalized.y * (mobile ? 0.9 : 0.82);
      const z = normalized.z * 1.04;
      const cosYaw = Math.cos(yaw);
      const sinYaw = Math.sin(yaw);
      const x1 = x * cosYaw - z * sinYaw;
      const z1 = x * sinYaw + z * cosYaw;
      const cosPitch = Math.cos(pitch);
      const sinPitch = Math.sin(pitch);
      const y1 = y * cosPitch - z1 * sinPitch;
      const z2 = y * sinPitch + z1 * cosPitch;
      const perspective = 1 / (1 - z2 * 0.15);
      const geom = geometry();
      return {
        x: geom.cx + x1 * geom.scale * perspective,
        y: geom.cy - y1 * geom.scale * perspective,
        depth: z2,
      };
    };

    const line = (a: ScreenPoint, b: ScreenPoint, color: string, lineWidth = 1) => {
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      ctx.strokeStyle = color;
      ctx.lineWidth = lineWidth;
      ctx.stroke();
    };

    const polygon = (points: ScreenPoint[], fill: string | null, stroke: string | null, dash?: number[]) => {
      if (!points.length) return;
      ctx.beginPath();
      ctx.moveTo(points[0].x, points[0].y);
      for (let index = 1; index < points.length; index += 1) ctx.lineTo(points[index].x, points[index].y);
      ctx.closePath();
      if (fill) {
        ctx.fillStyle = fill;
        ctx.fill();
      }
      if (stroke) {
        ctx.save();
        if (dash) ctx.setLineDash(dash);
        ctx.strokeStyle = stroke;
        ctx.lineWidth = 1;
        ctx.stroke();
        ctx.restore();
      }
    };

    const floorY = SCORE_MIN;
    const costTicks = [0.03, 0.1, 0.3, 1, 3, 10, 30];
    const labelTicks = mobile ? [0.03, 0.3, 3, 30] : costTicks;
    const hits: HitPoint[] = [];

    // Floor
    const lanePoints = KILLLINE_EFFORTS.map((_, index) => project(COST_MIN, floorY, index));
    const farPoints = KILLLINE_EFFORTS.map((_, index) => project(COST_MAX, floorY, index));
    polygon([...lanePoints, ...farPoints.slice().reverse()], 'rgba(255,255,255,0.022)', 'rgba(255,255,255,0.10)');

    ctx.save();
    ctx.setLineDash([2, 5]);
    for (const cost of costTicks) {
      line(project(cost, floorY, 0), project(cost, floorY, KILLLINE_EFFORTS.length - 1), 'rgba(255,255,255,0.1)');
    }
    for (let index = 0; index < KILLLINE_EFFORTS.length; index += 1) {
      line(
        project(COST_MIN, floorY, index),
        project(COST_MAX, floorY, index),
        index === KILLLINE_EFFORTS.length - 1 ? 'rgba(255,255,255,0.16)' : 'rgba(255,255,255,0.07)',
      );
    }
    ctx.restore();

    ctx.save();
    ctx.font = `${mobile ? 7 : 8}px ${MONO}`;
    ctx.fillStyle = 'rgba(183,193,200,0.56)';
    ctx.textAlign = 'center';
    for (const cost of labelTicks) {
      const point = project(cost, floorY, 0);
      ctx.fillText(cost < 0.1 ? `$${cost.toFixed(2)}` : cost < 1 ? `$${cost.toFixed(1)}` : `$${cost.toFixed(0)}`, point.x, point.y + 17);
    }
    ctx.restore();

    ctx.save();
    ctx.font = `${mobile ? 7 : 8}px ${MONO}`;
    ctx.fillStyle = 'rgba(183,193,200,0.44)';
    ctx.textAlign = 'left';
    for (let index = 0; index < KILLLINE_EFFORTS.length; index += 1) {
      const point = project(COST_MAX, floorY, index);
      ctx.fillText(effortLabel(KILLLINE_EFFORTS[index]), Math.min(point.x + 7, width - 38), point.y + 3);
    }
    ctx.restore();

    // Kill plane and kill zone footprint
    const killCorners = [
      project(COST_MIN, KILL_SCORE, 0),
      project(COST_MAX, KILL_SCORE, 0),
      project(COST_MAX, KILL_SCORE, KILLLINE_EFFORTS.length - 1),
      project(COST_MIN, KILL_SCORE, KILLLINE_EFFORTS.length - 1),
    ];
    polygon(killCorners, 'rgba(255,90,82,0.035)', 'rgba(255,90,82,0.38)', [4, 5]);
    polygon(
      [
        project(KILL_COST, SCORE_MIN, 0),
        project(COST_MAX, SCORE_MIN, 0),
        project(COST_MAX, SCORE_MIN, KILLLINE_EFFORTS.length - 1),
        project(KILL_COST, SCORE_MIN, KILLLINE_EFFORTS.length - 1),
      ],
      'rgba(255,90,82,0.03)',
      null,
    );
    const killLabel = project(COST_MIN, KILL_SCORE, KILLLINE_EFFORTS.length - 1);
    ctx.save();
    ctx.font = `${mobile ? 7 : 8}px ${MONO}`;
    ctx.fillStyle = 'rgba(255,138,131,0.86)';
    ctx.textAlign = 'left';
    ctx.fillText('KILL LINE / 50', Math.max(8, killLabel.x + 7), killLabel.y - 8);
    ctx.restore();

    // Vertical index axis
    const axisBase = project(COST_MIN, SCORE_MIN, 0);
    const axisTop = project(COST_MIN, SCORE_MAX, 0);
    line(axisBase, axisTop, 'rgba(255,255,255,0.22)');
    ctx.save();
    ctx.font = `${mobile ? 7 : 8}px ${MONO}`;
    ctx.fillStyle = 'rgba(183,193,200,0.52)';
    ctx.textAlign = 'right';
    for (const score of [10, 20, 30, 40, 50, 60]) {
      const point = project(COST_MIN, score, 0);
      ctx.fillText(String(score), point.x - 7, point.y + 3);
      line(point, { x: point.x + 4, y: point.y, depth: point.depth }, 'rgba(255,255,255,0.18)');
    }
    ctx.fillStyle = 'rgba(183,193,200,0.62)';
    ctx.textAlign = 'left';
    ctx.fillText('COST / TASK →', project(COST_MAX, SCORE_MIN, 0).x - 78, project(COST_MAX, SCORE_MIN, 0).y + 31);
    ctx.save();
    ctx.translate(axisTop.x - 6, axisTop.y - 24);
    ctx.rotate(-Math.PI / 2);
    ctx.textAlign = 'center';
    ctx.fillText('INDEX →', 0, 0);
    ctx.restore();
    ctx.restore();

    const selectedModelId = state.selectedKey ? POINT_BY_KEY.get(state.selectedKey)?.model.id : null;
    const hoverKey = state.hoverKey;

    // Coverage curtains for selected and labeled models
    for (const model of models) {
      const isSelected = model.id === selectedModelId;
      if (!isSelected && !model.label) continue;
      if (model.points.length < 2) continue;
      const sorted = model.points.slice().sort((a, b) => KILLLINE_EFFORTS.indexOf(a.effort) - KILLLINE_EFFORTS.indexOf(b.effort));
      const topCurve = sorted.map(point => project(point.cost, point.score, KILLLINE_EFFORTS.indexOf(point.effort)));
      const floorCurve = sorted.map(point => project(point.cost, SCORE_MIN, KILLLINE_EFFORTS.indexOf(point.effort))).reverse();
      const color = KILLLINE_FAMILY_COLOR[model.family] ?? KILLLINE_FAMILY_COLOR.Other;
      polygon(
        [...topCurve, ...floorCurve],
        isSelected ? hexToRgba(color, 0.08) : 'rgba(255,255,255,0.022)',
        isSelected ? hexToRgba(color, 0.18) : null,
      );
    }

    // Model tracks
    for (const model of models) {
      if (model.points.length < 2) continue;
      const isSelected = model.id === selectedModelId;
      const isHovered = hoverKey?.startsWith(`${model.id}:`);
      const color = KILLLINE_FAMILY_COLOR[model.family] ?? KILLLINE_FAMILY_COLOR.Other;
      const sorted = model.points.slice().sort((a, b) => KILLLINE_EFFORTS.indexOf(a.effort) - KILLLINE_EFFORTS.indexOf(b.effort));
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      ctx.globalAlpha = hoverKey && !isHovered && !isSelected ? 0.22 : 1;
      ctx.beginPath();
      sorted.forEach((point, index) => {
        const screen = project(point.cost, point.score, KILLLINE_EFFORTS.indexOf(point.effort));
        if (index === 0) ctx.moveTo(screen.x, screen.y);
        else ctx.lineTo(screen.x, screen.y);
      });
      ctx.strokeStyle = isSelected ? color : hexToRgba(color, 0.3);
      ctx.lineWidth = isSelected ? 2 : 1;
      ctx.stroke();
      ctx.restore();
    }

    // Pareto frontier
    const sortedPoints = points.slice().sort((a, b) => a.point.cost - b.point.cost);
    const frontier: FieldPoint[] = [];
    let bestScore = -Infinity;
    for (const point of sortedPoints) {
      if (point.point.score > bestScore + 0.001) {
        frontier.push(point);
        bestScore = point.point.score;
      }
    }
    if (frontier.length > 1) {
      ctx.save();
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      frontier.forEach((point, index) => {
        const screen = project(point.point.cost, point.point.score, point.effortIndex);
        if (index === 0) ctx.moveTo(screen.x, screen.y);
        else ctx.lineTo(screen.x, screen.y);
      });
      ctx.strokeStyle = 'rgba(198,255,94,0.66)';
      ctx.lineWidth = 1.2;
      ctx.stroke();
      ctx.restore();
      const last = project(frontier[frontier.length - 1].point.cost, frontier[frontier.length - 1].point.score, frontier[frontier.length - 1].effortIndex);
      ctx.save();
      ctx.font = `${mobile ? 7 : 8}px ${MONO}`;
      ctx.fillStyle = 'rgba(198,255,94,0.72)';
      ctx.textAlign = 'right';
      ctx.fillText('VALUE FRONTIER', Math.max(82, Math.min(last.x - 8, width - 8)), Math.max(12, last.y - 12));
      ctx.restore();
    }

    // Points
    const projected = points.map(point => ({
      ...point,
      screen: project(point.point.cost, point.point.score, point.effortIndex),
    })).sort((a, b) => a.screen.depth - b.screen.depth);

    for (const point of projected) {
      const isSelected = point.key === state.selectedKey;
      const isHovered = point.key === hoverKey;
      const dimmed = hoverKey && !isHovered;
      const legacy = point.model.era === 'legacy';
      const radius = isSelected ? 8.4 : mobile ? (point.point.effort === 'max' ? 4.8 : 3.6) : point.point.effort === 'max' ? 5.8 : 4.4;
      const screen = point.screen;

      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      ctx.globalAlpha = dimmed ? 0.16 : 1;
      const glow = ctx.createRadialGradient(screen.x, screen.y, 0, screen.x, screen.y, radius * 3.1);
      glow.addColorStop(0, hexToRgba(point.color, isSelected ? 0.42 : legacy ? 0.09 : 0.18));
      glow.addColorStop(1, hexToRgba(point.color, 0));
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(screen.x, screen.y, radius * 3.1, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      if (!legacy || isSelected) {
        const floor = project(point.point.cost, SCORE_MIN, point.effortIndex);
        ctx.save();
        ctx.globalAlpha = dimmed ? 0.16 : 1;
        ctx.setLineDash([2, 4]);
        ctx.strokeStyle = hexToRgba(point.color, isSelected ? 0.24 : 0.1);
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(screen.x, screen.y);
        ctx.lineTo(floor.x, floor.y);
        ctx.stroke();
        ctx.restore();
      }

      ctx.save();
      ctx.globalAlpha = (legacy && !isSelected ? 0.5 : 1) * (dimmed ? 0.24 : 1);
      drawShape(
        ctx,
        point.shape,
        screen.x,
        screen.y,
        radius,
        legacy && !isSelected ? 'rgba(6,10,14,0.82)' : isSelected ? point.color : hexToRgba(point.color, 0.95),
        isSelected ? '#f4ffe0' : legacy ? hexToRgba(point.color, 0.95) : 'rgba(5,7,10,0.72)',
        isSelected ? 2 : legacy ? 1.5 : 1,
      );
      ctx.restore();

      if (isSelected || isHovered) {
        ctx.save();
        ctx.globalAlpha = dimmed ? 0.2 : 1;
        ctx.beginPath();
        ctx.arc(screen.x, screen.y, radius + 6, 0, Math.PI * 2);
        ctx.strokeStyle = isSelected ? 'rgba(198,255,94,0.72)' : 'rgba(255,255,255,0.48)';
        ctx.lineWidth = 1;
        ctx.stroke();
        ctx.restore();
      }

      hits.push({
        ...screen,
        key: point.key,
        model: point.model,
        point: point.point,
        radius,
      });
    }

    // Labels
    const labelModels = models.filter(model => model.label || model.id === selectedModelId);
    const labelItems = labelModels
      .map(model => {
        const point = bestPoint(model);
        return { model, point, screen: project(point.cost, point.score, KILLLINE_EFFORTS.indexOf(point.effort)) };
      })
      .sort((a, b) => {
        if (a.model.id === selectedModelId) return -1;
        if (b.model.id === selectedModelId) return 1;
        return a.screen.y - b.screen.y;
      });

    const placed: { x: number; y: number; width: number; height: number }[] = [];
    ctx.save();
    ctx.font = `${mobile ? 8 : 9}px ${MONO}`;
    ctx.textAlign = 'left';
    for (const item of labelItems) {
      const isSelected = item.model.id === selectedModelId;
      const isHovered = hoverKey?.startsWith(`${item.model.id}:`);
      if (mobile && !isSelected && placed.length >= 2) continue;
      const text = item.model.name.replace('DeepSeek ', 'DS ');
      const textWidth = ctx.measureText(text).width;
      let x = item.screen.x + 11;
      let y = item.screen.y - 12;
      if (x + textWidth > width - 10) x = item.screen.x - textWidth - 13;
      x = clamp(x, 8, width - textWidth - 8);
      if (y < 16) y = item.screen.y + 20;
      const box = { x: x - 3, y: y - 9, width: textWidth + 6, height: 13 };
      if (placed.some(other => !(box.x + box.width < other.x || box.x > other.x + other.width || box.y + box.height < other.y || box.y > other.y + other.height))) {
        continue;
      }
      placed.push(box);
      ctx.globalAlpha = hoverKey && !isHovered && !isSelected ? 0.24 : 1;
      ctx.strokeStyle = isSelected ? 'rgba(198,255,94,0.46)' : 'rgba(255,255,255,0.18)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(item.screen.x + (x > item.screen.x ? 4 : -4), item.screen.y);
      ctx.lineTo(x, y - 3);
      ctx.stroke();
      ctx.fillStyle = 'rgba(5,7,10,0.84)';
      ctx.fillRect(x - 3, y - 9, textWidth + 6, 13);
      ctx.fillStyle = isSelected ? '#eaffc4' : 'rgba(224,231,228,0.74)';
      ctx.fillText(text, x, y);
    }
    ctx.restore();

    state.hits = hits;
  }, []);

  const scheduleDraw = useCallback(() => {
    if (frameRef.current !== null) return;
    frameRef.current = requestAnimationFrame(() => {
      frameRef.current = null;
      draw();
    });
  }, [draw]);

  const resize = useCallback(() => {
    const host = hostRef.current;
    const canvas = canvasRef.current;
    if (!host || !canvas) return;
    const rect = host.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const state = stateRef.current;
    state.width = Math.max(280, rect.width);
    state.height = Math.max(280, rect.height);
    state.dpr = dpr;
    setSize({ width: state.width, height: state.height });
    canvas.width = Math.round(state.width * dpr);
    canvas.height = Math.round(state.height * dpr);
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctxRef.current = ctx;
    draw();
  }, [draw]);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(host);
    return () => {
      observer.disconnect();
      if (frameRef.current !== null) cancelAnimationFrame(frameRef.current);
    };
  }, [resize]);

  useEffect(() => {
    const state = stateRef.current;
    if (state.mode === mode) return;
    state.mode = mode;
    state.hoverKey = null;
    state.selectedKey = null;
    setHover(null);
    setSelected(null);
    scheduleDraw();
  }, [mode, scheduleDraw]);

  useEffect(() => {
    const state = stateRef.current;
    const same = state.families.length === families.length && state.families.every((family, index) => family === families[index]);
    if (same) return;
    state.families = families;
    state.hoverKey = null;
    state.selectedKey = null;
    setHover(null);
    setSelected(null);
    scheduleDraw();
  }, [families, scheduleDraw]);

  useEffect(() => {
    stateRef.current.hoverKey = hover?.key ?? null;
    scheduleDraw();
  }, [hover, scheduleDraw]);

  useEffect(() => {
    stateRef.current.selectedKey = selected?.key ?? null;
    scheduleDraw();
  }, [selected, scheduleDraw]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const onWheel = (event: WheelEvent) => {
      if (stateRef.current.mode !== '3d') return;
      event.preventDefault();
      const state = stateRef.current;
      state.zoom = clamp(state.zoom * (event.deltaY > 0 ? 0.94 : 1.06), 0.72, 1.55);
      scheduleDraw();
    };
    canvas.addEventListener('wheel', onWheel, { passive: false });
    return () => canvas.removeEventListener('wheel', onWheel);
  }, [scheduleDraw]);

  const pointAt = (x: number, y: number) => {
    const state = stateRef.current;
    let best: HitPoint | null = null;
    let distance = Infinity;
    for (const hit of state.hits) {
      const current = Math.hypot(hit.x - x, hit.y - y);
      if (current <= Math.max(10, hit.radius + 6) && current < distance) {
        best = hit;
        distance = current;
      }
    }
    return best;
  };

  const updateHover = (x: number, y: number) => {
    const hit = pointAt(x, y);
    const state = stateRef.current;
    const key = hit?.key ?? null;
    if (key === state.hoverKey) return;
    state.hoverKey = key;
    setHover(hit ? { key: hit.key, model: hit.model, point: hit.point, x: hit.x, y: hit.y } : null);
  };

  const localPoint = (event: ReactPointerEvent<HTMLCanvasElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    return { x: event.clientX - rect.left, y: event.clientY - rect.top };
  };

  const handlePointerDown = (event: ReactPointerEvent<HTMLCanvasElement>) => {
    if (event.pointerType === 'mouse' && event.button !== 0) return;
    const state = stateRef.current;
    state.dragging = true;
    state.moved = false;
    state.startX = event.clientX;
    state.startY = event.clientY;
    state.lastX = event.clientX;
    state.lastY = event.clientY;
    event.currentTarget.setPointerCapture(event.pointerId);
    event.currentTarget.classList.add(styles.grabbing);
  };

  const handlePointerMove = (event: ReactPointerEvent<HTMLCanvasElement>) => {
    const state = stateRef.current;
    const position = localPoint(event);
    if (!state.dragging) {
      if (event.pointerType === 'mouse') updateHover(position.x, position.y);
      return;
    }
    const travel = Math.abs(event.clientX - state.startX) + Math.abs(event.clientY - state.startY);
    if (!state.moved && travel > 3) {
      state.moved = true;
      state.hoverKey = null;
      setHover(null);
      if (state.selectedKey) {
        state.selectedKey = null;
        setSelected(null);
      }
    }
    if (state.moved && state.mode === '3d') {
      const dx = event.clientX - state.lastX;
      const dy = event.clientY - state.lastY;
      state.yaw += dx * 0.0085;
      state.pitch = clamp(state.pitch + dy * 0.006, -0.14, 1.12);
      state.lastX = event.clientX;
      state.lastY = event.clientY;
      scheduleDraw();
    }
  };

  const handlePointerUp = (event: ReactPointerEvent<HTMLCanvasElement>) => {
    const state = stateRef.current;
    const position = localPoint(event);
    const wasDragging = state.dragging;
    const moved = state.moved;
    state.dragging = false;
    state.moved = false;
    event.currentTarget.classList.remove(styles.grabbing);
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
    if (!wasDragging || moved) return;
    const hit = pointAt(position.x, position.y);
    if (!hit) {
      state.selectedKey = null;
      setSelected(null);
      return;
    }
    if (state.selectedKey === hit.key) {
      state.selectedKey = null;
      setSelected(null);
      return;
    }
    state.selectedKey = hit.key;
    setSelected({ key: hit.key, model: hit.model, point: hit.point, x: hit.x, y: hit.y });
  };

  const handlePointerLeave = () => {
    if (stateRef.current.dragging) return;
    stateRef.current.hoverKey = null;
    setHover(null);
  };

  const handleKeyDown = (event: ReactKeyboardEvent<HTMLCanvasElement>) => {
    const state = stateRef.current;
    let handled = true;
    if (state.mode !== '3d' && event.key !== 'Escape') return;
    if (event.key === 'ArrowLeft') state.yaw -= 0.12;
    else if (event.key === 'ArrowRight') state.yaw += 0.12;
    else if (event.key === 'ArrowUp') state.pitch = clamp(state.pitch - 0.08, -0.14, 1.12);
    else if (event.key === 'ArrowDown') state.pitch = clamp(state.pitch + 0.08, -0.14, 1.12);
    else if (event.key === '+' || event.key === '=') state.zoom = clamp(state.zoom * 1.06, 0.72, 1.55);
    else if (event.key === '-') state.zoom = clamp(state.zoom * 0.94, 0.72, 1.55);
    else if (event.key === 'Escape') {
      state.selectedKey = null;
      setSelected(null);
    } else handled = false;
    if (handled) {
      event.preventDefault();
      scheduleDraw();
    }
  };

  const resetView = () => {
    const state = stateRef.current;
    state.yaw = -0.62;
    state.pitch = 0.34;
    state.zoom = 1;
    scheduleDraw();
  };

  const active = hover ?? selected;
  const tooltipStyle = active
    ? {
        left: clamp(active.x + 14, 8, Math.max(8, size.width - 214)),
        top: clamp(active.y - 76, 8, Math.max(8, size.height - 112)),
      }
    : undefined;

  return (
    <div ref={hostRef} className={styles.field} data-killline-field>
      <canvas
        ref={canvasRef}
        className={styles.canvas}
        tabIndex={0}
        role="img"
        aria-label={
          english
            ? '3D model value battlefield. Cost is the horizontal axis, index the vertical axis and reasoning effort the depth. Drag to rotate, scroll to zoom, click a point for details.'
            : '三维模型价值战场。横轴为每任务成本，纵轴为综合指数，深度为推理档位。拖拽旋转，滚轮缩放，点击模型查看详情。'
        }
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onPointerLeave={handlePointerLeave}
        onDoubleClick={resetView}
        onKeyDown={handleKeyDown}
      />
      {active ? (
        <div className={styles.tip} style={tooltipStyle} role="status">
          <div className={styles.tipName}>{active.model.name}</div>
          <div className={styles.tipMeta}>{active.model.family} · {active.model.release}</div>
          <div className={styles.tipGrid}>
            <span>INDEX</span><b>{active.point.score}</b>
            <span>COST / TASK</span><b>${active.point.cost < 1 ? active.point.cost.toFixed(2) : active.point.cost.toFixed(1)}</b>
            <span>EFFORT</span><b>{effortLabel(active.point.effort)}</b>
          </div>
        </div>
      ) : (
        <div className={styles.hint}>
          {mode === '3d'
            ? english ? 'DRAG TO ORBIT · CLICK A POINT' : '拖拽旋转 · 点击模型'
            : english ? 'CLICK A POINT FOR DETAILS' : '点击散点查看详情'}
        </div>
      )}
    </div>
  );
}
