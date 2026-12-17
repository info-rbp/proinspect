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
  assert.equal(job.facts?.['Enquiry about'], 'Maintenance');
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
  assert.equal(job.facts?.['Enquiry about'], 'Other');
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

test('the contact form offers exactly eight customer-facing categories and no service field', () => {
  const contact = readFileSync('apps/marketing/app/routes/contact.tsx', 'utf8');
  const select = contact.match(/<Field label="What would you like to discuss\?" name="category">([\s\S]*?)<\/Field>/)?.[1];
  assert.ok(select, 'category selector is present');
  const values = [...select.matchAll(/<option value="([^"]+)"[^>]*>([^<]+)<\/option>/g)].map((m) => ({ value: m[1], label: m[2] }));
  assert.deepEqual(values, [
    {value:'',label:'Select a topic'},
    {value:'residential',label:'Residential Property Services'},
    {value:'commercial',label:'Commercial Property Services'},
    {value:'co-spaces',label:'Co-Spaces'},
    {value:'maintenance',label:'Maintenance'},
    {value:'construction',label:'Construction'},
    {value:'leasing',label:'Leasing'},
    {value:'subscription',label:'Subscriptions'},
    {value:'other',label:'Other'},
  ]);
  assert.doesNotMatch(contact, /<Field label="Service \(optional\)"/);
  assert.doesNotMatch(contact, /<select name="serviceId"/);
  assert.match(contact, /serviceId:undefined/);
});

test('every new contact category is accepted by enquiry validation and labelled for notification', async () => {
  const { enquirySchema } = await import('../packages/marketing/enquiry.ts');
  const keys = ['residential','commercial','co-spaces','maintenance','construction','leasing','subscription','other'] as const;
  const labels = ['Residential Property Services','Commercial Property Services','Co-Spaces','Maintenance','Construction','Leasing','Subscriptions','Other'];
  for (let i=0;i<keys.length;i++) {
    const result=enquirySchema.safeParse({...input,category:keys[i],serviceId:undefined});
    assert.equal(result.success,true,keys[i]);
    if (result.success) assert.equal(contactEnquiryMail(result.data,'ENQ-EXAMPLE','info@proinspect.systems').facts?.['Enquiry about'],labels[i]);
  }
});
