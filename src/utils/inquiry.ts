export type InquiryIntent = 'host' | 'chapter' | 'general';

export interface InquiryFormValues {
  intent: InquiryIntent;
  name: string;
  email: string;
  organization: string;
  city: string;
  topic: string;
  estimatedStudents: string;
  message: string;
}

export interface SavedInquiry extends InquiryFormValues {
  id: string;
  submittedAt: string;
}

export type InquiryErrors = Partial<Record<keyof InquiryFormValues, string>>;

export const INQUIRY_STORAGE_KEY = 'cwp_ethiopia_inquiries_v1';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function createEmptyInquiry(intent: InquiryIntent = 'host'): InquiryFormValues {
  return {
    intent,
    name: '',
    email: '',
    organization: '',
    city: '',
    topic: intent === 'chapter' ? 'Start a local chapter' : 'Beginner coding workshop',
    estimatedStudents: '',
    message: '',
  };
}

export function validateInquiry(values: InquiryFormValues): InquiryErrors {
  const errors: InquiryErrors = {};

  if (!values.name.trim() || values.name.trim().length < 2) {
    errors.name = 'Please enter your full name.';
  }

  if (!values.email.trim()) {
    errors.email = 'Please enter your email address.';
  } else if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!values.city.trim()) {
    errors.city = 'Please enter your city or region in Ethiopia.';
  }

  if (values.intent === 'host' && !values.organization.trim()) {
    errors.organization = 'Please enter the school, university, or community center name.';
  }

  if (values.intent === 'chapter' && !values.organization.trim()) {
    errors.organization = 'Please enter your school, university, or club name.';
  }

  if (values.estimatedStudents.trim()) {
    const count = Number(values.estimatedStudents.trim());
    if (!Number.isInteger(count) || count < 1 || count > 2000) {
      errors.estimatedStudents = 'Enter a whole number between 1 and 2000.';
    }
  }

  if (!values.message.trim() || values.message.trim().length < 10) {
    errors.message = 'Please share a short note (at least 10 characters).';
  }

  return errors;
}

export function formatInquirySummary(values: InquiryFormValues): string {
  const labelMap: Record<InquiryIntent, string> = {
    host: 'Workshop Hosting Request',
    chapter: 'Chapter Interest',
    general: 'General Inquiry',
  };

  const lines = [
    `CodeWithPurpose Ethiopia — ${labelMap[values.intent]}`,
    `Name: ${values.name.trim()}`,
    `Email: ${values.email.trim()}`,
    values.organization.trim() ? `School / Organization: ${values.organization.trim()}` : '',
    `City / Region: ${values.city.trim()}`,
    values.topic.trim() ? `Focus: ${values.topic.trim()}` : '',
    values.estimatedStudents.trim() ? `Estimated Students: ${values.estimatedStudents.trim()}` : '',
    '',
    'Message:',
    values.message.trim(),
  ].filter((line, index, arr) => line !== '' || (index > 0 && arr[index - 1] !== ''));

  return lines.join('\n');
}

export function buildMailtoHref(values: InquiryFormValues, recipientEmail: string): string {
  const subjectPrefix: Record<InquiryIntent, string> = {
    host: '[Ethiopia Workshop Request]',
    chapter: '[Ethiopia Chapter Interest]',
    general: '[Ethiopia Inquiry]',
  };
  const org = values.organization.trim() || values.city.trim() || 'Ethiopia';
  const subject = `${subjectPrefix[values.intent]} ${org}`;
  const body = formatInquirySummary(values);

  return `mailto:${recipientEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function parseSavedInquiries(raw: string | null): SavedInquiry[] {
  if (!raw) return [];
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((item): item is SavedInquiry => {
      if (!item || typeof item !== 'object') return false;
      const candidate = item as Record<string, unknown>;
      return (
        typeof candidate.id === 'string' &&
        typeof candidate.name === 'string' &&
        typeof candidate.email === 'string' &&
        typeof candidate.city === 'string' &&
        typeof candidate.message === 'string' &&
        typeof candidate.submittedAt === 'string' &&
        (candidate.intent === 'host' ||
          candidate.intent === 'chapter' ||
          candidate.intent === 'general')
      );
    });
  } catch {
    return [];
  }
}

export function createSavedInquiry(values: InquiryFormValues, now = new Date()): SavedInquiry {
  return {
    ...values,
    name: values.name.trim(),
    email: values.email.trim(),
    organization: values.organization.trim(),
    city: values.city.trim(),
    topic: values.topic.trim(),
    estimatedStudents: values.estimatedStudents.trim(),
    message: values.message.trim(),
    id: `inq_${now.getTime().toString(36)}_${Math.random().toString(36).slice(2, 6)}`,
    submittedAt: now.toISOString(),
  };
}
