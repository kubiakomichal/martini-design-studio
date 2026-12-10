'use client';

import Link from 'next/link';
import { useEffect, useId, useRef, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { site } from '@/lib/site';

/**
 * Project enquiry form.
 *
 * Sends multipart/form-data (all fields + files under "attachments") with a
 * POST to NEXT_PUBLIC_CONTACT_ENDPOINT. Works with a custom API or a form
 * service (e.g. Formspree, Basin, Getform). Any 2xx response counts as sent.
 * Without an endpoint the form never pretends to send: it shows an error with
 * the studio's direct contact details instead.
 */

const PACKAGES = [
  { value: 'full', label: 'Full Interior Design', note: 'All five stages' },
  { value: 'essential', label: 'Essential Design', note: 'Layout & technical' },
  { value: 'unsure', label: 'Not sure yet', note: 'Help me choose' },
] as const;
type PackageValue = (typeof PACKAGES)[number]['value'];

const PROPERTY_TYPES = ['House', 'Apartment', 'Single room', 'Commercial / service space', 'Other'];

const ACCEPT = '.pdf,.jpg,.jpeg,.png,.webp,.heic,.heif,application/pdf,image/jpeg,image/png,image/webp,image/heic,image/heif';
const ALLOWED = /\.(pdf|jpe?g|png|webp|heic|heif)$/i;
const MAX_FILE = 10 * 1024 * 1024;
const MAX_TOTAL = 25 * 1024 * 1024;
const MAX_FILES = 10;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

type Status = 'idle' | 'sending' | 'sent' | 'error';
type Errors = Partial<Record<'name' | 'email' | 'message' | 'files', string>>;

function fmtSize(b: number) {
  return b < 1024 * 1024 ? `${Math.max(1, Math.round(b / 1024))} KB` : `${(b / 1024 / 1024).toFixed(1)} MB`;
}

export function ContactForm() {
  const params = useSearchParams();
  const initialPkg = (PACKAGES.find((p) => p.value === params.get('package'))?.value ?? 'full') as PackageValue;
  const uid = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const resultRef = useRef<HTMLDivElement>(null);

  const [pkg, setPkg] = useState<PackageValue>(initialPkg);
  const [files, setFiles] = useState<File[]>([]);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>('idle');
  const [serverError, setServerError] = useState<'not-configured' | 'failed' | null>(null);
  const [dragOver, setDragOver] = useState(false);

  useEffect(() => setPkg(initialPkg), [initialPkg]);

  useEffect(() => {
    if (status === 'sent') resultRef.current?.focus();
  }, [status]);

  const addFiles = (list: FileList | File[]) => {
    const incoming = Array.from(list);
    const rejected = incoming.filter((f) => !ALLOWED.test(f.name) || f.size > MAX_FILE);
    const accepted = incoming.filter((f) => !rejected.includes(f));
    let next = [...files];
    for (const f of accepted) if (!next.some((x) => x.name === f.name && x.size === f.size)) next.push(f);
    let err: string | undefined;
    if (rejected.length) err = `${rejected.map((f) => f.name).join(', ')} — only PDF, JPG, PNG, WEBP or HEIC files up to 10 MB.`;
    if (next.length > MAX_FILES) {
      next = next.slice(0, MAX_FILES);
      err = `You can attach up to ${MAX_FILES} files.`;
    }
    if (next.reduce((s, f) => s + f.size, 0) > MAX_TOTAL) {
      err = 'Attachments can be up to 25 MB in total. Please remove a file or send larger plans by email.';
      next = files;
    }
    setFiles(next);
    setErrors((e) => ({ ...e, files: err }));
  };

  const validate = (fd: FormData): Errors => {
    const e: Errors = {};
    if (!String(fd.get('name') ?? '').trim()) e.name = 'Please tell me your name.';
    const email = String(fd.get('email') ?? '').trim();
    if (!email) e.email = 'Please add your email address so I can reply.';
    else if (!EMAIL.test(email)) e.email = 'Please check your email address — it looks incomplete.';
    if (!String(fd.get('message') ?? '').trim()) e.message = 'Please write a few words about your project.';
    return e;
  };

  const validateField = (name: keyof Errors, value: string) => {
    if (!errors[name]) return;
    const fd = new FormData();
    fd.set(name, value);
    const all = validate(fd);
    setErrors((e) => ({ ...e, [name]: all[name] }));
  };

  const onSubmit = async (ev: React.FormEvent<HTMLFormElement>) => {
    ev.preventDefault();
    const form = ev.currentTarget;
    const fd = new FormData(form);
    const errs = validate(fd);
    setErrors((e) => ({ ...errs, files: e.files }));
    setServerError(null);
    const firstInvalid = (['name', 'email', 'message'] as const).find((k) => errs[k]);
    if (firstInvalid) {
      form.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
      return;
    }

    fd.delete('attachments');
    files.forEach((f) => fd.append('attachments', f, f.name));
    fd.set('package', PACKAGES.find((p) => p.value === pkg)?.label ?? pkg);
    fd.set('_subject', `New project enquiry — ${fd.get('name')}`);

    setStatus('sending');
    if (!site.contactEndpoint) {
      // No backend configured yet — never pretend the message was sent.
      await new Promise((r) => setTimeout(r, 400));
      setServerError('not-configured');
      setStatus('error');
      return;
    }
    try {
      const res = await fetch(site.contactEndpoint, { method: 'POST', body: fd, headers: { Accept: 'application/json' } });
      if (!res.ok) throw new Error(String(res.status));
      setStatus('sent');
      form.reset();
      setFiles([]);
    } catch {
      setServerError('failed');
      setStatus('error');
    }
  };

  const reset = () => {
    setStatus('idle');
    setServerError(null);
    setErrors({});
    setPkg('full');
  };

  if (status === 'sent') {
    return (
      <div className="ok" role="status" tabIndex={-1} ref={resultRef}>
        <svg width="56" height="56" viewBox="0 0 56 56" aria-hidden="true">
          <circle cx="28" cy="28" r="27" fill="none" stroke="#2A2927" strokeWidth="1.5" />
          <path d="M17 29 L25 37 L40 21" fill="none" stroke="#2A2927" strokeWidth="1.5" />
        </svg>
        <p className="display">Thank you — your message is on its way.</p>
        <p style={{ fontSize: 16, lineHeight: 1.7, maxWidth: 440 }}>
          I&apos;ll get back to you within {site.responseTime}. In the meantime, you can see what happens at each stage of the design process.
        </p>
        <div className="actions">
          <Link href="/process/" className="ln">
            The design process
          </Link>
          <button type="button" onClick={reset}>
            Send another message
          </button>
        </div>
      </div>
    );
  }

  const sending = status === 'sending';
  const id = (n: string) => `${uid}-${n}`;
  const describe = (n: keyof Errors) => (errors[n] ? id(`${n}-err`) : undefined);

  return (
    <form ref={formRef} className="form" aria-label="Project enquiry" noValidate onSubmit={onSubmit} aria-busy={sending}>
      <div className="two">
        <div className={`fld ${errors.name ? 'has-error' : ''}`}>
          <label htmlFor={id('name')}>Name</label>
          <input
            id={id('name')} name="name" className="in" type="text" autoComplete="name" placeholder="Your name"
            required aria-required="true" aria-invalid={!!errors.name} aria-describedby={describe('name')} disabled={sending}
            onBlur={(e) => validateField('name', e.target.value)}
            onChange={(e) => validateField('name', e.target.value)}
          />
          {errors.name && <p className="err" id={id('name-err')}>{errors.name}</p>}
        </div>
        <div className={`fld ${errors.email ? 'has-error' : ''}`}>
          <label htmlFor={id('email')}>Email address</label>
          <input
            id={id('email')} name="email" className="in" type="email" autoComplete="email" inputMode="email" placeholder="you@example.com"
            required aria-required="true" aria-invalid={!!errors.email} aria-describedby={describe('email')} disabled={sending}
            onBlur={(e) => validateField('email', e.target.value)}
            onChange={(e) => validateField('email', e.target.value)}
          />
          {errors.email && <p className="err" id={id('email-err')}>{errors.email}</p>}
        </div>
        <div className="fld">
          <label htmlFor={id('phone')}>
            Phone <em>(optional)</em>
          </label>
          <input id={id('phone')} name="phone" className="in" type="tel" autoComplete="tel" placeholder="+48" disabled={sending} />
        </div>
        <div className="fld">
          <label htmlFor={id('location')}>Project location</label>
          <input id={id('location')} name="location" className="in" type="text" autoComplete="address-level2" placeholder="City, country" disabled={sending} />
        </div>
        <div className="fld">
          <label htmlFor={id('type')}>Type of property</label>
          <select id={id('type')} name="propertyType" className="in" defaultValue="" disabled={sending}>
            <option value="" disabled>
              Choose…
            </option>
            {PROPERTY_TYPES.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </div>
        <div className="fld">
          <label htmlFor={id('size')}>Approximate size</label>
          <input id={id('size')} name="size" className="in" type="text" placeholder="e.g. 85 m²" disabled={sending} />
        </div>
      </div>

      <fieldset className="fld" disabled={sending}>
        <legend>Preferred design package</legend>
        <div className="rcs">
          {PACKAGES.map((p) => (
            <label className="rc" key={p.value}>
              <input type="radio" name="packageChoice" value={p.value} checked={pkg === p.value} onChange={() => setPkg(p.value)} />
              <b>{p.label}</b>
              <small>{p.note}</small>
            </label>
          ))}
        </div>
      </fieldset>

      <div className={`fld ${errors.message ? 'has-error' : ''}`}>
        <label htmlFor={id('message')}>Your project</label>
        <textarea
          id={id('message')} name="message" className="in" rows={5}
          placeholder="Who will live here, what's not working today, what you dream of…"
          required aria-required="true" aria-invalid={!!errors.message} aria-describedby={describe('message')} disabled={sending}
          onBlur={(e) => validateField('message', e.target.value)}
            onChange={(e) => validateField('message', e.target.value)}
        />
        {errors.message && <p className="err" id={id('message-err')}>{errors.message}</p>}
      </div>

      <div className={`fld ${errors.files ? 'has-error' : ''}`}>
        <span className="label" id={id('files-label')}>
          Floor plan &amp; inspiration
        </span>
        <input
          ref={fileRef} id={id('files')} name="attachments" type="file" multiple accept={ACCEPT}
          className="sr-only file-input" aria-labelledby={id('files-label')} aria-describedby={`${id('files-hint')} ${describe('files') ?? ''}`}
          disabled={sending}
          onChange={(e) => {
            if (e.target.files) addFiles(e.target.files);
            e.target.value = '';
          }}
        />
        <label
          htmlFor={id('files')}
          className={`drop ${dragOver ? 'is-over' : ''}`}
          onDragOver={(e) => {
            e.preventDefault();
            setDragOver(true);
          }}
          onDragLeave={() => setDragOver(false)}
          onDrop={(e) => {
            e.preventDefault();
            setDragOver(false);
            if (!sending && e.dataTransfer.files.length) addFiles(e.dataTransfer.files);
          }}
        >
          <svg width="40" height="40" viewBox="0 0 40 40" aria-hidden="true" style={{ flexShrink: 0 }}>
            <g fill="none" stroke="#2A2927" strokeWidth="1.5" strokeLinecap="round">
              <path d="M20 27 V9 M13 16 L20 9 L27 16" />
              <path d="M8 25 V31 H32 V25" />
            </g>
          </svg>
          <span style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
            <span style={{ fontSize: 15, fontWeight: 600 }}>
              Drop files here or <u>browse</u>
            </span>
            <span id={id('files-hint')} style={{ fontSize: 13, color: 'var(--ink-muted)' }}>
              Plans, sketches, photos, inspiration — PDF, JPG, PNG, WEBP or HEIC, up to 10 MB each
            </span>
          </span>
        </label>
        {files.length > 0 && (
          <ul className="files" aria-label="Attached files">
            {files.map((f, i) => (
              <li key={`${f.name}-${i}`}>
                <span className="name">{f.name}</span>
                <span className="size">{fmtSize(f.size)}</span>
                <button type="button" aria-label={`Remove ${f.name}`} disabled={sending} onClick={() => {
                    setFiles(files.filter((_, k) => k !== i));
                    setErrors((e) => ({ ...e, files: undefined }));
                  }}>
                  ✕
                </button>
              </li>
            ))}
          </ul>
        )}
        {errors.files && (
          <p className="err" id={id('files-err')} role="alert">
            {errors.files}
          </p>
        )}
      </div>

      <p style={{ fontSize: 14, lineHeight: 1.7, color: 'var(--ink-body)' }}>
        The more you tell me, the easier it is to prepare an initial assessment of your project. I usually reply within {site.responseTime}.
      </p>

      <div aria-live="polite">
        {status === 'error' && serverError && (
          <div className="alert" role="alert" style={{ marginBottom: 20 }}>
            <strong>Your message has not been sent.</strong>
            {serverError === 'not-configured' ? (
              <span>
                Online enquiries aren&apos;t connected yet. Please get in touch directly: {site.email.label}
                {' · '}
                {site.phone.label}. Your answers are still in the form.
              </span>
            ) : (
              <span>
                Something went wrong on our side. Please try again in a moment, or contact me directly at {site.email.label}. Your answers are
                still in the form.
              </span>
            )}
          </div>
        )}
      </div>

      <button type="submit" className="btn send" disabled={sending}>
        <span>{sending ? 'Sending…' : 'Send enquiry'}</span>
        {sending ? <span className="spinner" aria-hidden="true" /> : <span className="arrow" aria-hidden="true">→</span>}
      </button>
    </form>
  );
}
