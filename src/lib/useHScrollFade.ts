import { useEffect, useRef } from 'react';

/**
 * 横向滚动条「还能往右滑」的渐隐提示。
 * 仅当右侧仍有隐藏内容时挂载 data-hscroll-overflow="true"，样式见 index.css。
 */
export function useHScrollFade<T extends HTMLElement>() {
  const ref = useRef<T | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const update = () => {
      el.dataset.hscrollOverflow =
        el.scrollLeft + el.clientWidth < el.scrollWidth - 1 ? 'true' : 'false';
    };

    update();
    el.addEventListener('scroll', update, { passive: true });
    const observer = new ResizeObserver(update);
    observer.observe(el);

    return () => {
      el.removeEventListener('scroll', update);
      observer.disconnect();
    };
  }, []);

  return ref;
}
