import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import { WECHAT_QR_IMAGE } from '../data/lixinData';
import { useBodyScrollLock } from '../lib/useBodyScrollLock';

interface QrCodeModalProps {
  open: boolean;
  onClose: () => void;
  lang?: 'zh' | 'en';
}

export const QrCodeModal: React.FC<QrCodeModalProps> = ({ open, onClose, lang = 'zh' }) => {
  useBodyScrollLock(open);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const isEn = lang === 'en';

  return (
    <div
      lang={isEn ? 'en' : undefined}
      role="dialog"
      aria-modal="true"
      aria-label={isEn ? 'Shanghai Lixin Official QR Code' : '上海立信官方二维码'}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#071A33]/70 backdrop-blur-xs p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-[340px] rounded-lg bg-white border border-black/[0.08] p-6 text-center space-y-4 shadow-[0_24px_60px_rgba(7,26,51,0.28)]"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label={isEn ? 'Close' : '关闭'}
          className="absolute top-3 right-3 w-8 h-8 rounded-md inline-flex items-center justify-center text-neutral-500 hover:text-[#071A33] hover:bg-neutral-100 cursor-pointer transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="space-y-1 pt-1">
          <div className="font-display text-lg font-medium text-[#071A33]">
            {isEn ? 'Shanghai Lixin Official QR' : '上海立信官方二维码'}
          </div>
          <p className="text-xs text-neutral-500">
            {isEn
              ? 'Scan via WeChat · Source: 2026 Brochure Back Cover'
              : '请使用微信扫一扫 · 源自2026版公司宣传册封底'}
          </p>
        </div>

        <div className="mx-auto w-[232px] h-[232px] p-2.5 rounded-lg border border-black/[0.08] bg-white">
          <img
            src={WECHAT_QR_IMAGE}
            alt={
              isEn
                ? 'Shanghai Lixin Appraisal official QR code'
                : '上海立信资产评估有限公司官方二维码'
            }
            className="w-full h-full object-contain block"
          />
        </div>

        <div className="text-xs text-neutral-500 leading-relaxed space-y-0.5 tabular">
          <div>{isEn ? 'Website: www.lixin.cn' : '官方网站：www.lixin.cn'}</div>
          <div className="whitespace-nowrap">
            {isEn ? 'Tel: +86-21-68877288' : '总部总机：+86-21-68877288'}
          </div>
        </div>
      </div>
    </div>
  );
};
