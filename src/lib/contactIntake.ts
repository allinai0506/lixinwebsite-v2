export interface InquiryInput {
  orgName: string;
  contactName: string;
  contactPhoneOrEmail: string;
  inquiryType: string;
  brief: string;
}

export interface InquiryDraft {
  subject: string;
  body: string;
  mailtoHref: string;
  recipientEmail: string;
}

export const HQ_INQUIRY_EMAIL = 'lixin@lixin.cn';

export function validateInquiryInput(input: InquiryInput): string | null {
  const orgName = input.orgName.trim();
  const contactName = input.contactName.trim();
  const contactVal = input.contactPhoneOrEmail.trim();

  if (!orgName || !contactName || !contactVal) {
    return '请完整填写机构名称、联系人及有效联系电话或企业邮箱。';
  }

  const isValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contactVal);
  const isValidPhone = /^[\d\s+\-()]{7,20}$/.test(contactVal);
  if (!isValidEmail && !isValidPhone) {
    return '请输入正确的手机号码、座机号或电子邮箱格式。';
  }

  return null;
}

export function buildInquiryDraft(
  input: InquiryInput,
  recipientEmail: string = HQ_INQUIRY_EMAIL,
): InquiryDraft {
  const orgName = input.orgName.trim();
  const contactName = input.contactName.trim();
  const contactVal = input.contactPhoneOrEmail.trim();
  const inquiryType = input.inquiryType.trim() || '综合评估咨询';
  const brief = input.brief.trim();

  const subject = `【官网委托预沟通】${inquiryType} - ${orgName}`;
  const lines = [
    '上海立信资产评估有限公司：',
    '',
    '您好！我方拟就以下业务进行前期沟通与独立性排查，烦请协助对接对应专业部门负责人：',
    '',
    `委托机构/企业：${orgName}`,
    `联系人及职务：${contactName}`,
    `联系电话/邮箱：${contactVal}`,
    `评估目的/类别：${inquiryType}`,
  ];

  if (brief) {
    lines.push(`项目背景/基准日：${brief}`);
  }

  lines.push(
    '',
    '（注：本邮件为官网生成的标准化预沟通函，如涉及保密或敏感资料，请在签署保密协议后另行传输。）',
  );

  const body = lines.join('\n');
  const mailtoHref = `mailto:${recipientEmail}?subject=${encodeURIComponent(
    subject,
  )}&body=${encodeURIComponent(body)}`;

  return {
    subject,
    body,
    mailtoHref,
    recipientEmail,
  };
}
