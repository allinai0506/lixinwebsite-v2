import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, Mail, Phone } from 'lucide-react';
import { OFFICE_LOCATIONS } from '../data/lixinData';
import { toTelHref } from '../lib/contactLinks';
import { OFFICIAL_HQ_PHONE } from '../lib/complianceLinks';
import { buildInquiryDraft, HQ_INQUIRY_EMAIL, validateInquiryInput } from '../lib/contactIntake';

const offices: Record<string, string> = {
  beijing: 'Beijing branch',
  'beijing-soe': 'Central state-owned enterprises division, Beijing',
  shenzhen: 'Shenzhen branch',
  jiangsu: 'Jiangsu branch',
  'jiangsu-office': 'Jiangsu office',
  hubei: 'Hubei branch',
  ningbo: 'Ningbo Lixin',
};

const field = 'mt-1.5 w-full min-w-0 rounded-md border border-slate-300 bg-white px-3 py-2.5 text-base text-marine focus:border-accent';
const action = 'inline-flex items-center justify-center gap-2 rounded-md bg-[#1447A6] text-white min-h-11 px-4 text-sm cursor-pointer hover:bg-[#0E3682]';

export function EnglishInquiry({ request }: { request: { topic: string } }) {
  const [topic, setTopic] = useState(request.topic);
  const [contactName, setName] = useState('');
  const [contactPhoneOrEmail, setContact] = useState('');
  const [brief, setBrief] = useState('');
  const [preview, setPreview] = useState(false);
  const [copyStatus, setCopyStatus] = useState('');
  const [error, setError] = useState('');
  useEffect(() => {
    setTopic(request.topic);
    setPreview(false);
    setError('');
  }, [request]);

  const result = useRef<HTMLDivElement>(null);
  const input = { orgName: '', contactName, contactPhoneOrEmail, inquiryType: topic, brief };
  const draft = preview ? buildInquiryDraft(input, HQ_INQUIRY_EMAIL, 'en') : null;

  useEffect(() => {
    if (preview) {
      result.current?.focus({ preventScroll: true });
      result.current?.scrollIntoView({ block: 'start' });
    }
  }, [preview]);

  function review(event: React.FormEvent) {
    event.preventDefault();
    const issue = validateInquiryInput(input, 'en');
    setError(issue ?? '');
    if (issue) {
      document.getElementById(contactName.trim() ? 'en-reply' : 'en-name')?.focus();
      return;
    }
    setCopyStatus('');
    setPreview(true);
  }

  return (
    <section id="en-contact" tabIndex={-1} className="scroll-mt-14 bg-[#EEF3FA] border-t border-[#144098]/[0.12] py-10 lg:py-16 text-marine">
      <div className="mx-auto grid max-w-[1280px] gap-7 px-4 lg:grid-cols-[2fr_3fr] lg:gap-14">
        <div>
          <p className="text-xs font-medium uppercase tracking-widest text-accent">Shanghai headquarters</p>
          <h2 className="mt-3 text-3xl lg:text-4xl">Discuss a valuation</h2>
          <p className="mt-4 max-w-md text-sm leading-6 text-slate-600">
            Call or email us directly, or prepare an email here. Please keep confidential information out of your first inquiry.
          </p>
          <div className="my-4 flex flex-col items-start">
            <a className="inline-flex min-h-11 items-center gap-3 text-marine hover:text-accent hover:underline" href={toTelHref(OFFICIAL_HQ_PHONE)}><Phone size={16} />{OFFICIAL_HQ_PHONE}</a>
            <a className="inline-flex min-h-11 items-center gap-3 text-marine hover:text-accent hover:underline" href={`mailto:${HQ_INQUIRY_EMAIL}`}><Mail size={16} />{HQ_INQUIRY_EMAIL}</a>
          </div>
          <address className="text-sm not-italic leading-6 text-slate-600">
            8F, 738 Shenjianong Road, Pudong New Area<br />Shanghai 200135, China
          </address>
          <details className="mt-3 text-sm">
            <summary className="cursor-pointer py-3 font-medium text-accent">Regional offices in China</summary>
            <ul className="divide-y divide-slate-200">
              {OFFICE_LOCATIONS.filter(office => offices[office.id]).map(office => {
                const phone = '+86 ' + office.phone.split('/')[0].trim().replace(/^0/, '');
                return (
                  <li key={office.id} className="flex flex-wrap items-center justify-between gap-x-2 py-2 text-slate-700">
                    {offices[office.id]}
                    <a className="py-1 text-accent hover:underline" href={toTelHref(phone)}>{phone}</a>
                  </li>
                );
              })}
            </ul>
          </details>
          <p className="mt-5 border-t border-[#144098]/[0.14] pt-4 text-sm leading-6 text-slate-600">
            We check independence and conflicts of interest before accepting an engagement. Where needed, we arrange a confidentiality agreement before sharing sensitive documents.
          </p>
        </div>
        <div className="min-w-0 rounded-lg border border-black/[0.08] bg-white p-5 text-marine shadow-[0_1px_2px_rgba(0,0,0,0.03)] sm:p-8">
          {draft ? (
            <div ref={result} tabIndex={-1} className="scroll-mt-24 space-y-4 [overflow-wrap:anywhere]">
              <h3 className="font-display text-2xl">Draft ready. No email has been sent.</h3>
              <p>Review your message and send it from your email app to {draft.recipientEmail}.</p>
              <div className="rounded-md bg-slate-50 p-4 text-sm">
                <p className="font-medium">{draft.subject}</p>
                <pre className="mt-3 whitespace-pre-wrap font-sans leading-6">{draft.body}</pre>
              </div>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
                <a href={draft.mailtoHref} className={action}>Open email app <Mail size={16} /></a>
                <button type="button" className="min-h-11 cursor-pointer text-accent hover:underline" onClick={async () => {
                  try {
                    await navigator.clipboard.writeText(draft.subject + '\n\n' + draft.body);
                    setCopyStatus('Copied. Paste the draft into your email app to send it.');
                  } catch {
                    setCopyStatus('Select the draft above and copy it manually.');
                  }
                }}>Copy draft</button>
                <button type="button" className="min-h-11 cursor-pointer text-accent hover:underline" onClick={() => setPreview(false)}>Edit draft</button>
              </div>
              <p role="status">{copyStatus}</p>
            </div>
          ) : (
            <form onSubmit={review} noValidate className="space-y-4">
              <h3 className="font-display text-2xl">Prepare an inquiry</h3>
              <div className="grid gap-4 sm:grid-cols-2">
                <label>Name<input id="en-name" required autoComplete="name" maxLength={80} className={field} value={contactName} onChange={e => setName(e.target.value)} /></label>
                <label>Phone or email<input id="en-reply" required maxLength={150} className={field} value={contactPhoneOrEmail} onChange={e => setContact(e.target.value)} /></label>
              </div>
              {error && <p role="alert" className="text-red-700">{error}</p>}
              <label className="block">Area of interest (optional)
                <input className={field} value={topic} maxLength={120} onChange={e => setTopic(e.target.value)} placeholder="e.g. Cross-border acquisition" />
              </label>
              <label className="block">Project outline (optional)
                <textarea className={field} rows={3} maxLength={600} value={brief} onChange={e => setBrief(e.target.value)} placeholder="What needs to be valued, and for what purpose?" />
              </label>
              <p className="text-sm text-slate-600">The draft stays in this page until you open your email app or copy it.</p>
              <button type="submit" className={action}>Preview email <ArrowRight size={16} /></button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
