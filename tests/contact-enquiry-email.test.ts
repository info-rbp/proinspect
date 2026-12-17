import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { contactEnquiryMail } from '../packages/marketing/enquiry-notification.ts';

const input = {
  requestKey: '12345678-1234-4234-8234-123456789abc',
  name: 'Sample Customer',
  email: 'sample@example.com',
  phone: '0400 123 456',
  organisation: 'Example Property Group',
  suburb: '',
  postcode: '',
  kind: 'portfolio' as const,
  category: 'maintenance' as const,
  serviceId: 'routine-inspection',
  message: 'Please arrange an inspection.\nThe owner is available next week.',
  consent: true as const,
};

test('contact notification includes the complete enquiry and can be replied to directly', () => {
  const job = contactEnquiryMail(input, 'ENQ-EXAMPLE1234', 'info@proinspect.systems', 'Routine Inspection');
  assert.equal(job.to, 'info@proinspect.systems');
  assert.equal(job.replyTo, 'sample@example.com');
  assert.equal(job.href, undefined);
  assert.match(job.subject, /Sample Customer/);
  assert.equal(job.facts?.['Email address'], 'sample@example.com');
  assert.equal(job.facts?.['Phone number'], '0400 123 456');
  assert.equal(job.facts?.Organisation, 'Example Property Group');
  assert.equal(job.facts?.['Enquiry about'], 'Maintenance or property care');
  assert.equal(job.facts?.['Requested service'], 'Routine Inspection');
  assert.equal(job.facts?.['Customer message'], input.message);
  assert.match(job.body, /Reply to this email/);
});

test('notification handles optional fields and removes newline characters from subject', () => {
  const job = contactEnquiryMail({
    ...input, name: 'Sample\r\nCustomer', phone: '', organisation: '',
    serviceId: undefined, category: 'other',
  }, 'ENQ-OTHER', 'info@proinspect.systems');
  assert.equal(job.subject.includes('\n'), false);
  assert.equal(job.subject.includes('\r'), false);
  assert.equal(job.facts?.['Phone number'], 'Not supplied');
  assert.equal(job.facts?.['Organisation'], 'Not supplied');
  assert.equal(job.facts?.['Requested service'], undefined);
  assert.equal(job.facts?.['Enquiry about'], 'Another requirement');
});

test('success confirmation no longer advertises an Explore Services action', () => {
  const contact = readFileSync('apps/marketing/app/routes/contact.tsx', 'utf8');
  assert.doesNotMatch(contact, /to="\/services">Explore services<\/Link>/);
  assert.match(contact, /Your enquiry has been received/);
});

test('notification renderer preserves line breaks and the sender reply-to header', () => {
  const source = readFileSync('packages/notifications/server.ts', 'utf8');
  assert.match(source, /white-space:pre-wrap/);
  assert.match(source, /reply_to: payload.replyTo/);
});
