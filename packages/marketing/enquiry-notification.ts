import type { EnquiryInput } from './enquiry';
import type { MailJob } from '../notifications/server';

const TOPIC_LABELS: Record<string, string> = {
  service: 'Individual property service',
  portfolio: 'Portfolio or outsourced operations',
  residential: 'Residential Property Services',
  commercial: 'Commercial Property Services',
  'co-living': 'Co-Living support',
  'co-spaces': 'Co-Spaces',
  maintenance: 'Maintenance',
  construction: 'Construction',
  leasing: 'Leasing',
  subscription: 'Subscriptions',
  other: 'Other',
};

/**
 * Send an actionable, self-contained contact enquiry to the operations mailbox.
 * The staff portal is not required to read or reply to the customer.
 * Input is already validated by enquirySchema; renderMail escapes HTML values.
 */
export function contactEnquiryMail(
  enquiry: EnquiryInput,
  reference: string,
  recipient: string,
  serviceName?: string,
): MailJob {
  const category = TOPIC_LABELS[enquiry.category ?? enquiry.kind] ?? 'Property enquiry';
  const nameForSubject = enquiry.name.replace(/[\r\n\x00-\x1f\x7f]+/g, ' ').trim();
  return {
    to: recipient,
    replyTo: enquiry.email,
    subject: `Property enquiry from ${nameForSubject} — ${reference}`,
    heading: 'New website enquiry',
    body: 'A property enquiry was submitted through the ProInspect website. The full message and contact details appear below. Reply to this email to contact the enquirer directly.',
    facts: {
      'Reference': reference,
      'Name': enquiry.name,
      'Email address': enquiry.email,
      'Phone number': enquiry.phone || 'Not supplied',
      'Organisation': enquiry.organisation || 'Not supplied',
      'Enquiry about': category,
      ...(enquiry.serviceId ? { 'Requested service': serviceName || enquiry.serviceId } : {}),
      ...(enquiry.suburb ? { 'Suburb': enquiry.suburb } : {}),
      ...(enquiry.postcode ? { 'Postcode': enquiry.postcode } : {}),
      'Customer message': enquiry.message,
      'Contact consent': 'Provided to respond to this enquiry; not a marketing subscription',
    },
  };
}
