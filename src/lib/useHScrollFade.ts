import { useCallback, useEffect, useRef } from 'react';

/**
 * 横向滚动条「还能往右滑」的渐隐提示。
 * 使用 callback ref 以兼容条件渲染的 Tab 栏；仅当右侧仍有隐藏内容时挂载 data-hscroll-overflow="true"，样式见 index.css。
 */
export function useHScrollFade<T extends HTMLElement>() {
  const cleanupRef = useRef<(() => void) | null>(null);

  const ref = useCallback((el: T | null) => {
    if (cleanupRef.current) {
      cleanupRef.current();
      cleanupRef.current = null;
    }
    if (!el) return;

    const update = () => {
      el.dataset.hscrollOverflow =
        el.scrollLeft + el.clientWidth < el.scrollWidth - 1 ? 'true' : 'false';
    };

    update();
    el.addEventListener('scroll', update, { passive: true });
    const observer = new ResizeObserver(update);
    observer.observe(el);

    cleanupRef.current = () => {
      el.removeEventListener('scroll', update);
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    return () => {
      if (cleanupRef.current) {
        cleanupRef.current();
        cleanupRef.current = null;
      }
    };
  }, []);

  return ref;
}
