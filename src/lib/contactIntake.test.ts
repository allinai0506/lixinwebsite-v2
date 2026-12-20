import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildInquiryDraft,
  HQ_INQUIRY_EMAIL,
  validateInquiryInput,
} from './contactIntake';
import {
  DEPARTMENT_HEADS,
  ECONOMIC_BEHAVIOR_ROUTES,
  OFFICE_LOCATIONS,
} from '../data/lixinData';

test('validateInquiryInput rejects missing required fields', () => {
  const err = validateInquiryInput({
    orgName: '  ',
    contactName: ' ',
    contactPhoneOrEmail: '13800138000',
    inquiryType: '企业价值评估',
    brief: '',
  });
  assert.equal(err, '请填写联系人称呼和联系电话或邮箱。');
});

test('a first inquiry can omit the organization without leaving blank fields in the draft', () => {
  const input = {
    orgName: '  ', contactName: '张女士', contactPhoneOrEmail: 'client@example.com',
    inquiryType: '商誉减值测试', brief: '',
  };
  assert.equal(validateInquiryInput(input), null);
  assert.ok(validateInquiryInput({ ...input, contactPhoneOrEmail: '' }));
  assert.ok(validateInquiryInput({ ...input, contactPhoneOrEmail: '-------' }));
  const draft = buildInquiryDraft(input);
  assert.ok(draft.subject.endsWith(input.inquiryType));
  assert.ok(!draft.body.includes('委托机构/企业'));
  assert.ok(draft.body.includes(input.contactName));
  assert.ok(draft.body.includes(input.contactPhoneOrEmail));
});

test('validateInquiryInput rejects malformed phone or email', () => {
  const err = validateInquiryInput({
    orgName: '测试科技',
    contactName: '李四',
    contactPhoneOrEmail: 'abc123',
    inquiryType: '企业价值评估',
    brief: '',
  });
  assert.equal(err, '请输入正确的手机号码、座机号或电子邮箱格式。');
});

test('validateInquiryInput accepts valid phone and corporate email', () => {
  assert.equal(
    validateInquiryInput({
      orgName: '测试科技',
      contactName: '李四',
      contactPhoneOrEmail: '021-68877288',
      inquiryType: '企业价值评估',
      brief: '',
    }),
    null,
  );
  assert.equal(
    validateInquiryInput({
      orgName: '测试科技',
      contactName: '李四',
      contactPhoneOrEmail: 'cfo@example.com',
      inquiryType: '企业价值评估',
      brief: '',
    }),
    null,
  );
});

test('buildInquiryDraft creates structured email body and encoded mailto link', () => {
  const draft = buildInquiryDraft({
    orgName: '华东新能源集团',
    contactName: '王总（财务总监）',
    contactPhoneOrEmail: 'wang@hdenergy.cn',
    inquiryType: '跨境出海与国际估值咨询',
    brief: '拟定基准日 2026-12-31，涉及东南亚工厂股权收购',
  });

  assert.equal(draft.recipientEmail, HQ_INQUIRY_EMAIL);
  assert.ok(draft.subject.includes('华东新能源集团'));
  assert.ok(draft.body.includes('拟定基准日 2026-12-31'));
  assert.ok(draft.mailtoHref.startsWith(`mailto:${HQ_INQUIRY_EMAIL}?subject=`));
  assert.ok(draft.mailtoHref.includes('&body='));
});

test('OFFICE_LOCATIONS contains no truncated 10-digit 1xx mobile numbers', () => {
  for (const office of OFFICE_LOCATIONS) {
    const tokens = office.phone.split('/').map((s) => s.trim());
    for (const token of tokens) {
      const digitsOnly = token.replace(/\D/g, '');
      if (token.startsWith('1')) {
        assert.equal(
          digitsOnly.length,
          11,
          `${office.name} mobile number "${token}" should be 11 digits`,
        );
      }
    }
  }
});

test('DEPARTMENT_HEADS names contain no inconsistent individual parenthetical badges', () => {
  for (const entry of DEPARTMENT_HEADS) {
    assert.ok(
      !entry.head.includes('（') && !entry.head.includes('('),
      `Department head "${entry.head}" should not carry an uneven parenthetical tag`,
    );
  }
});

test('ECONOMIC_BEHAVIOR_ROUTES maps every quick-route tile to a unique destination', () => {
  const destinations = ECONOMIC_BEHAVIOR_ROUTES.map(
    (route) => `${route.targetPage}?${new URLSearchParams(route.query).toString()}`,
  );
  assert.equal(
    new Set(destinations).size,
    destinations.length,
    'Every quick-route tile should navigate to a distinct destination or section',
  );
});

test('English inquiries validate locally and encode the selected service without changing Chinese defaults', () => {
  const input = {
    contactName: 'A & B', contactPhoneOrEmail: 'a@example.org', orgName: '',
    inquiryType: 'Data & intellectual property', brief: 'Licensing 50% + fees',
  };
  assert.match(validateInquiryInput({ ...input, contactName: '' }, 'en')!, /name/i);
  assert.match(validateInquiryInput({ ...input, contactPhoneOrEmail: '---' }, 'en')!, /valid/i);
  assert.equal(validateInquiryInput(input, 'en'), null);
  const draft = buildInquiryDraft(input, HQ_INQUIRY_EMAIL, 'en');
  const mail = new URL(draft.mailtoHref);
  assert.equal(mail.pathname, HQ_INQUIRY_EMAIL);
  assert.equal(mail.searchParams.get('body'), draft.body);
  assert.equal(mail.searchParams.get('subject'), draft.subject);
  assert.ok(draft.body.includes(input.brief) && draft.subject.includes(input.inquiryType));
  assert.doesNotMatch(draft.body, /[一-龥]|Organisation:/);
  assert.match(buildInquiryDraft(input).subject, /官网业务咨询/);
});
