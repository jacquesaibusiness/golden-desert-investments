'use client';

import { useState } from 'react';
import { COMPANY } from '@/lib/site';

const interests = [
  'Investing with Golden Desert',
  'Residential property',
  'Build or renovate project',
  'SPV structuring',
  'Partnering on a deal',
  'Press or other',
];

const field = 'w-full border border-line bg-white px-4 py-3 text-[15px] focus:outline-none focus:border-ink transition-colors';

// The site has no mail server, so the form opens the visitor's email app
// with the enquiry filled in, addressed to the company inbox.
export default function EnquiryForm() {
  const [f, setF] = useState({ name: '', email: '', phone: '', interest: interests[0], message: '' });
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setF({ ...f, [k]: e.target.value });

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = `Website enquiry: ${f.interest}`;
    const lines = [`Name: ${f.name}`, `Email: ${f.email}`];
    if (f.phone) lines.push(`Phone: ${f.phone}`);
    lines.push(`Interest: ${f.interest}`, '', f.message);
    const body = lines.join('\n');
    window.location.href = `mailto:${COMPANY.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <form onSubmit={submit} className="space-y-5">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <label className="block">
          <span className="block text-sm mb-1.5">Name</span>
          <input required value={f.name} onChange={set('name')} className={field} autoComplete="name" />
        </label>
        <label className="block">
          <span className="block text-sm mb-1.5">Email</span>
          <input required type="email" value={f.email} onChange={set('email')} className={field} autoComplete="email" />
        </label>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <label className="block">
          <span className="block text-sm mb-1.5">Phone <span className="text-ink-soft">(optional)</span></span>
          <input type="tel" value={f.phone} onChange={set('phone')} className={field} autoComplete="tel" />
        </label>
        <label className="block">
          <span className="block text-sm mb-1.5">What is it about?</span>
          <select value={f.interest} onChange={set('interest')} className={field}>
            {interests.map((i) => <option key={i}>{i}</option>)}
          </select>
        </label>
      </div>
      <label className="block">
        <span className="block text-sm mb-1.5">Message</span>
        <textarea required rows={6} value={f.message} onChange={set('message')} className={`${field} resize-y`} />
      </label>
      <button type="submit" className="bg-navy text-white hover:bg-navy-deep px-8 py-3.5 text-[15px] transition-colors">
        Write the email
      </button>
      <p className="text-sm text-ink-soft">
        This opens your email app with your message ready to send to {COMPANY.email}. We only use your details to reply to you.
      </p>
    </form>
  );
}
