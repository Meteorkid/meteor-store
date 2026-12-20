'use client';

import { forwardRef, useCallback, useEffect, useImperativeHandle, useLayoutEffect, useRef, useState, type KeyboardEvent as ReactKeyboardEvent, type PointerEvent as ReactPointerEvent } from 'react';
import { useLocale } from 'next-intl';
import {
  KILLLINE_EFFORTS,
  KILLLINE_FAMILY_COLOR,
  KILLLINE_FAMILY_SHAPE,
  KILLLINE_MODELS,
  type KillLineModel,
  type KillLinePoint,
} from '@/data/killline-models';
import {
  formatKillLineCost,
  getKillLineDominance,
  getKillLineFrontier,
  getKillLineHit,
  getKillLineLabels,
  KILLLINE_COST_THRESHOLD as KILL_COST,
  KILLLINE_SCORE_THRESHOLD as KILL_SCORE,
} from '@/lib/killline-chart';
import styles from './KillLineField.module.css';

const SCORE_MIN = 0;
const SCORE_MAX = 70;
const COST_MIN = 0.005;
const COST_MAX = 30;
const PITCH_LIMIT = Math.PI / 2 - 0.02;
// 允许转到正下方：底面预设与自由旋转都需要越过地平线
const PITCH_FLOOR = -PITCH_LIMIT;
const ZOOM_MIN = 0.65;
const ZOOM_MAX = 6;
// 松手惯性的衰减时间常数（ms）与缩放缓动时间常数
const INERTIA_TAU = 320;
const ZOOM_TAU = 90;
const FREE_PERSPECTIVE = 0.15;
const PRESET_PERSPECTIVE = 0.02;
const AXIS_COLOR = { x: '#78beff', y: '#c6ff5e', z: '#ffaa78' } as const;
const LOG_MIN = Math.log10(COST_MIN);
const LOG_MAX = Math.log10(COST_MAX);
const logCost = (cost: number) => (cost > 0 ? Math.log10(cost) : LOG_MIN);
const hasCost = (cost: number) => cost > 0;
const MONO = 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace';
type ViewMode = '3d' | '2d';

/** 相机预设：free 为轴测全景，其余三个各自正对一个切面。 */
export type KillLineView = 'free' | 'front' | 'back' | 'top' | 'bottom' | 'left' | 'right';

/** 斩杀体显示：选中模型、全部多档位模型轮廓、关闭。 */
export type KillLineBodyMode = 'selected' | 'all' | 'off';

export interface KillLineFieldHandle {
  setView: (view: KillLineView) => void;
}

const VIEW_ANGLES: Record<KillLineView, { yaw: number; pitch: number }> = {
  free: { yaw: -0.62, pitch: 0.38 },
  front: { yaw: 0, pitch: 0.015 },
  back: { yaw: Math.PI, pitch: 0.015 },
  top: { yaw: 0, pitch: Math.PI / 2 - 0.02 },
  bottom: { yaw: 0, pitch: -Math.PI / 2 + 0.02 },
  left: { yaw: -Math.PI / 2, pitch: 0.015 },
  right: { yaw: Math.PI / 2, pitch: 0.015 },
};

/** 每个相机面实际对应的正交切面。 */
export function killLineViewPlane(view: KillLineView): 'xy' | 'xz' | 'yz' | 'free' {
  if (view === 'front' || view === 'back') return 'xy';
  if (view === 'top' || view === 'bottom') return 'xz';
  if (view === 'left' || view === 'right') return 'yz';
  return 'free';
}

interface ScreenPoint {
  x: number;
  y: number;
  depth: number;
}

/** 盒子半边长与横向拉伸系数，和 project() 共用一套口径。 */
function boxShape(mobile: boolean) {
  return { x: mobile ? 0.8 : 0.96, y: mobile ? 0.9 : 0.82, z: 1.04, stretchX: mobile ? 1.06 : 1.32 };
}

/** 单一角度下盒子投影的半宽/半高（单位缩放）。 */
function boxExtent(mobile: boolean, yaw: number, pitch: number, strength: number) {
  const shape = boxShape(mobile);
  const cosYaw = Math.cos(yaw);
  const sinYaw = Math.sin(yaw);
  const cosPitch = Math.cos(pitch);
  const sinPitch = Math.sin(pitch);
  let maxX = 0;
  let maxY = 0;
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const x = sx * shape.x;
        const y = sy * shape.y;
        const z = sz * shape.z;
        const x1 = x * cosYaw - z * sinYaw;
        const z1 = x * sinYaw + z * cosYaw;
        const y1 = y * cosPitch - z1 * sinPitch;
        const z2 = y * sinPitch + z1 * cosPitch;
        const perspective = 1 / (1 - z2 * strength);
        maxX = Math.max(maxX, Math.abs(x1 * perspective * shape.stretchX));
        maxY = Math.max(maxY, Math.abs(y1 * perspective));
      }
    }
  }
  return { x: maxX, y: maxY };
}

/**
 * 自由视角下所有可达角度的投影包络。视口按它适配，转到任何角度盒子都不出框——
 * 旧实现按固定角度定尺寸，转到对角线方向时角和标签就被裁掉。
 */
const ENVELOPE = [false, true].map(mobile => {
  let x = 0;
  let y = 0;
  for (let yawStep = 0; yawStep < 72; yawStep += 1) {
    for (let pitchStep = 0; pitchStep <= 12; pitchStep += 1) {
      const pitch = PITCH_FLOOR + ((PITCH_LIMIT - PITCH_FLOOR) * pitchStep) / 12;
      const extent = boxExtent(mobile, (yawStep / 72) * Math.PI * 2, pitch, FREE_PERSPECTIVE);
      x = Math.max(x, extent.x);
      y = Math.max(y, extent.y);
    }
  }
  return { x, y };
});

interface SafeRect {
  left: number;
  top: number;
  right: number;
  bottom: number;
}

/** 安全区：顶部保持呼吸感，底部让开悬浮的控制条（实测其位置）。 */
function measureSafeRect(host: HTMLElement, width: number, height: number): SafeRect {
  const safe: SafeRect = { left: 0, top: width < 560 ? 28 : 18, right: width, bottom: height - 8 };
  const hostRect = host.getBoundingClientRect();
  const dock = host.closest('[data-killline-hero]')?.querySelector<HTMLElement>('[data-killline-dock]');
  if (dock) {
    const rect = dock.getBoundingClientRect();
    const overlapsHost = rect.height > 0 && rect.top < hostRect.bottom && rect.bottom > hostRect.top && rect.left < hostRect.right && rect.right > hostRect.left;
    if (overlapsHost) safe.bottom = Math.min(safe.bottom, rect.top - hostRect.top - 8);
  }
  if (safe.bottom - safe.top < 200) safe.bottom = height - 8;
  return safe;
}

function fitScale(safe: SafeRect, extent: { x: number; y: number }, mobile: boolean) {
  const halfWidth = Math.max(40, (safe.right - safe.left) / 2 - (mobile ? 30 : 64));
  const halfHeight = Math.max(40, (safe.bottom - safe.top) / 2 - (mobile ? 22 : 30));
  return Math.min(halfWidth / extent.x, halfHeight / extent.y);
}

function angleDelta(target: number, current: number) {
  let delta = (target - current) % (Math.PI * 2);
  if (delta > Math.PI) delta -= Math.PI * 2;
  if (delta < -Math.PI) delta += Math.PI * 2;
  return delta;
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
}

interface ArenaState {
  mode: ViewMode;
  preset: KillLineView;
  showSurfaces: boolean;
  bodyMode: KillLineBodyMode;
  families: string[];
  yaw: number;
  pitch: number;
  zoom: number;
  targetZoom: number;
  panX: number;
  panY: number;
  targetPanX: number;
  targetPanY: number;
  inertia: boolean;
  vYaw: number;
  vPitch: number;
  lastMoveAt: number;
  lastFrameAt: number;
  safe: SafeRect;
  pointers: Map<number, { x: number; y: number }>;
  pinchDistance: number;
  pinchZoom: number;
  reducedMotion: boolean;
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

function focusedPoint(model: KillLineModel, state: ArenaState) {
  const hovered = state.hoverKey ? POINT_BY_KEY.get(state.hoverKey) : undefined;
  if (hovered?.model.id === model.id) return hovered;
  const selected = state.selectedKey ? POINT_BY_KEY.get(state.selectedKey) : undefined;
  return selected?.model.id === model.id ? selected : undefined;
}

function arrowHead(ctx: CanvasRenderingContext2D, from: ScreenPoint, to: ScreenPoint, color: string, size: number) {
  const angle = Math.atan2(to.y - from.y, to.x - from.x);
  ctx.beginPath();
  ctx.moveTo(to.x, to.y);
  ctx.lineTo(to.x - Math.cos(angle - 0.42) * size, to.y - Math.sin(angle - 0.42) * size);
  ctx.lineTo(to.x - Math.cos(angle + 0.42) * size, to.y - Math.sin(angle + 0.42) * size);
  ctx.closePath();
  ctx.fillStyle = color;
  ctx.fill();
}

function drawAxisBadge(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  color: string,
  safe: SafeRect,
  mobile: boolean,
) {
  ctx.save();
  ctx.font = `700 ${mobile ? 8 : 9}px ${MONO}`;
  const padX = mobile ? 4 : 5;
  const height = mobile ? 14 : 16;
  const textWidth = ctx.measureText(text).width;
  const boxWidth = textWidth + padX * 2;
  const bx = clamp(x - boxWidth / 2, safe.left + 6, safe.right - boxWidth - 6);
  const by = clamp(y - height / 2, safe.top + 2, safe.bottom - height - 2);
  ctx.fillStyle = 'rgba(5,9,10,0.86)';
  ctx.strokeStyle = hexToRgba(color, 0.55);
  ctx.lineWidth = 1;
  ctx.fillRect(bx, by, boxWidth, height);
  ctx.strokeRect(bx, by, boxWidth, height);
  ctx.fillStyle = color;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, bx + boxWidth / 2, by + height / 2 + 0.5);
  ctx.restore();
}

/** 左下角 3D 方位球：实时显示 XYZ 三轴当前朝向。 */
function drawAxisGizmo(ctx: CanvasRenderingContext2D, yaw: number, pitch: number, safe: SafeRect, mobile: boolean) {
  const radius = mobile ? 16 : 22;
  const gx = safe.left + radius + (mobile ? 12 : 18);
  const gy = safe.bottom - radius - (mobile ? 10 : 14);
  const cosYaw = Math.cos(yaw);
  const sinYaw = Math.sin(yaw);
  const cosPitch = Math.cos(pitch);
  const sinPitch = Math.sin(pitch);

  const axes = (['x', 'y', 'z'] as const)
    .map(axis => {
      const vx = axis === 'x' ? 1 : 0;
      const vy = axis === 'y' ? 1 : 0;
      const vz = axis === 'z' ? 1 : 0;
      const x1 = vx * cosYaw - vz * sinYaw;
      const z1 = vx * sinYaw + vz * cosYaw;
      const y1 = vy * cosPitch - z1 * sinPitch;
      const depth = vy * sinPitch + z1 * cosPitch;
      return { axis, x: x1, y: y1, depth };
    })
    .sort((a, b) => a.depth - b.depth);

  ctx.save();
  ctx.beginPath();
  ctx.arc(gx, gy, radius + 7, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(5,9,10,0.78)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.14)';
  ctx.lineWidth = 1;
  ctx.stroke();

  ctx.font = `700 ${mobile ? 8 : 9}px ${MONO}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  for (const item of axes) {
    const color = AXIS_COLOR[item.axis];
    const ex = gx + item.x * radius;
    const ey = gy - item.y * radius;
    ctx.globalAlpha = item.depth < -0.15 ? 0.42 : 1;
    ctx.beginPath();
    ctx.moveTo(gx, gy);
    ctx.lineTo(ex, ey);
    ctx.strokeStyle = color;
    ctx.lineWidth = 1.7;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(ex, ey, 2.3, 0, Math.PI * 2);
    ctx.fillStyle = color;
    ctx.fill();
    const len = Math.hypot(item.x, item.y);
    if (len > 0.16) {
      const lx = ex + (item.x / len) * 7.5;
      const ly = ey - (item.y / len) * 7.5;
      ctx.fillText(item.axis.toUpperCase(), lx, ly);
    }
  }
  ctx.restore();
}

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

function killBodyMetric(model: KillLineModel): { volume: number; span: string } | null {
  const sorted = model.points
    .slice()
    .sort((a, b) => KILLLINE_EFFORTS.indexOf(a.effort) - KILLLINE_EFFORTS.indexOf(b.effort));
  if (sorted.length < 2 || sorted.some(point => !hasCost(point.cost))) return null;
  const lastIndex = KILLLINE_EFFORTS.length - 1;
  const normalizedCost = (cost: number) => clamp((logCost(cost) - LOG_MIN) / (LOG_MAX - LOG_MIN), 0, 1);
  const normalizedScore = (score: number) => clamp((score - SCORE_MIN) / (SCORE_MAX - SCORE_MIN), 0, 1);
  let volume = 0;
  for (let index = 0; index < sorted.length - 1; index += 1) {
    const from = sorted[index];
    const to = sorted[index + 1];
    const z0 = KILLLINE_EFFORTS.indexOf(from.effort) / lastIndex;
    const z1 = KILLLINE_EFFORTS.indexOf(to.effort) / lastIndex;
    const u0 = normalizedCost(from.cost);
    const u1 = normalizedCost(to.cost);
    const v0 = normalizedScore(from.score);
    const v1 = normalizedScore(to.score);
    const area = (t: number) => (1 - (u0 + (u1 - u0) * t)) * (v0 + (v1 - v0) * t);
    // u/v 在档位间线性插值，截面积是二次函数；Simpson 对该段精确。
    volume += ((z1 - z0) / 6) * (area(0) + 4 * area(0.5) + area(1));
  }
  return {
    volume: clamp(volume * 100, 0, 100),
    span: `${effortLabel(sorted[0].effort)}→${effortLabel(sorted[sorted.length - 1].effort)}`,
  };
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
    case 'octa':
      for (let index = 0; index < 8; index += 1) {
        const angle = (Math.PI / 4) * index - Math.PI / 8;
        const px = x + Math.cos(angle) * radius;
        const py = y + Math.sin(angle) * radius;
        if (index === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      break;
    case 'bowtie':
      ctx.moveTo(x - radius, y - radius * 0.62);
      ctx.lineTo(x, y);
      ctx.lineTo(x - radius, y + radius * 0.62);
      ctx.closePath();
      ctx.moveTo(x + radius, y - radius * 0.62);
      ctx.lineTo(x, y);
      ctx.lineTo(x + radius, y + radius * 0.62);
      ctx.closePath();
      break;
    case 'step':
      ctx.moveTo(x - radius, y + radius * 0.8);
      ctx.lineTo(x - radius, y + radius * 0.16);
      ctx.lineTo(x - radius * 0.32, y + radius * 0.16);
      ctx.lineTo(x - radius * 0.32, y - radius * 0.36);
      ctx.lineTo(x + radius * 0.34, y - radius * 0.36);
      ctx.lineTo(x + radius * 0.34, y - radius * 0.86);
      ctx.lineTo(x + radius, y - radius * 0.86);
      ctx.lineTo(x + radius, y + radius * 0.8);
      ctx.closePath();
      break;
    case 'shield':
      ctx.moveTo(x - radius * 0.86, y - radius * 0.76);
      ctx.lineTo(x + radius * 0.86, y - radius * 0.76);
      ctx.lineTo(x + radius * 0.86, y + radius * 0.08);
      ctx.quadraticCurveTo(x + radius * 0.7, y + radius * 0.86, x, y + radius * 1.06);
      ctx.quadraticCurveTo(x - radius * 0.7, y + radius * 0.86, x - radius * 0.86, y + radius * 0.08);
      ctx.closePath();
      break;
    case 'notch':
      ctx.moveTo(x - radius, y - radius * 0.86);
      ctx.lineTo(x - radius * 0.42, y - radius * 0.86);
      ctx.lineTo(x, y - radius * 0.28);
      ctx.lineTo(x + radius * 0.42, y - radius * 0.86);
      ctx.lineTo(x + radius, y - radius * 0.86);
      ctx.lineTo(x + radius, y + radius * 0.86);
      ctx.lineTo(x - radius, y + radius * 0.86);
      ctx.closePath();
      break;
    case 'double-ring':
      ctx.arc(x, y, radius * 0.92, 0, Math.PI * 2);
      ctx.moveTo(x + radius * 0.46, y);
      ctx.arc(x, y, radius * 0.46, 0, Math.PI * 2, true);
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

function drawModelMarker(
  ctx: CanvasRenderingContext2D,
  item: FieldPoint & { screen: ScreenPoint },
  state: ArenaState,
  radius: number,
  dense: boolean,
  killed = false,
) {
  const selected = item.key === state.selectedKey;
  const hovered = item.key === state.hoverKey;
  const legacy = item.model.era === 'legacy';
  const missingCost = !hasCost(item.point.cost);
  const dimmed = state.hoverKey && !hovered;
  const outline = legacy || missingCost;
  const color = hexToRgba(item.color, 0.95);
  const fill = outline ? (missingCost ? 'rgba(6,10,14,0.86)' : 'rgba(6,10,14,0.82)') : color;
  const opacity = killed && !selected && !hovered
    ? 0.34
    : legacy && !selected && !hovered
      ? (dense ? 0.42 : 0.6)
      : 1;

  ctx.save();
  ctx.globalAlpha = opacity * (dimmed ? 0.2 : 1);
  const { x, y } = item.screen;
  drawShape(
    ctx, item.shape, x, y, radius,
    selected ? item.color : fill,
    selected ? '#f4ffe0' : killed ? 'rgba(255,96,88,0.9)' : outline ? color : 'rgba(5,7,10,0.72)',
    selected ? 2 : outline || killed ? 1.3 : 1,
  );
  if (killed && !selected && !hovered) {
    const cross = Math.max(2.6, radius * 0.65);
    ctx.beginPath();
    ctx.moveTo(x - cross, y - cross);
    ctx.lineTo(x + cross, y + cross);
    ctx.moveTo(x + cross, y - cross);
    ctx.lineTo(x - cross, y + cross);
    ctx.strokeStyle = 'rgba(255,102,94,0.82)';
    ctx.lineWidth = 1;
    ctx.stroke();
  }
  if (selected || hovered) {
    ctx.beginPath();
    ctx.arc(x, y, radius + (state.mode === '2d' ? 5 : 6), 0, Math.PI * 2);
    ctx.strokeStyle = selected ? 'rgba(198,255,94,0.72)' : 'rgba(255,255,255,0.48)';
    ctx.lineWidth = 1;
    ctx.stroke();
  }
  ctx.restore();
}

interface KillLineFieldProps {
  mode: ViewMode;
  families?: string[];
  showSurfaces?: boolean;
  bodyMode?: KillLineBodyMode;
  preset?: KillLineView;
  dockOpen?: boolean;
  onOrbit?: () => void;
}

const EMPTY_FAMILIES: string[] = [];

interface LabelItem {
  model: KillLineModel;
  screen: ScreenPoint;
}

interface LabelRect {
  x: number;
  y: number;
  width: number;
  height: number;
}

/** 放大时逐步显示更多模型。标注只在锚点附近避让，防止引线横穿图表。 */
function drawLabels(
  ctx: CanvasRenderingContext2D,
  items: LabelItem[],
  options: {
    width: number;
    height: number;
    mobile: boolean;
    zoom: number;
    dimKey?: string | null;
    selectedModelId: string | null;
    bounds?: { left: number; top: number; right: number; bottom: number };
    obstacles?: { x: number; y: number; r: number }[];
  },
) {
  const { width, height, mobile, dimKey, selectedModelId, zoom } = options;
  const rawBounds = options.bounds ?? { left: 4, top: 12, right: width - 4, bottom: height - 6 };
  // 画布外一律不画：DPR 缩放或安全区算偏时，标签会贴着右边缘被切开。
  const bounds = {
    left: Math.max(2, rawBounds.left),
    top: Math.max(2, rawBounds.top),
    right: Math.min(rawBounds.right, width - 6),
    bottom: Math.min(rawBounds.bottom, height - 6),
  };
  const fontSize = mobile ? 10 : 11;
  const font = `${fontSize}px ${MONO}`;
  const boxHeight = fontSize + (mobile ? 4 : 5);
  const gap = mobile ? 4 : 6;
  const placed: LabelRect[] = [];

  ctx.save();
  ctx.font = font;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';

  const inView = items.filter(({ screen }) =>
    screen.x >= 0 && screen.x <= width && screen.y >= 0 && screen.y <= height,
  );
  const hoveredId = dimKey ? POINT_BY_KEY.get(dimKey)?.model.id : undefined;
  const { candidates, limit } = getKillLineLabels(inView, width, zoom, selectedModelId, hoveredId);
  const obstacles = options.obstacles ?? [];
  const coversPoint = (rect: LabelRect) =>
    obstacles.some(obstacle => {
      const nearestX = clamp(obstacle.x, rect.x, rect.x + rect.width);
      const nearestY = clamp(obstacle.y, rect.y, rect.y + rect.height);
      return Math.hypot(obstacle.x - nearestX, obstacle.y - nearestY) < obstacle.r + 1;
    });
  const overlaps = (rect: LabelRect) =>
    coversPoint(rect) ||
    placed.some(
      other =>
        !(
          rect.x + rect.width < other.x ||
          rect.x > other.x + other.width ||
          rect.y + rect.height < other.y ||
          rect.y > other.y + other.height
        ),
    );

  const clampX = (x: number, textWidth: number) =>
    clamp(x, bounds.left, Math.max(bounds.left, bounds.right - textWidth));
  const clampY = (y: number) => clamp(y, bounds.top + boxHeight, bounds.bottom);

  const radii = mobile ? [6, 10, 15, 21, 29, 38] : [9, 13, 19, 27, 37, 49, 63];
  const directions: [number, number][] = [
    [1, -0.35],
    [1, 0.7],
    [-1, -0.35],
    [-1, 0.7],
    [0.8, -1],
    [0.8, 1],
    [-0.8, -1],
    [-0.8, 1],
    [1, -1],
    [-1, -1],
    [1, 1],
    [-1, 1],
    [0, -1],
    [0, 1],
  ];

  for (const item of candidates) {
    if (placed.length >= limit) break;
    const isSelected = item.model.id === selectedModelId;
    const isHovered = dimKey ? dimKey.startsWith(`${item.model.id}:`) : false;
    const text = item.model.name.replace('DeepSeek ', 'DS ');
    const textWidth = ctx.measureText(text).width;
    const color = KILLLINE_FAMILY_COLOR[item.model.family] ?? KILLLINE_FAMILY_COLOR.Other;
    const anchor = item.screen;
    let best: { x: number; y: number; rect: LabelRect } | null = null;

    for (const radius of radii) {
      for (const [dx, dy] of directions) {
        const rawX = dx >= 0 ? anchor.x + dx * radius + gap : anchor.x + dx * radius - textWidth - gap;
        const x = clampX(rawX, textWidth);
        const y = clampY(anchor.y + dy * radius);
        const rect: LabelRect = { x: x - 2, y: y - boxHeight + 2, width: textWidth + 4, height: boxHeight + 1 };
        if (!overlaps(rect)) {
          best = { x, y, rect };
          break;
        }
      }
      if (best) break;
    }

    // 仅在锚点局部周围寻找无碰撞位置；放不下时只强制保留选中/悬停标签，其余跳过以消除压字与乱引线。
    if (!best && (isSelected || isHovered)) {
      const x = clampX(anchor.x + gap, textWidth);
      const y = clampY(anchor.y - gap);
      best = { x, y, rect: { x: x - 2, y: y - boxHeight + 2, width: textWidth + 4, height: boxHeight + 1 } };
    }
    if (!best) continue;
    placed.push(best.rect);

    const centerX = best.x + textWidth / 2;
    const centerY = best.y - boxHeight / 2 + 1;
    const distance = Math.hypot(centerX - anchor.x, centerY - anchor.y);
    const dimmed = Boolean(dimKey && !isHovered && !isSelected);
    ctx.globalAlpha = dimmed ? 0.15 : 1;
    if (!dimmed && (distance > (mobile ? 18 : 24) || isSelected || isHovered)) {
      ctx.beginPath();
      ctx.moveTo(anchor.x, anchor.y);
      ctx.lineTo(centerX < anchor.x ? best.x + textWidth + 1 : best.x - 1, centerY);
      ctx.strokeStyle = hexToRgba(color, isSelected || isHovered ? 0.72 : 0.36);
      ctx.lineWidth = isSelected || isHovered ? 1.2 : 0.75;
      ctx.stroke();
    }
    // 深色底板：文字横跨网格线、轨迹线和点位时不再互相咬字，也不会产生白色光晕。
    ctx.fillStyle = 'rgba(5,8,11,0.82)';
    ctx.fillRect(best.rect.x, best.rect.y, best.rect.width, best.rect.height);
    ctx.font = font;
    ctx.lineWidth = mobile ? 2 : 2.2;
    ctx.strokeStyle = 'rgba(4,8,9,0.88)';
    ctx.strokeText(text, best.x, best.y);
    ctx.fillStyle = isSelected ? '#eaffc4' : hexToRgba(color, item.model.era === 'legacy' ? 0.8 : 1);
    ctx.fillText(text, best.x, best.y);
  }
  ctx.restore();
}

function scatterBounds(state: ArenaState) {
  const mobile = state.width < 560;
  const left = mobile ? 36 : 52;
  const top = state.safe.top + 8;
  const plotWidth = Math.max(1, state.width - left - (mobile ? 14 : 24));
  const plotHeight = Math.max(1, state.safe.bottom - top - 34);
  return { left, top, plotWidth, plotHeight, cx: left + plotWidth / 2, cy: top + plotHeight / 2 };
}

function clamp2DPan(state: ArenaState, x: number, y: number, zoom: number) {
  const { plotWidth, plotHeight } = scatterBounds(state);
  const maxX = plotWidth * (zoom - 1) / 2;
  const maxY = plotHeight * (zoom - 1) / 2;
  return { x: clamp(x, -maxX, maxX), y: clamp(y, -maxY, maxY) };
}

function draw2DScene(ctx: CanvasRenderingContext2D, state: ArenaState, models: KillLineModel[], points: FieldPoint[]): HitPoint[] {
  const { width, height, zoom, panX, panY } = state;
  const mobile = width < 560;
  const { left, top, plotWidth, plotHeight, cx, cy } = scatterBounds(state);
  const hits: HitPoint[] = [];

  const baseX = (cost: number) => left + 6 + ((logCost(cost) - LOG_MIN) / (LOG_MAX - LOG_MIN)) * (plotWidth - 12);
  const baseY = (score: number) => top + (1 - (score - SCORE_MIN) / (SCORE_MAX - SCORE_MIN)) * plotHeight;
  const xFor = (cost: number) => cx + (baseX(cost) - cx) * zoom + panX;
  const yFor = (score: number) => cy + (baseY(score) - cy) * zoom + panY;
  const project2D = (cost: number, score: number): ScreenPoint => ({ x: xFor(cost), y: yFor(score), depth: 0 });

  const costTicks = [0.03, 0.1, 0.3, 1, 3, 10, 30];
  const labelTicks = mobile ? [0.03, 0.3, 3, 30] : costTicks;
  const scoreTicks = [0, 10, 20, 30, 40, 50, 60, 70];

  const rightEdge = left + plotWidth;
  const bottomEdge = top + plotHeight;

  // 2D 缩放与平移内容裁剪在坐标系内部，保证轴刻度与边框始终整洁。
  ctx.save();
  ctx.beginPath();
  ctx.rect(left, top, plotWidth, plotHeight);
  ctx.clip();

  ctx.save();
  ctx.strokeStyle = 'rgba(255,255,255,0.075)';
  ctx.lineWidth = 1;
  ctx.setLineDash([2, 5]);
  for (const cost of costTicks) {
    const sx = xFor(cost);
    if (sx < left - 1 || sx > rightEdge + 1) continue;
    ctx.beginPath();
    ctx.moveTo(sx, top);
    ctx.lineTo(sx, bottomEdge);
    ctx.stroke();
  }
  for (const score of scoreTicks) {
    const sy = yFor(score);
    if (sy < top - 1 || sy > bottomEdge + 1) continue;
    ctx.beginPath();
    ctx.moveTo(left, sy);
    ctx.lineTo(rightEdge, sy);
    ctx.stroke();
  }
  ctx.restore();

  const selectedAnchor = state.selectedKey ? POINT_BY_KEY.get(state.selectedKey) ?? null : null;
  const dynamicAnchor = selectedAnchor && hasCost(selectedAnchor.point.cost) ? selectedAnchor : null;
  const dominance = getKillLineDominance(
    dynamicAnchor
      ? {
          modelId: dynamicAnchor.model.id,
          cost: dynamicAnchor.point.cost,
          score: dynamicAnchor.point.score,
          effortIndex: dynamicAnchor.effortIndex,
        }
      : null,
    points,
    false,
  );

  // 2D 视图只展示清晰锐利的「斩杀线」（受顶部/底部斩杀线开关控制）：
  // 选中模型点时动态以该点为原点画直角 L 形斩杀线；未选点时显示默认参考斩杀线。
  if (state.showSurfaces) {
    const activeCost = dynamicAnchor ? dynamicAnchor.point.cost : KILL_COST;
    const activeScore = dynamicAnchor ? dynamicAnchor.point.score : KILL_SCORE;
    const killX = xFor(activeCost);
    const killY = yFor(activeScore);

    // 仅给真正被斩杀的右下角区域铺极轻的红底，保持二维画面干脆利落
    ctx.fillStyle = dynamicAnchor ? 'rgba(255,86,78,0.11)' : 'rgba(255,90,82,0.065)';
    ctx.fillRect(killX, killY, Math.max(0, rightEdge - killX), Math.max(0, bottomEdge - killY));

    // 淡虚延长参考线（帮助对齐 X/Y 坐标刻度）
    ctx.save();
    ctx.setLineDash([3, 5]);
    ctx.strokeStyle = dynamicAnchor ? 'rgba(255,112,102,0.34)' : 'rgba(255,90,82,0.28)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(left, killY);
    ctx.lineTo(killX, killY);
    ctx.moveTo(killX, top);
    ctx.lineTo(killX, killY);
    ctx.stroke();

    // 主斩杀线：从交点向右（成本 ≥ c0）和向下（指数 ≤ s0）的醒目直角 L 形实线
    ctx.setLineDash([]);
    ctx.strokeStyle = dynamicAnchor ? 'rgba(255,104,94,0.92)' : 'rgba(255,108,98,0.78)';
    ctx.lineWidth = dynamicAnchor ? 2 : 1.6;
    ctx.beginPath();
    ctx.moveTo(rightEdge, killY);
    ctx.lineTo(killX, killY);
    ctx.lineTo(killX, bottomEdge);
    ctx.stroke();
    ctx.restore();

    // 斩杀线交点准星
    ctx.save();
    ctx.beginPath();
    ctx.arc(killX, killY, 5.5, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(255,138,131,0.92)';
    ctx.lineWidth = 1.4;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(killX, killY, 2, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(255,138,131,1)';
    ctx.fill();
    ctx.restore();

    ctx.save();
    ctx.font = `700 ${mobile ? 7 : 8}px ${MONO}`;
    ctx.fillStyle = 'rgba(255,138,131,0.92)';
    ctx.textAlign = 'left';
    if (killY >= top && killY <= bottomEdge) {
      ctx.fillText(
        dynamicAnchor ? `KILL LINE · INDEX ≤ ${activeScore}` : `KILL LINE · INDEX ${KILL_SCORE}`,
        clamp(killX + 8, left + 6, rightEdge - 110),
        clamp(killY - 7, top + 12, bottomEdge - 8),
      );
    }
    ctx.fillStyle = 'rgba(255,170,140,0.82)';
    if (killX >= left && killX <= rightEdge) {
      ctx.fillText(
        dynamicAnchor ? `COST ≥ ${formatKillLineCost(activeCost)}` : `COST ≤ $${KILL_COST}`,
        clamp(killX + 6, left + 4, rightEdge - 92),
        clamp(killY + 13, top + 20, bottomEdge - 18),
      );
    }
    ctx.fillStyle = 'rgba(255,138,131,0.72)';
    if (killX < rightEdge - 60 && killY < bottomEdge - 20) {
      ctx.fillText(
        dynamicAnchor ? `KILLED · ${dominance.killedModelCount}` : 'KILL ZONE',
        clamp(killX + 6, left + 6, rightEdge - 72),
        bottomEdge - 8,
      );
    }
    ctx.restore();
  }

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
    ctx.globalAlpha = hoverKey && !isHovered && !isSelected ? 0.18 : model.era === 'legacy' && !isSelected && !isHovered && models.length > 40 ? 0.45 : 1;
    ctx.beginPath();
    sorted.forEach((point, index) => {
      const screen = project2D(point.cost, point.score);
      if (index === 0) ctx.moveTo(screen.x, screen.y);
      else ctx.lineTo(screen.x, screen.y);
    });
    ctx.strokeStyle = isSelected ? color : hexToRgba(color, 0.34);
    ctx.lineWidth = isSelected ? 2 : 1;
    ctx.stroke();
    ctx.restore();
  }

  // Pareto frontier
  const frontier = getKillLineFrontier(points);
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
    ctx.fillText('VALUE FRONTIER', Math.max(left + 86, Math.min(last.x - 8, rightEdge - 8)), Math.max(top + 12, last.y - 12));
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

  const denseCatalog = models.length > 40;
  for (const point of projected) {
    const screen = point.screen;
    if (screen.x < left - 12 || screen.x > rightEdge + 12 || screen.y < top - 12 || screen.y > bottomEdge + 12) continue;
    const isSelected = point.key === state.selectedKey;
    const legacy = point.model.era === 'legacy';
    const radius = isSelected
      ? 7.2
      : legacy && denseCatalog
        ? 3.1
        : point.point.effort === 'max'
          ? 4.6
          : 3.5;

    drawModelMarker(ctx, point, state, radius, denseCatalog, state.showSurfaces && dominance.killedKeys.has(point.key));
    if (screen.x >= left && screen.x <= rightEdge && screen.y >= top && screen.y <= bottomEdge) {
      hits.push({ ...screen, key: point.key, model: point.model, point: point.point, radius });
    }
  }

  ctx.restore(); // 结束 2D 绘图区裁剪

  // Axes（始终画在裁剪框外沿）
  ctx.save();
  ctx.strokeStyle = 'rgba(255,255,255,0.24)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(left, top);
  ctx.lineTo(left, bottomEdge);
  ctx.lineTo(rightEdge, bottomEdge);
  ctx.stroke();
  ctx.restore();

  ctx.save();
  ctx.font = `${mobile ? 7 : 8}px ${MONO}`;
  ctx.fillStyle = 'rgba(183,193,200,0.72)';
  ctx.textAlign = 'center';
  for (const cost of labelTicks) {
    const sx = xFor(cost);
    if (sx < left + 4 || sx > rightEdge - 4) continue;
    ctx.fillText(cost < 0.1 ? `$${cost.toFixed(2)}` : cost < 1 ? `$${cost.toFixed(1)}` : `$${cost.toFixed(0)}`, sx, bottomEdge + 16);
  }
  ctx.textAlign = 'right';
  for (const score of scoreTicks) {
    const sy = yFor(score);
    if (sy < top + 2 || sy > bottomEdge + 2) continue;
    ctx.fillText(String(score), left - 8, sy + 3);
  }
  ctx.fillStyle = 'rgba(183,193,200,0.52)';
  ctx.textAlign = 'left';
  ctx.fillText('INDEX', left - 1, top - 7);
  ctx.textAlign = 'right';
  ctx.fillText('COST / TASK', rightEdge, bottomEdge + 27);
  ctx.restore();

  drawLabels(
    ctx,
    models.map(model => {
      const point = focusedPoint(model, state)?.point ?? bestPoint(model);
      return { model, screen: project2D(point.cost, point.score) };
    }),
    {
      width,
      height,
      mobile,
      zoom,
      dimKey: hoverKey,
      selectedModelId: selectedModelId ?? null,
      bounds: { left: left + 4, top: top + 16, right: rightEdge - 4, bottom: bottomEdge - 8 },
      obstacles: hits.map(hit => ({ x: hit.x, y: hit.y, r: mobile ? 2.5 : 5.5 })),
    },
  );

  return hits;
}

const KillLineField = forwardRef<KillLineFieldHandle, KillLineFieldProps>(function KillLineField(
  { mode, families = EMPTY_FAMILIES, showSurfaces = true, bodyMode = 'selected', preset = 'free', dockOpen = true, onOrbit },
  ref,
) {
  const english = useLocale() === 'en';
  const hostRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const ctxRef = useRef<CanvasRenderingContext2D | null>(null);
  const frameRef = useRef<number | null>(null);
  const cameraRef = useRef<number | null>(null);
  const stateRef = useRef<ArenaState>({
    mode,
    preset: 'free',
    showSurfaces: true,
    bodyMode,
    families,
    yaw: -0.62,
    // 初始俯视角与 VIEW_ANGLES.free 保持一致，避免落在 PITCH_FLOOR 之外或把点位压扁。
    pitch: 0.38,
    zoom: 1,
    targetZoom: 1,
    panX: 0,
    panY: 0,
    targetPanX: 0,
    targetPanY: 0,
    inertia: false,
    vYaw: 0,
    vPitch: 0,
    lastMoveAt: 0,
    lastFrameAt: 0,
    safe: { left: 0, top: 0, right: 0, bottom: 0 },
    pointers: new Map(),
    pinchDistance: 0,
    pinchZoom: 1,
    reducedMotion: false,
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
  const [canvasUnavailable, setCanvasUnavailable] = useState(false);
  const [interacted, setInteracted] = useState(false);

  const tipRef = useRef<HTMLDivElement>(null);

  /** 提示框跟着点走：旋转时每帧直接改样式，不经过 React。 */
  const positionTip = useCallback(() => {
    const tip = tipRef.current;
    if (!tip) return;
    const state = stateRef.current;
    const key = state.hoverKey ?? state.selectedKey;
    const hit = key ? state.hits.find(item => item.key === key) : null;
    if (!hit) {
      tip.style.visibility = 'hidden';
      return;
    }
    const tipWidth = tip.offsetWidth || 200;
    const tipHeight = tip.offsetHeight || 96;
    let left = hit.x + 16;
    if (left + tipWidth > state.width - 8) left = hit.x - tipWidth - 16;
    tip.style.left = `${clamp(left, 8, Math.max(8, state.width - tipWidth - 8))}px`;
    tip.style.top = `${clamp(hit.y - tipHeight - 12, 8, Math.max(8, state.safe.bottom - tipHeight - 4))}px`;
    tip.style.visibility = 'visible';
  }, []);

  const draw = useCallback(() => {
    const canvas = canvasRef.current;
    const ctx = ctxRef.current;
    const state = stateRef.current;
    if (!canvas || !ctx || !state.width || !state.height) return;

    const { width, height, yaw, pitch, zoom } = state;
    const mobile = width < 560;
    const zoomed = String(zoom > 1.02);
    if (canvas.dataset.zoomed !== zoomed) canvas.dataset.zoomed = zoomed;
    ctx.clearRect(0, 0, width, height);
    ctx.fillStyle = '#070c0d';
    ctx.fillRect(0, 0, width, height);

    const background = ctx.createRadialGradient(width * 0.5, height * 0.42, 0, width * 0.5, height * 0.42, Math.max(width, height) * 0.68);
    background.addColorStop(0, '#0b1112');
    background.addColorStop(0.55, '#070c0d');
    background.addColorStop(1, '#030708');
    ctx.fillStyle = background;
    ctx.fillRect(0, 0, width, height);

    const familyModels = state.families.length
      ? KILLLINE_MODELS.filter(model => state.families.includes(model.family))
      : KILLLINE_MODELS;
    // XZ / YZ 只显示多档位轨迹，XY / 2D 保留单配置模型。
    const plane = killLineViewPlane(state.preset);
    const tracksOnly = state.mode === '3d' && (plane === 'xz' || plane === 'yz');
    const models = tracksOnly ? familyModels.filter(model => model.points.length > 1) : familyModels;
    const points = state.families.length
      ? FIELD_POINTS.filter(point => state.families.includes(point.model.family) && (!tracksOnly || point.model.points.length > 1))
      : tracksOnly
        ? FIELD_POINTS.filter(point => point.model.points.length > 1)
        : FIELD_POINTS;

    if (state.mode === '2d') {
      state.hits = draw2DScene(ctx, state, models, points);
      positionTip();
      return;
    }

    const shape = boxShape(mobile);
    const strength = state.preset === 'free' ? FREE_PERSPECTIVE : PRESET_PERSPECTIVE;
    const safe = state.safe;
    // 按全角度包络适配：尺寸不随旋转“呼吸”，也不会转着转着出框
    const scale = fitScale(safe, ENVELOPE[mobile ? 1 : 0], mobile) * zoom;
    const centerX = (safe.left + safe.right) / 2;
    const centerY = (safe.top + safe.bottom) / 2;
    const cosYaw = Math.cos(yaw);
    const sinYaw = Math.sin(yaw);
    const cosPitch = Math.cos(pitch);
    const sinPitch = Math.sin(pitch);

    const normalize = (cost: number, score: number, effortIndex: number) => ({
      x: ((logCost(cost) - LOG_MIN) / (LOG_MAX - LOG_MIN)) * 2 - 1,
      y: ((score - SCORE_MIN) / (SCORE_MAX - SCORE_MIN)) * 2 - 1,
      z: (effortIndex / (KILLLINE_EFFORTS.length - 1)) * 2 - 1,
    });

    const project = (cost: number, score: number, effortIndex: number): ScreenPoint => {
      const normalized = normalize(cost, score, effortIndex);
      const x = normalized.x * shape.x;
      const y = normalized.y * shape.y;
      const z = normalized.z * shape.z;
      const x1 = x * cosYaw - z * sinYaw;
      const z1 = x * sinYaw + z * cosYaw;
      const y1 = y * cosPitch - z1 * sinPitch;
      const z2 = y * sinPitch + z1 * cosPitch;
      const perspective = 1 / (1 - z2 * strength);
      // 宽屏下把成本轴横向拉开，让全部模型和标注用满画面，而不是挤在中间一列
      return {
        x: centerX + x1 * scale * shape.stretchX * perspective,
        y: centerY - y1 * scale * perspective,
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

    const polygon = (
      points: ScreenPoint[],
      fill: string | CanvasGradient | null,
      stroke: string | null,
      dash?: number[],
      strokeWidth = 1,
    ) => {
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
        ctx.lineWidth = strokeWidth;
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
    polygon([...lanePoints, ...farPoints.slice().reverse()], null, 'rgba(255,255,255,0.13)');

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

    // 3D 包围盒：9 条辅助棱压淡，3 条朝向观察者的主坐标轴提亮加箭头与动态刻度
    const boxX: [number, number] = [COST_MIN, COST_MAX];
    const boxY: [number, number] = [SCORE_MIN, SCORE_MAX];
    const boxZ: [number, number] = [0, KILLLINE_EFFORTS.length - 1];
    const corner = (xi: number, yi: number, zi: number) => project(boxX[xi], boxY[yi], boxZ[zi]);
    const zFrontIndex = cosYaw >= 0 ? 1 : 0;
    const xFrontIndex = sinYaw >= 0 ? 1 : 0;
    const floorCorners: [number, number][] = [
      [0, 0],
      [1, 0],
      [1, 1],
      [0, 1],
    ];
    // Y 轴始终放在屏幕最左侧的竖棱，避免被点云遮挡
    const [yCornerX, yCornerZ] = floorCorners.reduce((best, item) =>
      corner(item[0], 0, item[1]).x < corner(best[0], 0, best[1]).x ? item : best,
    );

    // 六个面归成三类正交平面；前/后同属 XY，顶/底同属 XZ，左/右同属 YZ。
    const isFrontPreset = plane === 'xy' && state.preset !== 'free';
    const isTopPreset = plane === 'xz' && state.preset !== 'free';
    const isBottomPreset = state.preset === 'bottom';
    const xAxisZ = isFrontPreset ? 0 : isTopPreset ? 0 : zFrontIndex;
    const xAxisY = isTopPreset ? 1 : 0;
    const zAxisX = isTopPreset ? 0 : xFrontIndex;
    const zAxisY = isTopPreset ? 1 : 0;

    // 12 条辅助包围盒棱线（弱化，仅作空间参照）
    for (const yi of [0, 1]) {
      for (const zi of [0, 1]) {
        if (yi === xAxisY && zi === xAxisZ) continue;
        line(corner(0, yi, zi), corner(1, yi, zi), hexToRgba(AXIS_COLOR.x, 0.2), 0.85);
      }
    }
    for (const xi of [0, 1]) {
      for (const zi of [0, 1]) {
        if (!isTopPreset && xi === yCornerX && zi === yCornerZ) continue;
        line(corner(xi, 0, zi), corner(xi, 1, zi), hexToRgba(AXIS_COLOR.y, 0.2), 0.85);
      }
    }
    for (const xi of [0, 1]) {
      for (const yi of [0, 1]) {
        if (!isFrontPreset && xi === zAxisX && yi === zAxisY) continue;
        line(corner(xi, yi, 0), corner(xi, yi, 1), hexToRgba(AXIS_COLOR.z, 0.2), 0.85);
      }
    }

    const floorCenter = project(1, floorY, 2);
    const outwardFromFloor = (mid: ScreenPoint) => {
      let dx = mid.x - floorCenter.x;
      let dy = mid.y - floorCenter.y;
      const len = Math.hypot(dx, dy);
      if (len < 1) {
        dx = 0;
        dy = 1;
      } else {
        dx /= len;
        dy /= len;
      }
      const by = dy + 0.65;
      const norm = Math.hypot(dx, by) || 1;
      return { x: dx / norm, y: by / norm };
    };
    const extendTip = (start: ScreenPoint, end: ScreenPoint, extraPx: number): ScreenPoint => {
      const dx = end.x - start.x;
      const dy = end.y - start.y;
      const len = Math.hypot(dx, dy) || 1;
      return { x: end.x + (dx / len) * extraPx, y: end.y + (dy / len) * extraPx, depth: end.depth };
    };

    const tickFont = `${mobile ? 8 : 9}px ${MONO}`;
    const minAxisLen = mobile ? 36 : 48;
    const axisBadges: { text: string; x: number; y: number; color: string }[] = [];

    // ── X 主轴（COST / TASK，对数）──
    const xStart = corner(0, xAxisY, xAxisZ);
    const xEnd = corner(1, xAxisY, xAxisZ);
    if (Math.hypot(xEnd.x - xStart.x, xEnd.y - xStart.y) > minAxisLen) {
      const xTip = extendTip(xStart, xEnd, mobile ? 10 : 14);
      line(xStart, xTip, AXIS_COLOR.x, 1.8);
      arrowHead(ctx, xEnd, xTip, AXIS_COLOR.x, mobile ? 6 : 7.5);
      // XZ 俯视时 X 轴位于顶边，刻度和轴标朝上外侧放；其余视角朝下/外侧放
      const xDir = isTopPreset
        ? { x: 0, y: isBottomPreset ? 1 : -1 }
        : isFrontPreset
          ? { x: 0, y: 1 }
          : outwardFromFloor(project(1, boxY[xAxisY], boxZ[xAxisZ]));
      ctx.save();
      ctx.font = tickFont;
      ctx.fillStyle = 'rgba(205,225,245,0.88)';
      ctx.textAlign = xDir.x > 0.45 ? 'left' : xDir.x < -0.45 ? 'right' : 'center';
      ctx.textBaseline = 'middle';
      for (const cost of labelTicks) {
        const pt = project(cost, boxY[xAxisY], boxZ[xAxisZ]);
        line(pt, { x: pt.x + xDir.x * 5, y: pt.y + xDir.y * 5, depth: pt.depth }, hexToRgba(AXIS_COLOR.x, 0.78), 1.1);
        const tx = clamp(pt.x + xDir.x * 14, safe.left + 18, safe.right - 18);
        const ty = clamp(pt.y + xDir.y * 14, safe.top + 6, safe.bottom - 8);
        ctx.fillText(cost < 0.1 ? `$${cost.toFixed(2)}` : cost < 1 ? `$${cost.toFixed(1)}` : `$${cost.toFixed(0)}`, tx, ty);
      }
      ctx.restore();
      const xBadgeAnchor = isTopPreset ? xTip : project(3, boxY[xAxisY], boxZ[xAxisZ]);
      axisBadges.push({
        text: 'X · COST / TASK',
        x: isTopPreset ? xBadgeAnchor.x - 42 : xBadgeAnchor.x + xDir.x * (mobile ? 30 : 36),
        y: isTopPreset ? xBadgeAnchor.y - 14 : xBadgeAnchor.y + xDir.y * (mobile ? 30 : 36),
        color: AXIS_COLOR.x,
      });
    }

    // ── Z 主轴（EFFORT 推理档位）──
    if (!isFrontPreset) {
      const zStart = corner(zAxisX, zAxisY, 0);
      const zEnd = corner(zAxisX, zAxisY, 1);
      if (Math.hypot(zEnd.x - zStart.x, zEnd.y - zStart.y) > minAxisLen) {
        const zTip = extendTip(zStart, zEnd, mobile ? 10 : 14);
        line(zStart, zTip, AXIS_COLOR.z, 1.8);
        arrowHead(ctx, zEnd, zTip, AXIS_COLOR.z, mobile ? 6 : 7.5);
        const zDir = isTopPreset ? { x: -1, y: 0 } : outwardFromFloor(project(boxX[zAxisX], boxY[zAxisY], 2));
        ctx.save();
        ctx.font = tickFont;
        ctx.fillStyle = 'rgba(255,214,186,0.88)';
        ctx.textAlign = zDir.x > 0.35 ? 'left' : zDir.x < -0.35 ? 'right' : 'center';
        ctx.textBaseline = 'middle';
        for (let index = 0; index < KILLLINE_EFFORTS.length; index += 1) {
          if (mobile && index % 2 === 1) continue;
          const pt = project(boxX[zAxisX], boxY[zAxisY], index);
          line(pt, { x: pt.x + zDir.x * 5, y: pt.y + zDir.y * 5, depth: pt.depth }, hexToRgba(AXIS_COLOR.z, 0.78), 1.1);
          const tx = clamp(pt.x + zDir.x * 13, safe.left + 20, safe.right - 20);
          const ty = clamp(pt.y + zDir.y * 13, safe.top + 8, safe.bottom - 8);
          ctx.fillText(effortLabel(KILLLINE_EFFORTS[index]), tx, ty);
        }
        ctx.restore();
        const zMid = project(boxX[zAxisX], boxY[zAxisY], 2);
        axisBadges.push({
          text: 'Z · EFFORT',
          x: isTopPreset ? zMid.x - (mobile ? 46 : 72) : zMid.x + zDir.x * (mobile ? 38 : 48),
          y: isTopPreset ? zMid.y : zMid.y + zDir.y * (mobile ? 30 : 38),
          color: AXIS_COLOR.z,
        });
      }
    }

    // ── Y 主轴（INDEX 综合指数）──
    if (!isTopPreset) {
      const yStart = corner(yCornerX, 0, yCornerZ);
      const yEnd = corner(yCornerX, 1, yCornerZ);
      if (Math.hypot(yEnd.x - yStart.x, yEnd.y - yStart.y) > minAxisLen) {
        const yTip = extendTip(yStart, yEnd, mobile ? 10 : 14);
        line(yStart, yTip, AXIS_COLOR.y, 1.8);
        arrowHead(ctx, yEnd, yTip, AXIS_COLOR.y, mobile ? 6 : 7.5);
        ctx.save();
        ctx.font = tickFont;
        ctx.textAlign = 'right';
        ctx.textBaseline = 'middle';
        for (const score of [10, 20, 30, 40, 50, 60]) {
          const pt = project(boxX[yCornerX], score, boxZ[yCornerZ]);
          line(pt, { x: pt.x - 5, y: pt.y, depth: pt.depth }, hexToRgba(AXIS_COLOR.y, 0.78), 1.1);
          ctx.fillStyle = score === KILL_SCORE ? 'rgba(255,138,131,0.96)' : 'rgba(218,245,176,0.88)';
          ctx.fillText(String(score), Math.max(safe.left + 16, pt.x - 8), pt.y);
        }
        ctx.restore();
        axisBadges.push({ text: 'Y · INDEX', x: yTip.x, y: yTip.y - 12, color: AXIS_COLOR.y });
      }
    }

    // 斩杀面：INDEX = 50 的水平切面 + COST = 4 的垂直切面，两面交线即斩杀线
    const zFar = KILLLINE_EFFORTS.length - 1;
    const surfaceTag = (text: string, at: ScreenPoint, color: string, dx = 7, dy = -8) => {
      ctx.save();
      ctx.font = `700 ${mobile ? 7 : 8}px ${MONO}`;
      ctx.fillStyle = color;
      ctx.textAlign = 'left';
      ctx.fillText(text, clamp(at.x + dx, 8, Math.max(8, width - 96)), clamp(at.y + dy, 12, height - 8));
      ctx.restore();
    };

    const selectedAnchor = state.selectedKey ? POINT_BY_KEY.get(state.selectedKey) ?? null : null;
    const dynamicAnchor = selectedAnchor && hasCost(selectedAnchor.point.cost) ? selectedAnchor : null;
    const dominance = getKillLineDominance(
      dynamicAnchor
        ? {
            modelId: dynamicAnchor.model.id,
            cost: dynamicAnchor.point.cost,
            score: dynamicAnchor.point.score,
            effortIndex: dynamicAnchor.effortIndex,
          }
        : null,
      points,
      true,
    );

    const activeScore = dynamicAnchor ? dynamicAnchor.point.score : KILL_SCORE;
    const activeCost = dynamicAnchor ? dynamicAnchor.point.cost : KILL_COST;
    const activeZ = dynamicAnchor ? dynamicAnchor.effortIndex : null;

    const surfaceVisible = state.preset !== 'top';
    if (state.showSurfaces) {
      const surface = [
        project(COST_MIN, activeScore, 0),
        project(COST_MAX, activeScore, 0),
        project(COST_MAX, activeScore, zFar),
        project(COST_MIN, activeScore, zFar),
      ];
      if (surfaceVisible) {
        polygon(surface, dynamicAnchor ? 'rgba(255,90,82,0.065)' : 'rgba(255,90,82,0.05)', null);
        for (const cost of [0.1, 0.3, 1, 3, 10]) {
          line(project(cost, activeScore, 0), project(cost, activeScore, zFar), 'rgba(255,90,82,0.13)');
        }
        for (let index = 1; index < KILLLINE_EFFORTS.length; index += 1) {
          line(project(COST_MIN, activeScore, index), project(COST_MAX, activeScore, index), 'rgba(255,90,82,0.1)');
        }
        polygon(surface, null, dynamicAnchor ? 'rgba(255,104,96,0.68)' : 'rgba(255,90,82,0.5)', [5, 5]);
      }

      const wall = [
        project(activeCost, SCORE_MIN, 0),
        project(activeCost, SCORE_MAX, 0),
        project(activeCost, SCORE_MAX, zFar),
        project(activeCost, SCORE_MIN, zFar),
      ];
      polygon(wall, dynamicAnchor ? 'rgba(255,146,116,0.05)' : 'rgba(255,146,116,0.035)', null);
      for (const score of [10, 20, 30, 40, 50, 60]) {
        line(project(activeCost, score, 0), project(activeCost, score, zFar), 'rgba(255,146,116,0.12)');
      }
      for (let index = 1; index < KILLLINE_EFFORTS.length; index += 1) {
        line(project(activeCost, SCORE_MIN, index), project(activeCost, SCORE_MAX, index), 'rgba(255,146,116,0.08)');
      }
      polygon(wall, null, dynamicAnchor ? 'rgba(255,160,126,0.6)' : 'rgba(255,146,116,0.4)', [3, 6]);

      // 选中模型点后，沿第三个坐标（推理档位 Z）生成第三张正交斩杀切面。
      if (activeZ !== null) {
        const effortPlane = [
          project(COST_MIN, SCORE_MIN, activeZ),
          project(COST_MAX, SCORE_MIN, activeZ),
          project(COST_MAX, SCORE_MAX, activeZ),
          project(COST_MIN, SCORE_MAX, activeZ),
        ];
        polygon(effortPlane, 'rgba(255,178,120,0.045)', 'rgba(255,178,120,0.46)', [3, 5]);
        if (!isTopPreset) {
          surfaceTag(
            `EFFORT ≥ ${effortLabel(dynamicAnchor!.point.effort)}`,
            effortPlane[3],
            'rgba(255,186,130,0.88)',
            8,
            12,
          );
        }
      }

      {
        const start = project(activeCost, activeScore, 0);
        const end = project(activeCost, activeScore, zFar);
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(start.x, start.y);
        ctx.lineTo(end.x, end.y);
        ctx.strokeStyle = 'rgba(255,120,110,0.95)';
        ctx.lineWidth = 2.2;
        ctx.stroke();
        if (activeZ !== null) {
          const anchorScreen = project(activeCost, activeScore, activeZ);
          line(project(activeCost, SCORE_MIN, activeZ), anchorScreen, 'rgba(255,156,120,0.72)', 1.4);
          line(anchorScreen, project(COST_MAX, activeScore, activeZ), 'rgba(255,120,110,0.72)', 1.4);
        }
        for (const [point, filled] of [[start, true], [end, false]] as [ScreenPoint, boolean][]) {
          ctx.beginPath();
          ctx.arc(point.x, point.y, 2.6, 0, Math.PI * 2);
          ctx.fillStyle = filled ? 'rgba(255,120,110,0.95)' : '#0b1112';
          if (!filled) {
            ctx.fill();
            ctx.strokeStyle = 'rgba(255,120,110,0.95)';
            ctx.lineWidth = 1.4;
            ctx.stroke();
          } else {
            ctx.fill();
          }
        }
        ctx.restore();
      }

      if (!isTopPreset) {
        surfaceTag(
          dynamicAnchor ? `INDEX ≤ ${activeScore}` : `KILL SURFACE · INDEX ${KILL_SCORE}`,
          surface[0],
          'rgba(255,138,131,0.9)',
          7,
          -9,
        );
      }
      if (!isTopPreset) {
        const wallMid = project(activeCost, (SCORE_MIN + SCORE_MAX) / 2, 0);
        ctx.save();
        ctx.translate(clamp(wallMid.x - 8, 10, width - 10), clamp(wallMid.y, 60, height - 60));
        ctx.rotate(-Math.PI / 2);
        ctx.font = `700 ${mobile ? 7 : 8}px ${MONO}`;
        ctx.fillStyle = 'rgba(255,170,140,0.82)';
        ctx.textAlign = 'center';
        ctx.fillText(dynamicAnchor ? `COST ≥ ${formatKillLineCost(activeCost)}` : `KILL WALL · $${KILL_COST}`, 0, 0);
        ctx.restore();
      }
      const crossing = project(activeCost, activeScore, activeZ ?? zFar);
      ctx.save();
      ctx.beginPath();
      ctx.arc(crossing.x, crossing.y, state.preset === 'front' ? 4.5 : 3.2, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(255,150,140,0.95)';
      ctx.lineWidth = 1.5;
      ctx.stroke();
      ctx.restore();
      surfaceTag(
        dynamicAnchor ? `KILLED · ${dominance.killedModelCount}` : 'KILL LINE',
        crossing,
        'rgba(255,150,140,0.95)',
        8,
        12,
      );

      // 成本超限区域的地面投影，俯视时仅画轮廓。
      polygon(
        [
          project(activeCost, SCORE_MIN, activeZ ?? 0),
          project(COST_MAX, SCORE_MIN, activeZ ?? 0),
          project(COST_MAX, SCORE_MIN, zFar),
          project(activeCost, SCORE_MIN, zFar),
        ],
        state.preset === 'top' ? null : 'rgba(255,90,82,0.04)',
        state.preset === 'top' ? 'rgba(255,90,82,0.22)' : null,
      );
    }

    const selectedModelId = selectedAnchor?.model.id ?? null;
    const selectedBodyModel = selectedModelId
      ? KILLLINE_MODELS.find(model => model.id === selectedModelId) ?? null
      : null;

    // 动态三维斩杀体：以选中点的三坐标 (cost, score, effort) 为顶点，
    // 向更贵 (X→COST_MAX)、更低分 (Y→SCORE_MIN)、更高/同等档位 (Z→zFar) 围出被斩杀的支配长方体。
    if (state.bodyMode !== 'off' && dynamicAnchor) {
      const c0 = dynamicAnchor.point.cost;
      const s0 = dynamicAnchor.point.score;
      const z0 = dynamicAnchor.effortIndex;
      const p000 = project(c0, SCORE_MIN, z0);
      const p100 = project(COST_MAX, SCORE_MIN, z0);
      const p110 = project(COST_MAX, s0, z0);
      const p010 = project(c0, s0, z0);

      if (z0 < zFar) {
        const p001 = project(c0, SCORE_MIN, zFar);
        const p101 = project(COST_MAX, SCORE_MIN, zFar);
        const p111 = project(COST_MAX, s0, zFar);
        const p011 = project(c0, s0, zFar);
        const faces: { pts: ScreenPoint[]; fill: string; stroke: string | null }[] = [
          // 顶面 Y = s0（指数斩杀边界）
          { pts: [p010, p110, p111, p011], fill: 'rgba(255,92,84,0.16)', stroke: 'rgba(255,122,112,0.72)' },
          // 左面 X = c0（成本斩杀边界）
          { pts: [p000, p010, p011, p001], fill: 'rgba(255,134,102,0.14)', stroke: 'rgba(255,156,124,0.68)' },
          // 前面 Z = z0（档位斩杀边界）
          { pts: [p000, p100, p110, p010], fill: 'rgba(255,172,116,0.13)', stroke: 'rgba(255,186,132,0.64)' },
          // 底面、右面、后面（箱体收口）
          { pts: [p000, p100, p101, p001], fill: 'rgba(255,82,76,0.06)', stroke: 'rgba(255,104,96,0.22)' },
          { pts: [p100, p110, p111, p101], fill: 'rgba(255,82,76,0.05)', stroke: 'rgba(255,104,96,0.2)' },
          { pts: [p001, p101, p111, p011], fill: 'rgba(255,82,76,0.07)', stroke: 'rgba(255,104,96,0.26)' },
        ];
        faces.sort(
          (a, b) =>
            a.pts.reduce((sum, p) => sum + p.depth, 0) / 4 -
            b.pts.reduce((sum, p) => sum + p.depth, 0) / 4,
        );
        for (const face of faces) {
          polygon(face.pts, face.fill, face.stroke, undefined, 1.15);
        }
      } else {
        // 位于 MAX 档位时，在 Z = MAX 切面上高亮画出被斩杀的支配矩形
        polygon([p000, p100, p110, p010], 'rgba(255,92,84,0.18)', 'rgba(255,126,114,0.78)', undefined, 1.4);
      }
    }

    const bodyVisible = state.bodyMode === 'all' && Boolean(selectedBodyModel && selectedBodyModel.points.length > 1);
    const allBodyModels = state.bodyMode === 'all'
      ? KILLLINE_MODELS.filter(
          model =>
            model.points.length > 1 &&
            (!state.families.length || state.families.includes(model.family)),
        )
      : [];

    /**
     * 单模型斩杀体：把「同档位下更贵、分更低」的支配区域沿 effort 扫成两张面。
     * 成本面从轨迹向下延伸，指数面从轨迹向右延伸；两张面共用轨迹脊线。
     * 全部体模式只画轮廓，不填充，避免 6 个体叠在一起盖住点位。
     */
    const drawKillBody = (model: KillLineModel, emphasized: boolean) => {
      const sorted = model.points
        .slice()
        .sort((a, b) => KILLLINE_EFFORTS.indexOf(a.effort) - KILLLINE_EFFORTS.indexOf(b.effort));
      const ridge = sorted.map(point => project(point.cost, point.score, KILLLINE_EFFORTS.indexOf(point.effort)));
      const costEdge = sorted.map(point => project(point.cost, SCORE_MIN, KILLLINE_EFFORTS.indexOf(point.effort)));
      const scoreEdge = sorted.map(point => project(COST_MAX, point.score, KILLLINE_EFFORTS.indexOf(point.effort)));
      const color = KILLLINE_FAMILY_COLOR[model.family] ?? KILLLINE_FAMILY_COLOR.Other;
      const midpoint = (items: ScreenPoint[]) => ({
        x: items.reduce((sum, item) => sum + item.x, 0) / Math.max(1, items.length),
        y: items.reduce((sum, item) => sum + item.y, 0) / Math.max(1, items.length),
        depth: 0,
      });
      // 选中体用轴色区分两张面：成本面取 X 蓝，指数面取 Y 绿，和全局红色斩杀面分开。
      const wallFill = emphasized
        ? (() => {
            const ridgeMid = midpoint(ridge);
            const edgeMid = midpoint(costEdge);
            const gradient = ctx.createLinearGradient(ridgeMid.x, ridgeMid.y, edgeMid.x, edgeMid.y);
            gradient.addColorStop(0, hexToRgba(AXIS_COLOR.x, 0.16));
            gradient.addColorStop(1, hexToRgba(AXIS_COLOR.x, 0.012));
            return gradient;
          })()
        : null;
      const scoreFill = emphasized
        ? (() => {
            const ridgeMid = midpoint(ridge);
            const edgeMid = midpoint(scoreEdge);
            const gradient = ctx.createLinearGradient(ridgeMid.x, ridgeMid.y, edgeMid.x, edgeMid.y);
            gradient.addColorStop(0, hexToRgba(AXIS_COLOR.y, 0.13));
            gradient.addColorStop(1, hexToRgba(AXIS_COLOR.y, 0.01));
            return gradient;
          })()
        : null;

      // 指数面：从轨迹向右铺到成本上限，表示「分数不高于该模型」的区域。
      polygon(
        [...ridge, ...scoreEdge.slice().reverse()],
        scoreFill,
        emphasized ? hexToRgba(AXIS_COLOR.y, 0.5) : hexToRgba(AXIS_COLOR.y, 0.42),
        emphasized ? undefined : [3, 4],
        emphasized ? 1.1 : 1.25,
      );
      // 成本面：从轨迹向下铺到指数下限，表示「成本不低于该模型」的区域。
      polygon(
        [...ridge, ...costEdge.slice().reverse()],
        wallFill,
        emphasized ? hexToRgba(AXIS_COLOR.x, 0.58) : hexToRgba(AXIS_COLOR.x, 0.46),
        emphasized ? undefined : [3, 4],
        emphasized ? 1.1 : 1.25,
      );

      if (!emphasized) return;

      // 轨迹脊线：两张面的交线，也是模型自己的档位轨迹。先铺一层深色底再上色，
      // 避免和全局红色斩杀面、网格线混在一起看不见。
      ctx.save();
      ctx.beginPath();
      ridge.forEach((point, index) => {
        if (index === 0) ctx.moveTo(point.x, point.y);
        else ctx.lineTo(point.x, point.y);
      });
      ctx.strokeStyle = 'rgba(3,8,9,0.92)';
      ctx.lineWidth = mobile ? 4 : 5;
      ctx.stroke();
      ctx.strokeStyle = color;
      ctx.lineWidth = mobile ? 2.2 : 2.8;
      ctx.stroke();
      // 浅色芯线：家族色在红色斩杀面和深底上容易糊，叠一条近白细线保证脊线始终可辨。
      ctx.strokeStyle = 'rgba(244,255,224,0.88)';
      ctx.lineWidth = mobile ? 0.9 : 1.15;
      ctx.stroke();
      for (const point of ridge) {
        ctx.beginPath();
        ctx.arc(point.x, point.y, mobile ? 2.6 : 3, 0, Math.PI * 2);
        ctx.fillStyle = color;
        ctx.fill();
        ctx.beginPath();
        ctx.arc(point.x, point.y, mobile ? 1 : 1.2, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(244,255,224,0.95)';
        ctx.fill();
      }
      ctx.restore();
    };

    for (const model of allBodyModels) {
      if (model.id === selectedBodyModel?.id) continue;
      drawKillBody(model, false);
    }
    if (bodyVisible && selectedBodyModel) drawKillBody(selectedBodyModel, true);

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
        const screen = project(point.cost, point.score, KILLLINE_EFFORTS.indexOf(point.effort));
        if (index === 0) ctx.moveTo(screen.x, screen.y);
        else ctx.lineTo(screen.x, screen.y);
      });
      ctx.strokeStyle = isSelected ? color : hexToRgba(color, hoverKey && !isHovered ? 0.3 : 0.62);
      ctx.lineWidth = isSelected ? 2 : 1.25;
      ctx.stroke();
      ctx.restore();
    }

    // Pareto frontier
    const frontier = getKillLineFrontier(points);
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

    const denseCatalog = models.length > 40;
    for (const point of projected) {
      const isSelected = point.key === state.selectedKey;
      const isHovered = point.key === hoverKey;
      const dimmed = hoverKey && !isHovered;
      const legacy = point.model.era === 'legacy';
      const radius = isSelected
        ? 8.4
        : legacy && denseCatalog
          ? mobile ? 3.0 : 3.3
          : mobile
            ? (point.point.effort === 'max' ? 4.8 : 3.6)
            : point.point.effort === 'max'
              ? 5.6
              : 4.2;
      const screen = point.screen;

      // 仅在选中/悬停或少量模型筛选时画垂线，避免海量模型时满屏虚线干扰阅读。
      if (isSelected || isHovered || (!denseCatalog && !legacy)) {
        const floor = project(point.point.cost, SCORE_MIN, point.effortIndex);
        ctx.save();
        ctx.globalAlpha = dimmed ? 0.16 : 1;
        ctx.setLineDash([2, 4]);
        ctx.strokeStyle = hexToRgba(point.color, isSelected || isHovered ? 0.34 : 0.14);
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(screen.x, screen.y);
        ctx.lineTo(floor.x, floor.y);
        ctx.stroke();
        ctx.restore();
      }

      drawModelMarker(ctx, point, state, radius, denseCatalog, state.showSurfaces && dominance.killedKeys.has(point.key));
      // 缩放后仅允许键盘与指针选中画布内、控制栏上方的点。
      if (screen.x < safe.left || screen.x > safe.right || screen.y < 0 || screen.y > safe.bottom) continue;
      hits.push({
        ...screen,
        key: point.key,
        model: point.model,
        point: point.point,
        radius,
      });
    }

    // 点选和悬停优先定位到实际档位，再为其余模型选择标签位置。
    drawLabels(
      ctx,
      models.map((model, modelIndex) => {
        const active = focusedPoint(model, state);
        if (active) return { model, screen: project(active.point.cost, active.point.score, active.effortIndex) };
        const sorted = model.points
          .slice()
          .sort((a, b) => KILLLINE_EFFORTS.indexOf(a.effort) - KILLLINE_EFFORTS.indexOf(b.effort));
        if (state.preset === 'free') {
          let chosen = sorted[0];
          let chosenScreen = project(chosen.cost, chosen.score, KILLLINE_EFFORTS.indexOf(chosen.effort));
          for (const point of sorted.slice(1)) {
            const screen = project(point.cost, point.score, KILLLINE_EFFORTS.indexOf(point.effort));
            const closer = screen.depth > chosenScreen.depth + 0.008;
            const sameDepth = Math.abs(screen.depth - chosenScreen.depth) <= 0.008 && point.score > chosen.score;
            if (closer || sameDepth) {
              chosen = point;
              chosenScreen = screen;
            }
          }
          return { model, screen: chosenScreen };
        }
        // XZ/YZ 是轨迹面，如果都取中点，名字会落在同一行或同一列。
        // 按模型序号错开档位锚点，让名字沿各自轨迹分散，侧视时也能一眼对上线条。
        const spreadTracks = plane === 'xz' || plane === 'yz';
        const anchorIndex = spreadTracks
          ? modelIndex % sorted.length
          : Math.floor((sorted.length - 1) / 2);
        const anchor = sorted[anchorIndex];
        return {
          model,
          screen: project(anchor.cost, anchor.score, KILLLINE_EFFORTS.indexOf(anchor.effort)),
        };
      }),
      {
        width,
        height,
        mobile,
        zoom,
        dimKey: hoverKey,
        selectedModelId: selectedModelId ?? null,
        bounds: {
          left: safe.left + 8,
          // 水平切面的 X 刻度在顶边，竖直切面的 X/Z 刻度在底边：留出轴标带，
          // 避免模型名与底面的刻度重叠。
          top: safe.top + (isTopPreset ? 42 : 4),
          right: safe.right - 8,
          bottom: safe.bottom - (state.preset === 'bottom' || !isTopPreset ? 120 : 82),
        },
        obstacles: [
          ...hits.map(hit => ({ x: hit.x, y: hit.y, r: mobile ? 2.5 : 7.5 })),
          ...axisBadges.map(badge => ({ x: badge.x, y: badge.y, r: 28 })),
        ],
      },
    );

    for (const badge of axisBadges) {
      drawAxisBadge(ctx, badge.text, badge.x, badge.y, badge.color, safe, mobile);
    }
    drawAxisGizmo(ctx, yaw, pitch, safe, mobile);
    state.hits = hits;
    positionTip();
  }, [positionTip]);

  /** 统一动画步进：惯性滑行 + 缩放缓动，全部静止后自动停帧。 */
  const stepAnimation = useCallback((now: number) => {
    const state = stateRef.current;
    const dt = state.lastFrameAt ? Math.min(48, now - state.lastFrameAt) : 16;
    state.lastFrameAt = now;
    let active = false;

    if (!state.dragging && state.inertia) {
      state.yaw += state.vYaw * dt;
      const nextPitch = state.pitch + state.vPitch * dt;
      state.pitch = clamp(nextPitch, PITCH_FLOOR, PITCH_LIMIT);
      if (state.pitch !== nextPitch) state.vPitch = 0;
      const decay = Math.exp(-dt / INERTIA_TAU);
      state.vYaw *= decay;
      state.vPitch *= decay;
      if (Math.abs(state.vYaw) < 0.00002 && Math.abs(state.vPitch) < 0.00002) {
        state.inertia = false;
      } else {
        active = true;
      }
    }

    const dZoom = state.targetZoom - state.zoom;
    if (Math.abs(dZoom) > 0.0008) {
      state.zoom += dZoom * (1 - Math.exp(-dt / ZOOM_TAU));
      active = true;
    } else {
      state.zoom = state.targetZoom;
    }

    const dPanX = state.targetPanX - state.panX;
    const dPanY = state.targetPanY - state.panY;
    if (Math.abs(dPanX) > 0.25 || Math.abs(dPanY) > 0.25) {
      const k = 1 - Math.exp(-dt / ZOOM_TAU);
      state.panX += dPanX * k;
      state.panY += dPanY * k;
      active = true;
    } else {
      state.panX = state.targetPanX;
      state.panY = state.targetPanY;
    }


    draw();
    if (!active) state.lastFrameAt = 0;
    return active;
  }, [draw]);

  const scheduleDraw = useCallback(() => {
    const state = stateRef.current;
    if (state.reducedMotion) {
      state.inertia = false;
      state.zoom = state.targetZoom;
      state.panX = state.targetPanX;
      state.panY = state.targetPanY;
    }
    if (frameRef.current !== null) return;
    const loop = (now: number) => {
      frameRef.current = null;
      if (stepAnimation(now)) frameRef.current = requestAnimationFrame(loop);
    };
    frameRef.current = requestAnimationFrame(loop);
  }, [stepAnimation]);

  /** 切面切换：把 yaw/pitch/zoom 缓动到目标角度，yaw 走最短弧。 */
  const animateCamera = useCallback((preset: KillLineView) => {
    const state = stateRef.current;
    state.preset = preset;
    state.inertia = false;
    state.vYaw = 0;
    state.vPitch = 0;
    const mobile = state.width < 560;
    const target = VIEW_ANGLES[preset];
    // 切面视图按该角度实际投影比例放大到刚好塞满安全区，但不超出
    const targetZoom = preset === 'free'
      ? 1
      : clamp(
          fitScale(state.safe, boxExtent(mobile, target.yaw, target.pitch, PRESET_PERSPECTIVE), mobile) /
            Math.max(1, fitScale(state.safe, ENVELOPE[mobile ? 1 : 0], mobile)),
          0.9,
          1.35,
        );
    state.targetZoom = targetZoom;

    if (cameraRef.current !== null) {
      cancelAnimationFrame(cameraRef.current);
      cameraRef.current = null;
    }
    if (state.reducedMotion) {
      state.yaw = target.yaw;
      state.pitch = target.pitch;
      state.zoom = targetZoom;
      draw();
      return;
    }
    const delta = angleDelta(target.yaw, state.yaw);
    const startYaw = state.yaw;
    const startPitch = state.pitch;
    const startZoom = state.zoom;
    const started = performance.now();
    const step = (now: number) => {
      const progress = Math.min(1, (now - started) / 420);
      const eased = 1 - Math.pow(1 - progress, 3);
      state.yaw = startYaw + delta * eased;
      state.pitch = startPitch + (target.pitch - startPitch) * eased;
      state.zoom = startZoom + (state.targetZoom - startZoom) * eased;
      draw();
      cameraRef.current = progress < 1 ? requestAnimationFrame(step) : null;
    };
    cameraRef.current = requestAnimationFrame(step);
  }, [draw]);

  useImperativeHandle(ref, () => ({ setView: animateCamera }), [animateCamera]);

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
    state.safe = measureSafeRect(host, state.width, state.height);
    if (state.mode === '2d') {
      const pan = clamp2DPan(state, state.targetPanX, state.targetPanY, state.targetZoom);
      state.panX = state.targetPanX = pan.x;
      state.panY = state.targetPanY = pan.y;
    }
    canvas.width = Math.round(state.width * dpr);
    canvas.height = Math.round(state.height * dpr);
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      setCanvasUnavailable(true);
      return;
    }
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
    // 底部控制条展开/收起时安全区随之变化，同步重算适配尺寸
    const dock = host.closest('[data-killline-hero]')?.querySelector<HTMLElement>('[data-killline-dock]');
    if (dock) observer.observe(dock);
    return () => observer.disconnect();
  }, [dockOpen, resize]);

  useEffect(() => {
    return () => {
      if (frameRef.current !== null) {
        cancelAnimationFrame(frameRef.current);
        frameRef.current = null;
      }
      if (cameraRef.current !== null) {
        cancelAnimationFrame(cameraRef.current);
        cameraRef.current = null;
      }
    };
  }, []);

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => {
      const state = stateRef.current;
      state.reducedMotion = query.matches;
      if (!query.matches) return;
      if (cameraRef.current !== null) animateCamera(state.preset);
      scheduleDraw();
    };
    sync();
    query.addEventListener('change', sync);
    return () => query.removeEventListener('change', sync);
  }, [animateCamera, scheduleDraw]);

  useEffect(() => {
    const state = stateRef.current;
    if (state.mode === mode) return;
    state.mode = mode;
    if (mode === '2d') {
      if (cameraRef.current !== null) cancelAnimationFrame(cameraRef.current);
      cameraRef.current = null;
      state.inertia = false;
      state.zoom = state.targetZoom = 1;
    }
    state.panX = 0;
    state.panY = 0;
    state.targetPanX = 0;
    state.targetPanY = 0;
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
    const state = stateRef.current;
    if (state.showSurfaces === showSurfaces) return;
    state.showSurfaces = showSurfaces;
    scheduleDraw();
  }, [showSurfaces, scheduleDraw]);

  useEffect(() => {
    const state = stateRef.current;
    if (state.bodyMode === bodyMode) return;
    state.bodyMode = bodyMode;
    scheduleDraw();
  }, [bodyMode, scheduleDraw]);

  useEffect(() => {
    stateRef.current.hoverKey = hover?.key ?? null;
    scheduleDraw();
  }, [hover, scheduleDraw]);

  useEffect(() => {
    stateRef.current.selectedKey = selected?.key ?? null;
    scheduleDraw();
  }, [selected, scheduleDraw]);

  useLayoutEffect(() => {
    positionTip();
  }, [hover, selected, positionTip]);

  const zoomTo = useCallback((value: number, focal?: { x: number; y: number }, immediate = false) => {
    const state = stateRef.current;
    const next = clamp(value, state.mode === '2d' ? 1 : ZOOM_MIN, ZOOM_MAX);
    if (next === state.targetZoom) return false;
    if (state.mode === '2d') {
      // 调整偏移，让鼠标或双指中点下的数据保持在原位。
      const { cx, cy } = scatterBounds(state);
      const ratio = next / state.targetZoom;
      const x = (focal?.x ?? cx) - cx;
      const y = (focal?.y ?? cy) - cy;
      const pan = clamp2DPan(state, x + (state.targetPanX - x) * ratio, y + (state.targetPanY - y) * ratio, next);
      state.targetPanX = pan.x;
      state.targetPanY = pan.y;
      if (immediate) {
        state.panX = pan.x;
        state.panY = pan.y;
      }
    }
    state.targetZoom = next;
    if (immediate && cameraRef.current === null) state.zoom = next;
    if (cameraRef.current === null) scheduleDraw();
    setInteracted(true);
    return true;
  }, [scheduleDraw]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const onWheel = (event: WheelEvent) => {
      if (!event.deltaY || event.metaKey || event.shiftKey) return;
      const rect = canvas.getBoundingClientRect();
      const delta = event.deltaMode === 1 ? event.deltaY * 16 : event.deltaY;
      const sensitivity = event.ctrlKey ? 0.01 : 0.0024;
      const factor = Math.exp(-clamp(delta, -80, 80) * sensitivity);
      const focal = { x: event.clientX - rect.left, y: event.clientY - rect.top };
      // 只消费实际改变倍率的滚轮事件，到达边界后可继续滚动网页。
      if (zoomTo(stateRef.current.targetZoom * factor, focal)) event.preventDefault();
    };
    // Safari 触控板双指捏合会派发 gesturestart / gesturechange，需要拦截避免触发整页缩放。
    let gestureBaseZoom = 1;
    type SafariGestureEvent = Event & { scale?: number; clientX?: number; clientY?: number };
    const onGestureStart = (event: Event) => {
      event.preventDefault();
      gestureBaseZoom = stateRef.current.targetZoom;
    };
    const onGestureChange = (event: Event) => {
      event.preventDefault();
      const g = event as SafariGestureEvent;
      if (typeof g.scale !== 'number' || !Number.isFinite(g.scale)) return;
      const rect = canvas.getBoundingClientRect();
      const focal =
        typeof g.clientX === 'number' && typeof g.clientY === 'number'
          ? { x: g.clientX - rect.left, y: g.clientY - rect.top }
          : undefined;
      zoomTo(gestureBaseZoom * g.scale, focal, true);
    };
    const onGestureEnd = (event: Event) => {
      event.preventDefault();
    };

    canvas.addEventListener('wheel', onWheel, { passive: false });
    canvas.addEventListener('gesturestart', onGestureStart, { passive: false });
    canvas.addEventListener('gesturechange', onGestureChange, { passive: false });
    canvas.addEventListener('gestureend', onGestureEnd, { passive: false });
    return () => {
      canvas.removeEventListener('wheel', onWheel);
      canvas.removeEventListener('gesturestart', onGestureStart);
      canvas.removeEventListener('gesturechange', onGestureChange);
      canvas.removeEventListener('gestureend', onGestureEnd);
    };
  }, [zoomTo]);

  const updateHover = (x: number, y: number) => {
    const state = stateRef.current;
    const hit = getKillLineHit(state.hits, x, y, state.selectedKey, 'hover');
    const key = hit?.key ?? null;
    if (key === state.hoverKey) return;
    state.hoverKey = key;
    setHover(hit ? { key: hit.key, model: hit.model, point: hit.point } : null);
  };

  const localPoint = (event: ReactPointerEvent<HTMLCanvasElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    return { x: event.clientX - rect.left, y: event.clientY - rect.top };
  };

  const pinchDistance = (state: ArenaState) => {
    const [a, b] = [...state.pointers.values()];
    return Math.hypot(a.x - b.x, a.y - b.y);
  };

  const beginOrbit = () => {
    const state = stateRef.current;
    if (cameraRef.current !== null) {
      cancelAnimationFrame(cameraRef.current);
      cameraRef.current = null;
      state.targetZoom = state.zoom;
    }
    state.inertia = false;
    setInteracted(true);
    if (state.preset !== 'free') {
      state.preset = 'free';
      onOrbit?.();
    }
  };

  const handlePointerDown = (event: ReactPointerEvent<HTMLCanvasElement>) => {
    if (event.pointerType === 'mouse' && event.button !== 0) return;
    const state = stateRef.current;
    state.pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
    event.currentTarget.setPointerCapture(event.pointerId);
    state.inertia = false;
    state.vYaw = 0;
    state.vPitch = 0;

    if (state.pointers.size > 1) {
      if (state.pointers.size === 2) {
        state.pinchDistance = pinchDistance(state);
        state.pinchZoom = state.targetZoom;
      }
      state.moved = true;
      return;
    }

    state.dragging = true;
    state.moved = false;
    state.startX = event.clientX;
    state.startY = event.clientY;
    state.lastX = event.clientX;
    state.lastY = event.clientY;
    state.lastMoveAt = event.timeStamp;
    if (state.mode === '3d' || state.zoom > 1.02) event.currentTarget.classList.add(styles.grabbing);
  };

  const handlePointerMove = (event: ReactPointerEvent<HTMLCanvasElement>) => {
    const state = stateRef.current;
    if (state.pointers.has(event.pointerId)) {
      state.pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
    }

    if (state.pointers.size >= 2) {
      if (state.pinchDistance > 0) {
        const rect = event.currentTarget.getBoundingClientRect();
        const [a, b] = [...state.pointers.values()];
        const focal = { x: (a.x + b.x) / 2 - rect.left, y: (a.y + b.y) / 2 - rect.top };
        zoomTo(state.pinchZoom * (pinchDistance(state) / state.pinchDistance), focal, true);
      }
      return;
    }

    const position = localPoint(event);
    if (!state.dragging) {
      if (event.pointerType === 'mouse') updateHover(position.x, position.y);
      return;
    }
    const touch = event.pointerType === 'touch';
    const startDx = event.clientX - state.startX;
    const startDy = event.clientY - state.startY;
    if (!state.moved && Math.hypot(startDx, startDy) > (touch ? 6 : 3)) {
      // 3D 或未放大 2D 时，纵向手势交给页面滚动；放大后的 2D 支持自由拖拽平移。
      if (touch && (state.mode === '3d' || state.zoom <= 1.02) && Math.abs(startDy) > Math.abs(startDx)) return;
      state.moved = true;
      state.hoverKey = null;
      setHover(null);
    }
    if (state.moved && state.mode === '2d' && state.zoom > 1.02) {
      const dx = event.clientX - state.lastX;
      const dy = event.clientY - state.lastY;
      const clamped = clamp2DPan(state, state.targetPanX + dx, state.targetPanY + dy, state.targetZoom);
      state.panX = clamped.x;
      state.panY = clamped.y;
      state.targetPanX = clamped.x;
      state.targetPanY = clamped.y;
      state.lastX = event.clientX;
      state.lastY = event.clientY;
      state.lastMoveAt = event.timeStamp;
      scheduleDraw();
      return;
    }
    if (state.moved && state.mode === '3d') {
      beginOrbit();
      // 抓取式跟手旋转：向右拖正面往右转，拖满画布宽约转半圈
      const safeWidth = Math.max(320, state.safe.right - state.safe.left);
      const safeHeight = Math.max(240, state.safe.bottom - state.safe.top);
      const dx = event.clientX - state.lastX;
      const dy = event.clientY - state.lastY;
      const dYaw = -dx * (Math.PI / safeWidth);
      const dPitch = touch ? 0 : dy * ((Math.PI * 0.68) / safeHeight);
      state.yaw += dYaw;
      state.pitch = clamp(state.pitch + dPitch, PITCH_FLOOR, PITCH_LIMIT);
      const dt = Math.max(1, event.timeStamp - state.lastMoveAt);
      state.vYaw = clamp(state.vYaw * 0.5 + (dYaw / dt) * 0.5, -0.012, 0.012);
      state.vPitch = clamp(state.vPitch * 0.5 + (dPitch / dt) * 0.5, -0.008, 0.008);
      state.lastMoveAt = event.timeStamp;
      state.lastX = event.clientX;
      state.lastY = event.clientY;
      scheduleDraw();
    }
  };

  const handlePointerUp = (event: ReactPointerEvent<HTMLCanvasElement>) => {
    const state = stateRef.current;
    state.pointers.delete(event.pointerId);
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }

    // 双指松开一根时无缝切回单指，避免视角跳变
    if (state.pointers.size === 1) {
      const [rest] = [...state.pointers.values()];
      state.pinchDistance = 0;
      state.dragging = true;
      state.lastX = rest.x;
      state.lastY = rest.y;
      state.lastMoveAt = event.timeStamp;
      state.vYaw = 0;
      state.vPitch = 0;
      return;
    }
    if (state.pointers.size > 1) return;
    state.pinchDistance = 0;

    const position = localPoint(event);
    const wasDragging = state.dragging;
    const moved = state.moved;
    state.dragging = false;
    state.moved = false;
    event.currentTarget.classList.remove(styles.grabbing);
    if (!wasDragging) return;

    if (moved) {
      const idle = event.timeStamp - state.lastMoveAt;
      if (
        state.mode === '3d' &&
        idle < 70 &&
        !state.reducedMotion &&
        (Math.abs(state.vYaw) > 0.0002 || Math.abs(state.vPitch) > 0.0002)
      ) {
        state.inertia = true;
        scheduleDraw();
      }
      return;
    }

    if (event.pointerType === 'touch' && Math.hypot(event.clientX - state.startX, event.clientY - state.startY) > 6) return;
    selectPoint(getKillLineHit(state.hits, position.x, position.y, state.selectedKey, 'select', event.pointerType === 'touch'));
  };

  const handlePointerCancel = (event: ReactPointerEvent<HTMLCanvasElement>) => {
    const state = stateRef.current;
    for (const pointerId of state.pointers.keys()) {
      if (event.currentTarget.hasPointerCapture(pointerId)) event.currentTarget.releasePointerCapture(pointerId);
    }
    state.pointers.clear();
    state.pinchDistance = 0;
    state.dragging = false;
    state.moved = false;
    event.currentTarget.classList.remove(styles.grabbing);
  };

  const selectPoint = (hit: ActivePoint | null) => {
    const state = stateRef.current;
    state.hoverKey = null;
    state.selectedKey = hit?.key ?? null;
    setHover(null);
    setSelected(hit ? { key: hit.key, model: hit.model, point: hit.point } : null);
  };

  const handlePointerLeave = () => {
    if (stateRef.current.dragging) return;
    stateRef.current.hoverKey = null;
    setHover(null);
  };

  const handleKeyDown = (event: ReactKeyboardEvent<HTMLCanvasElement>) => {
    if (event.metaKey || event.ctrlKey) return;
    const state = stateRef.current;
    if (event.key === 'Escape') {
      selectPoint(null);
      return;
    }
    if (event.key === 'PageUp' || event.key === 'PageDown') {
      if (!state.hits.length) return;
      event.preventDefault();
      const visible = new Set(state.hits.map(hit => hit.key));
      // 使用数据顺序，避免重绘后深度排序被旋转或选中态改变。
      const ordered = FIELD_POINTS.filter(point => visible.has(point.key));
      const current = ordered.findIndex(point => point.key === state.selectedKey);
      const direction = event.key === 'PageDown' ? 1 : -1;
      const index = current < 0 && direction < 0
        ? ordered.length - 1
        : (current + direction + ordered.length) % ordered.length;
      selectPoint(ordered[index]);
      return;
    }
    if (event.key === '+' || event.key === '=' || event.key === '-' || event.key === '_') {
      event.preventDefault();
      zoomTo(state.targetZoom * (event.key === '+' || event.key === '=' ? 1.2 : 1 / 1.2));
      return;
    }
    if (event.key === '0' || event.key === 'Home') {
      event.preventDefault();
      resetView();
      return;
    }
    if (state.mode !== '3d') return;
    if (!['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(event.key)) return;

    event.preventDefault();
    beginOrbit();
    const step = event.shiftKey ? 0.36 : 0.14;
    if (event.key === 'ArrowLeft') state.yaw += step;
    else if (event.key === 'ArrowRight') state.yaw -= step;
    else if (event.key === 'ArrowUp') state.pitch = clamp(state.pitch - step * 0.65, PITCH_FLOOR, PITCH_LIMIT);
    else state.pitch = clamp(state.pitch + step * 0.65, PITCH_FLOOR, PITCH_LIMIT);
    scheduleDraw();
  };

  const resetView = () => {
    const state = stateRef.current;
    state.targetPanX = 0;
    state.targetPanY = 0;
    if (state.mode === '2d') {
      state.targetZoom = 1;
      scheduleDraw();
      return;
    }
    onOrbit?.();
    animateCamera('free');
  };

  const is3D = mode === '3d';
  const plane = killLineViewPlane(preset);
  const tracksOnly = is3D && (plane === 'xz' || plane === 'yz');
  const visiblePoint = (point: ActivePoint | null) => point && (!tracksOnly || point.model.points.length > 1);
  const active = visiblePoint(hover) ? hover : visiblePoint(selected) ? selected : null;
  const visiblePointsForSummary = families.length
    ? FIELD_POINTS.filter(point => families.includes(point.model.family) && (!tracksOnly || point.model.points.length > 1))
    : tracksOnly
      ? FIELD_POINTS.filter(point => point.model.points.length > 1)
      : FIELD_POINTS;
  const activeDominance = active && hasCost(active.point.cost)
    ? (() => {
        const effortIdx = KILLLINE_EFFORTS.indexOf(active.point.effort);
        const summary = getKillLineDominance(
          {
            modelId: active.model.id,
            cost: active.point.cost,
            score: active.point.score,
            effortIndex: effortIdx,
          },
          visiblePointsForSummary,
          is3D,
        );
        const normCost = clamp((logCost(active.point.cost) - LOG_MIN) / (LOG_MAX - LOG_MIN), 0, 1);
        const normScore = clamp((active.point.score - SCORE_MIN) / (SCORE_MAX - SCORE_MIN), 0, 1);
        const normZ = effortIdx / (KILLLINE_EFFORTS.length - 1);
        const spaceShare = is3D
          ? (1 - normCost) * normScore * (1 - normZ) * 100
          : (1 - normCost) * normScore * 100;
        return { ...summary, spaceShare };
      })()
    : null;
  const activeBody = is3D && bodyMode !== 'off' && selected && active?.key === selected.key
    ? killBodyMetric(selected.model)
    : null;
  const chartLabel = is3D
    ? english
      ? '3D model chart. Axes: cost per task, composite index, reasoning effort. Arrow keys orbit, plus and minus zoom, Home resets, Page Up and Page Down select a point, Escape clears selection.'
      : '三维模型图。坐标为每任务成本、综合指数和推理档位。方向键旋转，加减键缩放，Home 复位，Page Up 和 Page Down 选点，Esc 清除选择。'
    : english
      ? '2D model scatter plot. Horizontal axis: cost per task. Vertical axis: composite index. Plus and minus zoom, Home resets. Page Up and Page Down select a point, Escape clears selection.'
      : '二维模型散点图。横轴为每任务成本，纵轴为综合指数。加减键缩放，Home 复位。Page Up 和 Page Down 选点，Esc 清除选择。';

  return (
    <div ref={hostRef} className={styles.field} data-killline-field>
      <canvas
        ref={canvasRef}
        className={styles.canvas}
        data-mode={mode}
        tabIndex={canvasUnavailable ? -1 : 0}
        aria-hidden={canvasUnavailable || undefined}
        role="img"
        aria-label={chartLabel}
        aria-keyshortcuts={is3D ? 'ArrowLeft ArrowRight ArrowUp ArrowDown + - 0 Home PageUp PageDown Escape' : '+ - 0 Home PageUp PageDown Escape'}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerCancel}
        onPointerLeave={handlePointerLeave}
        onDoubleClick={event => {
          const rect = event.currentTarget.getBoundingClientRect();
          const state = stateRef.current;
          const hit = getKillLineHit(state.hits, event.clientX - rect.left, event.clientY - rect.top, state.selectedKey, 'hover');
          if (hit && state.hits.some(other => other.key !== hit.key && other.x === hit.x && other.y === hit.y)) return;
          resetView();
        }}
        onKeyDown={handleKeyDown}
      />
      <div className={styles.srOnly} role="status">
        {visiblePoint(selected) && selected ? (
          <>
            {selected.model.name} · {english ? 'Index' : '综合指数'} {selected.point.score} · {english ? 'Cost per task' : '每任务成本'} {formatKillLineCost(selected.point.cost, english)} · {english ? 'Chart effort slot' : '图中档位'} {effortLabel(selected.point.effort)}
          </>
        ) : null}
      </div>
      {canvasUnavailable ? (
        <p className={styles.unavailable} role="status">
          {english ? 'The chart could not load. Refresh to try again.' : '图表无法加载，请刷新后重试。'}
        </p>
      ) : active ? (
        <div ref={tipRef} className={styles.tip} style={{ visibility: 'hidden' }} aria-hidden="true">
          <div className={styles.tipName}>{active.model.name}</div>
          <div className={styles.tipMeta}>{active.model.family} · {active.model.release}</div>
          <div className={styles.tipGrid}>
            <span style={{ color: AXIS_COLOR.y }}>{english ? 'Index' : '综合指数'}</span><b>{active.point.score}</b>
            <span style={{ color: AXIS_COLOR.x }}>{english ? 'Cost / task' : '每任务成本'}</span><b>{formatKillLineCost(active.point.cost, english)}</b>
            <span style={{ color: AXIS_COLOR.z }}>{english ? 'Chart effort slot' : '图中档位'}</span><b>{effortLabel(active.point.effort)}</b>
            {activeDominance ? (
              <>
                <span style={{ color: 'rgba(255,112,102,0.92)' }}>{english ? 'Dominates' : '动态斩杀'}</span>
                <b>
                  {english
                    ? `${activeDominance.killedModelCount} models (${activeDominance.killedPointCount})`
                    : `${activeDominance.killedModelCount} 个模型（${activeDominance.killedPointCount} 配置）`}
                </b>
                <span style={{ color: 'rgba(255,150,130,0.85)' }}>
                  {is3D
                    ? english ? 'Kill box share' : '斩杀体占比'
                    : english ? 'Kill area share' : '斩杀区占比'}
                </span>
                <b>{activeDominance.spaceShare.toFixed(1)}%</b>
              </>
            ) : null}
            {activeBody ? (
              <>
                <span style={{ color: 'rgba(255,150,130,0.75)' }}>{english ? 'Effort range' : '档位范围'}</span>
                <b>{activeBody.span}</b>
              </>
            ) : null}
          </div>
        </div>
      ) : (
        <div className={styles.hint} data-dismissed={interacted ? 'true' : 'false'} aria-hidden="true">
          {is3D ? (
            <>
              <span className={styles.desktopHint}>
                {english ? 'Drag to orbit · Pinch / scroll to zoom · Double-click to reset' : '拖动旋转 · 双指/滚轮缩放 · 双击复位'}
              </span>
              <span className={styles.touchHint}>
                {english ? 'Swipe to orbit · Pinch to zoom · Tap a point' : '横向拖动旋转 · 双指缩放 · 轻点数据点'}
              </span>
            </>
          ) : (
            <>
              <span className={styles.desktopHint}>
                {english ? 'Pinch / scroll to zoom · Drag to pan · Double-click to reset' : '双指/滚轮缩放 · 放大后拖动 · 双击复位'}
              </span>
              <span className={styles.touchHint}>
                {english ? 'Pinch to zoom · Drag when zoomed · Tap a point' : '双指缩放 · 放大后可拖动 · 轻点数据点'}
              </span>
            </>
          )}
        </div>
      )}
    </div>
  );
});

export default KillLineField;
