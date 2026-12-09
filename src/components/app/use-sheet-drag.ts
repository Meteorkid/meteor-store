'use client';

import { useEffect, type RefObject } from 'react';

/**
 * 底部弹层的「向下拖拽关闭」手势。
 *
 * 参考 Vaul 的 handleOnly 模式与 Material 3 bottom sheet：只从顶部把手开始拖，
 * 这样不会和弹层内部的滚动、表单控件抢手势。拖动时跟手（超过 120px 加阻尼），
 * 松手时超过 96px 或甩得够快就关闭，否则弹回原位。
 *
 * 关窗的动画只做 160ms 的位移动画，真正的卸载仍由 onDismiss 触发，
 * 所以返回焦点、解锁页面滚动这些逻辑还留在弹层自己那里。
 */
export function useSheetDrag(
  sheetRef: RefObject<HTMLElement | null>,
  handleRef: RefObject<HTMLElement | null>,
  onDismiss: () => void,
  active: boolean,
) {
  useEffect(() => {
    if (!active) return;
    const sheet = sheetRef.current;
    const handle = handleRef.current;
    if (!sheet || !handle) return;

    let startY = 0;
    let startedAt = 0;
    let dragged = 0;
    let pointerId = -1;
    let dragging = false;

    const reset = (animate: boolean) => {
      sheet.style.transition = animate ? 'transform 220ms cubic-bezier(.32,.72,0,1)' : 'none';
      sheet.style.transform = animate ? '' : 'translateY(0)';
    };

    const onPointerDown = (event: PointerEvent) => {
      // 桌面浏览器里用鼠标拖弹层不是常见操作，交给关闭按钮
      if (event.pointerType === 'mouse') return;
      dragging = true;
      dragged = 0;
      pointerId = event.pointerId;
      startY = event.clientY;
      startedAt = performance.now();
      reset(false);
      try {
        handle.setPointerCapture(event.pointerId);
      } catch {
        // 合成事件没有真实指针可捕获；真实触摸下才需要它来保证手指移出把手后仍能跟手
      }
    };

    const onPointerMove = (event: PointerEvent) => {
      if (!dragging || event.pointerId !== pointerId) return;
      dragged = Math.max(0, event.clientY - startY);
      const offset = dragged <= 120 ? dragged : 120 + (dragged - 120) * 0.4;
      sheet.style.transform = `translateY(${offset}px)`;
    };

    const finish = (event: PointerEvent) => {
      if (!dragging || event.pointerId !== pointerId) return;
      dragging = false;
      pointerId = -1;
      const velocity = dragged / Math.max(1, performance.now() - startedAt);
      if (dragged > 96 || velocity > 0.6) {
        sheet.style.transition = 'transform 160ms cubic-bezier(.32,.72,0,1)';
        sheet.style.transform = 'translateY(100%)';
        window.setTimeout(onDismiss, 150);
      } else {
        reset(true);
      }
    };

    handle.addEventListener('pointerdown', onPointerDown);
    handle.addEventListener('pointermove', onPointerMove);
    handle.addEventListener('pointerup', finish);
    handle.addEventListener('pointercancel', finish);
    return () => {
      handle.removeEventListener('pointerdown', onPointerDown);
      handle.removeEventListener('pointermove', onPointerMove);
      handle.removeEventListener('pointerup', finish);
      handle.removeEventListener('pointercancel', finish);
      sheet.style.removeProperty('transform');
      sheet.style.removeProperty('transition');
    };
  }, [active, onDismiss, sheetRef, handleRef]);
}
