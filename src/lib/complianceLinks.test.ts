import assert from 'node:assert/strict';
import test from 'node:test';
import {
  buildComplianceMailto,
  buildPrivacyMailto,
  isEnglishChrome,
  OFFICIAL_HQ_EMAIL,
} from './complianceLinks';

test('isEnglishChrome enables English header/footer on en and en-localized legal pages only', () => {
  assert.equal(isEnglishChrome('en'), true);
  assert.equal(isEnglishChrome('privacy', 'en'), true);
  assert.equal(isEnglishChrome('compliance', 'en'), true);
  assert.equal(isEnglishChrome('privacy', null), false);
  assert.equal(isEnglishChrome('compliance', 'zh'), false);
  assert.equal(isEnglishChrome('home', 'en'), false);
  assert.equal(isEnglishChrome('contact', 'en'), false);
});

test('buildComplianceMailto builds properly encoded zh and en mailto links targeting HQ email', () => {
  const zh = buildComplianceMailto('zh');
  assert.ok(zh.mailtoHref.startsWith(`mailto:${OFFICIAL_HQ_EMAIL}?subject=`));
  assert.ok(zh.subject.includes('执业合规与监督反馈'));
  assert.ok(zh.body.includes('报告文号'));

  const en = buildComplianceMailto('en');
  assert.ok(en.mailtoHref.startsWith(`mailto:${OFFICIAL_HQ_EMAIL}?subject=`));
  assert.ok(en.subject.includes('Compliance & Ethics Feedback'));
  assert.ok(en.body.includes('Report No.'));
});

test('buildPrivacyMailto builds zh and en privacy inquiry links', () => {
  const zh = buildPrivacyMailto('zh');
  assert.ok(zh.mailtoHref.includes(OFFICIAL_HQ_EMAIL));
  assert.ok(zh.subject.includes('隐私保护咨询'));

  const en = buildPrivacyMailto('en');
  assert.ok(en.mailtoHref.includes(OFFICIAL_HQ_EMAIL));
  assert.ok(en.subject.includes('Privacy Inquiry'));
});
