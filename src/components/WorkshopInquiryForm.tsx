import { useEffect, useState, type FormEvent } from 'react';
import { Check, Copy, Mail, Trash2 } from 'lucide-react';
import { SITE_META } from '../data/siteContent';
import {
  INQUIRY_STORAGE_KEY,
  buildMailtoHref,
  createEmptyInquiry,
  createSavedInquiry,
  formatInquirySummary,
  parseSavedInquiries,
  validateInquiry,
  type InquiryErrors,
  type InquiryFormValues,
  type InquiryIntent,
  type SavedInquiry,
} from '../utils/inquiry';

interface WorkshopInquiryFormProps {
  defaultIntent?: InquiryIntent;
  showIntentTabs?: boolean;
  compact?: boolean;
  showSavedHistory?: boolean;
}

const INTENT_LABELS: Array<{ id: InquiryIntent; label: string }> = [
  { id: 'host', label: 'Host a workshop' },
  { id: 'chapter', label: 'Start / join chapter' },
  { id: 'general', label: 'General note' },
];

export function WorkshopInquiryForm({
  defaultIntent = 'host',
  showIntentTabs = true,
  compact = false,
  showSavedHistory = true,
}: WorkshopInquiryFormProps) {
  const [values, setValues] = useState<InquiryFormValues>(() =>
    createEmptyInquiry(defaultIntent),
  );
  const [errors, setErrors] = useState<InquiryErrors>({});
  const [submittedRecord, setSubmittedRecord] = useState<SavedInquiry | null>(null);
  const [savedInquiries, setSavedInquiries] = useState<SavedInquiry[]>([]);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setValues((prev) => ({
      ...prev,
      intent: defaultIntent,
      topic:
        prev.topic ||
        (defaultIntent === 'chapter'
          ? 'Start a local chapter'
          : 'Beginner coding workshop'),
    }));
  }, [defaultIntent]);

  useEffect(() => {
    try {
      const stored = parseSavedInquiries(
        window.localStorage.getItem(INQUIRY_STORAGE_KEY),
      );
      setSavedInquiries(stored);
    } catch {
      // Ignore storage access issues
    }
  }, []);

  const persistList = (nextList: SavedInquiry[]) => {
    setSavedInquiries(nextList);
    try {
      window.localStorage.setItem(INQUIRY_STORAGE_KEY, JSON.stringify(nextList));
    } catch {
      // Ignore storage quota errors
    }
  };

  const handleField = <K extends keyof InquiryFormValues>(
    field: K,
    nextVal: InquiryFormValues[K],
  ) => {
    setValues((prev) => ({ ...prev, [field]: nextVal }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nextErrors = validateInquiry(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    const record = createSavedInquiry(values);
    const updated = [record, ...savedInquiries].slice(0, 8);
    persistList(updated);
    setSubmittedRecord(record);
    setCopied(false);
  };

  const handleCopySummary = async (record: SavedInquiry) => {
    const text = formatInquirySummary(record);
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard API may be unavailable
    }
  };

  const handleDeleteSaved = (id: string) => {
    persistList(savedInquiries.filter((item) => item.id !== id));
  };

  const resetForAnother = () => {
    setSubmittedRecord(null);
    setValues(createEmptyInquiry(values.intent));
    setErrors({});
    setCopied(false);
  };

  const inputClass = (hasError: boolean) =>
    `w-full rounded-lg border bg-obsidian/90 px-4 py-3 text-[15px] text-ivory placeholder:text-ash-soft transition-colors focus:outline-none focus:ring-2 focus:ring-lime/35 ${
      hasError
        ? 'border-[#ff7b6b] focus:border-[#ff7b6b]'
        : 'border-ivory/18 focus:border-lime'
    }`;

  if (submittedRecord) {
    const mailtoHref = buildMailtoHref(submittedRecord, SITE_META.globalEmail);
    return (
      <div
        className="rounded-2xl border border-lime/40 bg-lime/[0.08] p-6 md:p-8 space-y-5"
        role="status"
        aria-live="polite"
      >
        <div className="space-y-2">
          <p className="inline-flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-lime">
            <Check className="h-4 w-4" aria-hidden="true" />
            <span>Inquiry saved on this device</span>
          </p>
          <h3 className="font-editorial text-[28px] md:text-[32px] leading-tight text-ivory">
            Ready to send to the{' '}
            <em className="font-editorial-italic text-lime">global team</em>
          </h3>
          <p className="text-[14.5px] leading-relaxed text-ash">
            Because CodeWithPurpose Ethiopia currently routes inquiries through
            the global organization email (
            <strong className="font-medium text-ivory">{SITE_META.globalEmail}</strong>
            ), this draft is saved locally in your browser. Click below to open
            it pre-filled in your email app or copy the text.
          </p>
        </div>

        <pre className="whitespace-pre-wrap rounded-lg border border-ivory/15 bg-obsidian p-4 font-mono text-[12px] leading-relaxed text-ivory/90 overflow-x-auto">
          {formatInquirySummary(submittedRecord)}
        </pre>

        <div className="flex flex-wrap items-center gap-3">
          <a
            href={mailtoHref}
            data-cursor="EMAIL"
            className="inline-flex items-center gap-2 rounded-full bg-lime px-5 py-3 text-[14.5px] font-semibold text-obsidian hover:bg-lime-hover transition-colors whitespace-nowrap"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            <span>Open in email app</span>
          </a>
          <button
            type="button"
            onClick={() => handleCopySummary(submittedRecord)}
            className="inline-flex items-center gap-2 rounded-full border border-ivory/25 bg-obsidian px-5 py-3 text-[14.5px] font-medium text-ivory hover:border-gold/60 cursor-pointer transition-colors whitespace-nowrap"
          >
            {copied ? (
              <>
                <Check className="h-4 w-4 text-lime" aria-hidden="true" />
                <span>Copied</span>
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" aria-hidden="true" />
                <span>Copy summary</span>
              </>
            )}
          </button>
          <button
            type="button"
            onClick={resetForAnother}
            className="px-3 py-2 text-[14px] font-medium text-lime underline underline-offset-4 hover:text-lime-hover cursor-pointer"
          >
            Write another inquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <form
        onSubmit={handleSubmit}
        noValidate
        className={`glass-studio rounded-2xl ${
          compact ? 'p-5 md:p-7' : 'p-6 md:p-9'
        } space-y-5`}
      >
        {showIntentTabs && (
          <div
            role="tablist"
            aria-label="Inquiry type"
            className="flex flex-wrap gap-2 pb-1"
          >
            {INTENT_LABELS.map((tab) => {
              const active = values.intent === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleField('intent', tab.id)}
                  className={`rounded-full px-4 py-2 font-mono text-[11px] font-medium uppercase tracking-[0.1em] transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-lime text-obsidian border border-lime font-semibold'
                      : 'border border-ivory/20 text-ash hover:text-ivory hover:border-gold/55'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label
              htmlFor="cwp-name"
              className="block font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-ivory/75"
            >
              Full name *
            </label>
            <input
              id="cwp-name"
              name="name"
              type="text"
              value={values.name}
              onChange={(e) => handleField('name', e.target.value)}
              placeholder="Your name"
              autoComplete="name"
              className={inputClass(Boolean(errors.name))}
            />
            {errors.name && (
              <p className="text-[12.5px] text-[#ff8a7a]" role="alert">
                {errors.name}
              </p>
            )}
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="cwp-email"
              className="block font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-ivory/75"
            >
              Email address *
            </label>
            <input
              id="cwp-email"
              name="email"
              type="email"
              value={values.email}
              onChange={(e) => handleField('email', e.target.value)}
              placeholder="you@example.com"
              autoComplete="email"
              className={inputClass(Boolean(errors.email))}
            />
            {errors.email && (
              <p className="text-[12.5px] text-[#ff8a7a]" role="alert">
                {errors.email}
              </p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label
              htmlFor="cwp-org"
              className="block font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-ivory/75"
            >
              {values.intent === 'general'
                ? 'School / club (optional)'
                : 'School, university, or club *'}
            </label>
            <input
              id="cwp-org"
              name="organization"
              type="text"
              value={values.organization}
              onChange={(e) => handleField('organization', e.target.value)}
              placeholder="e.g., High school CS club or university"
              className={inputClass(Boolean(errors.organization))}
            />
            {errors.organization && (
              <p className="text-[12.5px] text-[#ff8a7a]" role="alert">
                {errors.organization}
              </p>
            )}
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="cwp-city"
              className="block font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-ivory/75"
            >
              City or region *
            </label>
            <input
              id="cwp-city"
              name="city"
              type="text"
              value={values.city}
              onChange={(e) => handleField('city', e.target.value)}
              placeholder="e.g., Addis Ababa, Bahir Dar, Hawassa"
              className={inputClass(Boolean(errors.city))}
            />
            {errors.city && (
              <p className="text-[12.5px] text-[#ff8a7a]" role="alert">
                {errors.city}
              </p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label
              htmlFor="cwp-topic"
              className="block font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-ivory/75"
            >
              Workshop focus
            </label>
            <select
              id="cwp-topic"
              name="topic"
              value={values.topic}
              onChange={(e) => handleField('topic', e.target.value)}
              className={inputClass(false)}
            >
              <option value="Beginner coding workshop">Beginner coding workshop</option>
              <option value="Python for beginners">Python for beginners</option>
              <option value="Vibecoding & AI tools">Vibecoding &amp; AI tools</option>
              <option value="Web development basics">Web development basics</option>
              <option value="Start a local chapter">Start a local chapter</option>
              <option value="General question">General question</option>
            </select>
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="cwp-count"
              className="block font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-ivory/75"
            >
              Expected students (optional)
            </label>
            <input
              id="cwp-count"
              name="estimatedStudents"
              type="number"
              min={1}
              max={2000}
              inputMode="numeric"
              value={values.estimatedStudents}
              onChange={(e) => handleField('estimatedStudents', e.target.value)}
              placeholder="e.g., 30"
              className={`${inputClass(Boolean(errors.estimatedStudents))} tabular-nums`}
            />
            {errors.estimatedStudents && (
              <p className="text-[12.5px] text-[#ff8a7a]" role="alert">
                {errors.estimatedStudents}
              </p>
            )}
          </div>
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="cwp-message"
            className="block font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-ivory/75"
          >
            What would your students like to learn? *
          </label>
          <textarea
            id="cwp-message"
            name="message"
            rows={compact ? 3 : 4}
            value={values.message}
            onChange={(e) => handleField('message', e.target.value)}
            placeholder="Share timing ideas, available laptops/space, or how you would like to get involved."
            className={inputClass(Boolean(errors.message))}
          />
          {errors.message && (
            <p className="text-[12.5px] text-[#ff8a7a]" role="alert">
              {errors.message}
            </p>
          )}
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pt-1">
          <button
            type="submit"
            data-cursor="GO"
            className="inline-flex items-center justify-center rounded-full bg-lime px-7 py-3.5 text-[15px] font-semibold text-obsidian border border-lime hover:bg-lime-hover transition-colors shadow-[0_10px_28px_-10px_rgba(200,255,46,0.4)] cursor-pointer whitespace-nowrap"
          >
            {values.intent === 'chapter'
              ? 'Prepare chapter inquiry'
              : values.intent === 'general'
                ? 'Prepare message'
                : 'Request a workshop'}
          </button>

          <p className="text-[12.5px] text-ash max-w-xs sm:text-right leading-snug">
            Prepares an email addressed to the global team ({SITE_META.globalEmail}).
          </p>
        </div>
      </form>

      {showSavedHistory && savedInquiries.length > 0 && (
        <div className="space-y-3 pt-2 border-t border-ivory/15 border-dashed">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-gold">
            Saved inquiries on this browser ({savedInquiries.length})
          </p>
          <ul className="divide-y divide-ivory/12 border-y border-ivory/12">
            {savedInquiries.map((item) => (
              <li
                key={item.id}
                className="flex items-start justify-between gap-4 py-3.5"
              >
                <div className="min-w-0 space-y-0.5">
                  <p className="text-[14.5px] font-medium text-ivory truncate">
                    {item.organization || item.city} — {item.topic}
                  </p>
                  <p className="text-[12.5px] text-ash">
                    {item.name} · {item.city} ·{' '}
                    {new Date(item.submittedAt).toLocaleDateString()}
                  </p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <a
                    href={buildMailtoHref(item, SITE_META.globalEmail)}
                    data-cursor="EMAIL"
                    className="rounded-full border border-lime/40 px-3 py-1.5 font-mono text-[10.5px] uppercase tracking-[0.1em] text-lime hover:bg-lime hover:text-obsidian transition-colors whitespace-nowrap"
                  >
                    Email
                  </a>
                  <button
                    type="button"
                    onClick={() => handleDeleteSaved(item.id)}
                    aria-label={`Remove saved inquiry for ${item.organization || item.city}`}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full text-ash hover:text-[#ff8a7a] hover:bg-ivory/5 cursor-pointer transition-colors"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
