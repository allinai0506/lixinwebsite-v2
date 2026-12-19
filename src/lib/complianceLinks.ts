import type { RouteKey } from './router';

export const OFFICIAL_HQ_EMAIL = 'lixin@lixin.cn';
export const OFFICIAL_HQ_PHONE = '+86-21-68877288';
export const OFFICIAL_HQ_FAX = '+86-21-68877020';

export function isEnglishChrome(page: RouteKey, langParam?: string | null): boolean {
  if (page === 'en') return true;
  if ((page === 'privacy' || page === 'compliance') && langParam === 'en') return true;
  return false;
}

export function buildComplianceMailto(lang: 'zh' | 'en' = 'zh'): {
  subject: string;
  body: string;
  mailtoHref: string;
} {
  if (lang === 'en') {
    const subject = '[Compliance & Ethics Feedback] Shanghai Lixin Appraisal';
    const body = [
      'Dear Compliance & Quality Control Team,',
      '',
      'Category (please keep one): Independence / Conflict of Interest / Quality Review / Professional Conduct / Report Authenticity',
      'Related Project or Report No. (if applicable): ',
      'Summary of Feedback: ',
      'Preferred Contact (optional for anonymous feedback): ',
      '',
      'Note: Please avoid attaching sensitive client secrets in initial email correspondence.',
    ].join('\n');
    return {
      subject,
      body,
      mailtoHref: `mailto:${OFFICIAL_HQ_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`,
    };
  }

  const subject = '【执业合规与监督反馈】上海立信资产评估有限公司';
  const body = [
    '上海立信资产评估有限公司质量与合规对接部门：',
    '',
    '反馈类别（请保留一项）：独立性与利益冲突 / 执业质量复核 / 职业道德监督 / 报告真实性核验 / 其他',
    '涉及项目名称或报告文号（如适用）：',
    '情况简述：',
    '联系方式（选填，便于回复处理进展）：',
    '',
    '提示：初次邮件沟通请勿随附涉密商业底稿或个人敏感证件照片。',
  ].join('\n');

  return {
    subject,
    body,
    mailtoHref: `mailto:${OFFICIAL_HQ_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`,
  };
}

export function buildPrivacyMailto(lang: 'zh' | 'en' = 'zh'): {
  subject: string;
  mailtoHref: string;
} {
  const subject =
    lang === 'en'
      ? '[Privacy Inquiry] Shanghai Lixin Appraisal'
      : '【隐私保护咨询】上海立信资产评估有限公司';
  return {
    subject,
    mailtoHref: `mailto:${OFFICIAL_HQ_EMAIL}?subject=${encodeURIComponent(subject)}`,
  };
}
