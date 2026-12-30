import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildMailtoHref,
  createEmptyInquiry,
  createSavedInquiry,
  formatInquirySummary,
  parseSavedInquiries,
  validateInquiry,
} from './inquiry';

test('validateInquiry flags missing required fields for workshop host request', () => {
  const errors = validateInquiry(createEmptyInquiry('host'));
  assert.ok(errors.name);
  assert.ok(errors.email);
  assert.ok(errors.city);
  assert.ok(errors.organization);
  assert.ok(errors.message);
});

test('validateInquiry rejects malformed email and out-of-range student count', () => {
  const errors = validateInquiry({
    intent: 'host',
    name: 'Abebe Bekele',
    email: 'not-an-email',
    organization: 'Addis Science Club',
    city: 'Addis Ababa',
    topic: 'Python basics',
    estimatedStudents: '5000',
    message: 'We would love to host an introductory coding session.',
  });
  assert.ok(errors.email);
  assert.ok(errors.estimatedStudents);
  assert.equal(errors.name, undefined);
  assert.equal(errors.city, undefined);
});

test('validateInquiry accepts valid general inquiry without organization', () => {
  const errors = validateInquiry({
    intent: 'general',
    name: 'Selamawit T.',
    email: 'student@example.edu.et',
    organization: '',
    city: 'Bahir Dar',
    topic: 'Volunteering',
    estimatedStudents: '',
    message: 'Interested in learning how to connect with the global team.',
  });
  assert.deepEqual(errors, {});
});

test('buildMailtoHref encodes recipient, subject, and body properly', () => {
  const href = buildMailtoHref(
    {
      intent: 'chapter',
      name: 'Dawit M.',
      email: 'dawit@example.org',
      organization: 'Hawassa Tech Club',
      city: 'Hawassa',
      topic: 'Start a local chapter',
      estimatedStudents: '35',
      message: 'Students at our campus want to organize monthly coding meetups.',
    },
    'team@codewithpurpose.org',
  );
  assert.ok(href.startsWith('mailto:team@codewithpurpose.org?subject='));
  assert.ok(href.includes(encodeURIComponent('Hawassa Tech Club')));
  assert.ok(href.includes(encodeURIComponent('Estimated Students: 35')));
});

test('formatInquirySummary includes clean fields and omits empty optional lines', () => {
  const summary = formatInquirySummary({
    intent: 'general',
    name: 'Hanna',
    email: 'hanna@example.org',
    organization: '',
    city: 'Adama',
    topic: 'General',
    estimatedStudents: '',
    message: 'Hello, asking about free Python courses.',
  });
  assert.ok(summary.includes('Name: Hanna'));
  assert.ok(!summary.includes('School / Organization:'));
  assert.ok(!summary.includes('Estimated Students:'));
});

test('parseSavedInquiries handles corrupted JSON and filters invalid entries', () => {
  assert.deepEqual(parseSavedInquiries('{not-json'), []);
  assert.deepEqual(parseSavedInquiries(null), []);

  const valid = createSavedInquiry(
    {
      intent: 'host',
      name: 'Mekdes',
      email: 'mekdes@example.org',
      organization: 'Mekelle Youth Lab',
      city: 'Mekelle',
      topic: 'Python basics',
      estimatedStudents: '25',
      message: 'Planning a beginner coding afternoon for local students.',
    },
    new Date('2026-12-30T10:00:00.000Z'),
  );
  const parsed = parseSavedInquiries(JSON.stringify([valid, { bad: true }, null]));
  assert.equal(parsed.length, 1);
  assert.equal(parsed[0].id, valid.id);
  assert.equal(parsed[0].submittedAt, '2026-12-30T10:00:00.000Z');
});
