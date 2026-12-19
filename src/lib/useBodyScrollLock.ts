import { useEffect } from 'react';

/**
 * 锁定底层页面滚动（移动端抽屉导航、阅读弹窗共用同一套逻辑）。
 */
export function useBodyScrollLock(locked: boolean) {
  useEffect(() => {
    if (!locked) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [locked]);
}
