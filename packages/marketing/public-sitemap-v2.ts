/** V2 sitemap transcribed from owner-supplied ProInspect Rebuild - V.2 - Site Map.
 * sourceRef preserves erroneous Forms and Notices numbering; corrected ref is unique.
 * Review pages are NOT approved catalogue offerings or operational entitlements.
 */
export type PageType = 'PT01'|'PT02-A'|'PT02-B'|'PT02-C'|'PT03-A'|'PT03-B'|'PT03-C'|'PT04-A'|'PT04-B'|'PT05-A'|'PT05-B'|'PT05-C'|'PT06-A'|'PT06-B'|'PT06-C'|'PT07-A'|'PT07-B';
export type V2Page = {ref:string;sourceRef?:string;parent:string|null;title:string;type:PageType;path:string;href:string;mode:'existing'|'alias'|'review'};
export const V2_PAGES: readonly V2Page[] = [
  {
    "ref": "1",
    "title": "Home",
    "type": "PT01",
    "parent": null,
    "path": "/",
    "href": "/",
    "mode": "existing"
  },
  {
    "ref": "2",
    "title": "Residential",
    "type": "PT02-A",
    "parent": null,
    "path": "/residential",
    "href": "/residential",
    "mode": "existing"
  },
  {
    "ref": "2.1",
    "title": "ProInspect Residential Offering",
    "type": "PT06-A",
    "parent": "2",
    "path": "/residential/proinspect-residential-offering",
    "href": "/residential-property-support",
    "mode": "existing"
  },
  {
    "ref": "2.2",
    "title": "Property Inspections",
    "type": "PT04-A",
    "parent": "2",
    "path": "/residential/property-inspections",
    "href": "/residential/services/property-inspections",
    "mode": "existing"
  },
  {
    "ref": "2.2.1",
    "title": "Property Condition Report",
    "type": "PT05-A",
    "parent": "2.2",
    "path": "/residential/property-inspections/property-condition-report",
    "href": "/services/property-condition-report",
    "mode": "existing"
  },
  {
    "ref": "2.2.2",
    "title": "Routine Inspections",
    "type": "PT05-A",
    "parent": "2.2",
    "path": "/residential/property-inspections/routine-inspections",
    "href": "/services/routine-inspection",
    "mode": "existing"
  },
  {
    "ref": "2.2.3",
    "title": "Property Inventory Report",
    "type": "PT05-A",
    "parent": "2.2",
    "path": "/residential/property-inspections/property-inventory-report",
    "href": "/residential/property-inspections/property-inventory-report",
    "mode": "review"
  },
  {
    "ref": "2.2.4",
    "title": "Pre-Leasing Condition Inspection",
    "type": "PT05-A",
    "parent": "2.2",
    "path": "/residential/property-inspections/pre-leasing-condition-inspection",
    "href": "/residential/property-inspections/pre-leasing-condition-inspection",
    "mode": "review"
  },
  {
    "ref": "2.2.5",
    "title": "Follow-Up Routine Inspections",
    "type": "PT05-A",
    "parent": "2.2",
    "path": "/residential/property-inspections/follow-up-routine-inspections",
    "href": "/services/follow-up-reinspection",
    "mode": "existing"
  },
  {
    "ref": "2.2.6",
    "title": "Exit Inspection",
    "type": "PT05-A",
    "parent": "2.2",
    "path": "/residential/property-inspections/exit-inspection",
    "href": "/services/final-exit-inspection",
    "mode": "existing"
  },
  {
    "ref": "2.3",
    "title": "Open Homes",
    "type": "PT04-A",
    "parent": "2",
    "path": "/residential/open-homes",
    "href": "/residential/services/open-homes",
    "mode": "existing"
  },
  {
    "ref": "2.3.1",
    "title": "Open Homes",
    "type": "PT05-A",
    "parent": "2.3",
    "path": "/residential/open-homes/open-homes",
    "href": "/residential/open-homes/open-homes",
    "mode": "review"
  },
  {
    "ref": "2.3.2",
    "title": "Private Open Homes",
    "type": "PT05-A",
    "parent": "2.3",
    "path": "/residential/open-homes/private-open-homes",
    "href": "/residential/open-homes/private-open-homes",
    "mode": "review"
  },
  {
    "ref": "2.3.3",
    "title": "Video Walkthrough",
    "type": "PT05-A",
    "parent": "2.3",
    "path": "/residential/open-homes/video-walkthrough",
    "href": "/residential/open-homes/video-walkthrough",
    "mode": "review"
  },
  {
    "ref": "2.3.4",
    "title": "Property Photography",
    "type": "PT05-A",
    "parent": "2.3",
    "path": "/residential/open-homes/property-photography",
    "href": "/residential/open-homes/property-photography",
    "mode": "review"
  },
  {
    "ref": "2.3.5",
    "title": "Vacant Property Checks",
    "type": "PT05-A",
    "parent": "2.3",
    "path": "/residential/open-homes/vacant-property-checks",
    "href": "/residential/open-homes/vacant-property-checks",
    "mode": "review"
  },
  {
    "ref": "2.3.6",
    "title": "Property Marketing",
    "type": "PT05-A",
    "parent": "2.3",
    "path": "/residential/open-homes/property-marketing",
    "href": "/residential/open-homes/property-marketing",
    "mode": "review"
  },
  {
    "ref": "2.4",
    "title": "Leasing Support",
    "type": "PT04-A",
    "parent": "2",
    "path": "/residential/leasing-support",
    "href": "/residential/services/leasing-support",
    "mode": "existing"
  },
  {
    "ref": "2.4.1",
    "title": "Application Support",
    "type": "PT04-A",
    "parent": "2.4",
    "path": "/residential/leasing-support/application-support",
    "href": "/residential/leasing-support/application-support",
    "mode": "review"
  },
  {
    "ref": "2.4.1.1",
    "title": "Application Set-Up and Hosting",
    "type": "PT05-A",
    "parent": "2.4.1",
    "path": "/residential/leasing-support/application-support/application-set-up-and-hosting",
    "href": "/residential/leasing-support/application-support/application-set-up-and-hosting",
    "mode": "review"
  },
  {
    "ref": "2.4.1.2",
    "title": "Tenant Reference Checks",
    "type": "PT05-A",
    "parent": "2.4.1",
    "path": "/residential/leasing-support/application-support/tenant-reference-checks",
    "href": "/residential/leasing-support/application-support/tenant-reference-checks",
    "mode": "review"
  },
  {
    "ref": "2.4.2",
    "title": "Residential Tenancy Agreement",
    "type": "PT05-A",
    "parent": "2.4",
    "path": "/residential/leasing-support/residential-tenancy-agreement",
    "href": "/residential/leasing-support/residential-tenancy-agreement",
    "mode": "review"
  },
  {
    "ref": "2.4.3",
    "title": "Tenant Move-In and Handover Support",
    "type": "PT05-A",
    "parent": "2.4",
    "path": "/residential/leasing-support/tenant-move-in-and-handover-support",
    "href": "/residential/leasing-support/tenant-move-in-and-handover-support",
    "mode": "review"
  },
  {
    "ref": "2.5",
    "title": "Maintenance Management",
    "type": "PT04-A",
    "parent": "2",
    "path": "/residential/maintenance-management",
    "href": "/residential/services/maintenance-management",
    "mode": "existing"
  },
  {
    "ref": "2.5.1",
    "title": "Maintenance Support",
    "type": "PT05-A",
    "parent": "2.5",
    "path": "/residential/maintenance-management/maintenance-support",
    "href": "/services/maintenance-attendance",
    "mode": "existing"
  },
  {
    "ref": "2.5.2",
    "title": "Contractor Attendance",
    "type": "PT05-A",
    "parent": "2.5",
    "path": "/residential/maintenance-management/contractor-attendance",
    "href": "/services/contractor-access-attendance",
    "mode": "existing"
  },
  {
    "ref": "2.5.3",
    "title": "Maintenance Completion Inspection",
    "type": "PT05-A",
    "parent": "2.5",
    "path": "/residential/maintenance-management/maintenance-completion-inspection",
    "href": "/services/completed-works-inspection",
    "mode": "existing"
  },
  {
    "ref": "2.5.4",
    "title": "Insurance Claims Management",
    "type": "PT05-A",
    "parent": "2.5",
    "path": "/residential/maintenance-management/insurance-claims-management",
    "href": "/residential/maintenance-management/insurance-claims-management",
    "mode": "review"
  },
  {
    "ref": "2.5.5",
    "title": "Residential Care Maintenance Support",
    "type": "PT05-A",
    "parent": "2.5",
    "path": "/residential/maintenance-management/residential-care-maintenance-support",
    "href": "/residential/maintenance-management/residential-care-maintenance-support",
    "mode": "review"
  },
  {
    "ref": "2.6",
    "title": "Access Control",
    "type": "PT04-A",
    "parent": "2",
    "path": "/residential/access-control",
    "href": "/residential/services/access-control",
    "mode": "existing"
  },
  {
    "ref": "2.6.1",
    "title": "Offsite Key Storage and Management",
    "type": "PT05-A",
    "parent": "2.6",
    "path": "/residential/access-control/offsite-key-storage-and-management",
    "href": "/residential/access-control/offsite-key-storage-and-management",
    "mode": "review"
  },
  {
    "ref": "2.6.2",
    "title": "Key Safe Installation",
    "type": "PT05-A",
    "parent": "2.6",
    "path": "/residential/access-control/key-safe-installation",
    "href": "/residential/access-control/key-safe-installation",
    "mode": "review"
  },
  {
    "ref": "2.6.3",
    "title": "Locksmith Services",
    "type": "PT05-A",
    "parent": "2.6",
    "path": "/residential/access-control/locksmith-services",
    "href": "/residential/access-control/locksmith-services",
    "mode": "review"
  },
  {
    "ref": "2.6.4",
    "title": "Key Auditing",
    "type": "PT05-A",
    "parent": "2.6",
    "path": "/residential/access-control/key-auditing",
    "href": "/residential/access-control/key-auditing",
    "mode": "review"
  },
  {
    "ref": "2.7",
    "title": "Exit Inspections",
    "type": "PT04-A",
    "parent": "2",
    "path": "/residential/exit-inspections",
    "href": "/residential/services/exit-inspections",
    "mode": "existing"
  },
  {
    "ref": "2.7.1",
    "title": "Exit Inspection",
    "type": "PT05-A",
    "parent": "2.7",
    "path": "/residential/exit-inspections/exit-inspection",
    "href": "/services/final-exit-inspection",
    "mode": "existing"
  },
  {
    "ref": "2.7.2",
    "title": "Exit Inspections with Outgoing Tenants",
    "type": "PT05-A",
    "parent": "2.7",
    "path": "/residential/exit-inspections/exit-inspections-with-outgoing-tenants",
    "href": "/residential/exit-inspections/exit-inspections-with-outgoing-tenants",
    "mode": "review"
  },
  {
    "ref": "2.7.3",
    "title": "Bonds Management for Exits",
    "type": "PT05-A",
    "parent": "2.7",
    "path": "/residential/exit-inspections/bonds-management-for-exits",
    "href": "/residential/exit-inspections/bonds-management-for-exits",
    "mode": "review"
  },
  {
    "ref": "2.8",
    "title": "Bonds Administration",
    "type": "PT04-A",
    "parent": "2",
    "path": "/residential/bonds-administration",
    "href": "/residential/services/bond-administration",
    "mode": "existing"
  },
  {
    "ref": "2.8.1",
    "title": "Lodgement of Security Bond Money",
    "type": "PT05-A",
    "parent": "2.8",
    "path": "/residential/bonds-administration/lodgement-of-security-bond-money",
    "href": "/residential/bonds-administration/lodgement-of-security-bond-money",
    "mode": "review"
  },
  {
    "ref": "2.8.2",
    "title": "Variation of Security Bond Money",
    "type": "PT05-A",
    "parent": "2.8",
    "path": "/residential/bonds-administration/variation-of-security-bond-money",
    "href": "/residential/bonds-administration/variation-of-security-bond-money",
    "mode": "review"
  },
  {
    "ref": "2.8.3",
    "title": "Joint Application for Disposal of Security Bond",
    "type": "PT05-A",
    "parent": "2.8",
    "path": "/residential/bonds-administration/joint-application-for-disposal-of-security-bond",
    "href": "/residential/bonds-administration/joint-application-for-disposal-of-security-bond",
    "mode": "review"
  },
  {
    "ref": "2.8.4",
    "title": "Management of Bonds Disputes",
    "type": "PT05-A",
    "parent": "2.8",
    "path": "/residential/bonds-administration/management-of-bonds-disputes",
    "href": "/residential/bonds-administration/management-of-bonds-disputes",
    "mode": "review"
  },
  {
    "ref": "2.9",
    "title": "Forms and Notices",
    "type": "PT03-C",
    "parent": "2",
    "path": "/residential/forms-and-notices",
    "href": "/residential/forms-and-notices",
    "mode": "review"
  },
  {
    "ref": "2.9.1",
    "title": "Starting a Tenancy",
    "type": "PT04-B",
    "parent": "2.9",
    "path": "/residential/forms-and-notices/starting-a-tenancy",
    "href": "/residential/forms-and-notices/starting-a-tenancy",
    "mode": "review"
  },
  {
    "ref": "2.9.1.1",
    "title": "Form 1AA: Residential Tenancy Agreement",
    "type": "PT06-C",
    "parent": "2.9.1",
    "path": "/residential/forms-and-notices/starting-a-tenancy/form-1aa-residential-tenancy-agreement",
    "href": "/residential/forms-and-notices/starting-a-tenancy/form-1aa-residential-tenancy-agreement",
    "mode": "review"
  },
  {
    "ref": "2.9.1.2",
    "title": "Lodgement of Security Bond Money",
    "type": "PT06-C",
    "parent": "2.9.1",
    "path": "/residential/forms-and-notices/starting-a-tenancy/lodgement-of-security-bond-money",
    "href": "/residential/forms-and-notices/bonds/lodgement-of-security-bond-money",
    "mode": "alias"
  },
  {
    "ref": "2.9.1.3",
    "title": "Form 18: Application to Rent Residential Premises",
    "type": "PT06-C",
    "parent": "2.9.1",
    "path": "/residential/forms-and-notices/starting-a-tenancy/form-18-application-to-rent-residential-premises",
    "href": "/residential/forms-and-notices/starting-a-tenancy/form-18-application-to-rent-residential-premises",
    "mode": "review"
  },
  {
    "ref": "2.9.1.4",
    "title": "Form 18A: Written Notice about Use of Tenancy Database",
    "type": "PT06-C",
    "parent": "2.9.1",
    "path": "/residential/forms-and-notices/starting-a-tenancy/form-18a-written-notice-about-use-of-tenancy-database",
    "href": "/residential/forms-and-notices/starting-a-tenancy/form-18a-written-notice-about-use-of-tenancy-database",
    "mode": "review"
  },
  {
    "ref": "2.9.2",
    "title": "Property Condition Report, Rent Increase and Other General Forms",
    "type": "PT04-B",
    "parent": "2.9",
    "path": "/residential/forms-and-notices/property-condition-report-rent-increase-and-other-general-forms",
    "href": "/residential/forms-and-notices/property-condition-report-rent-increase-and-other-general-forms",
    "mode": "review",
    "sourceRef": "1.1.1"
  },
  {
    "ref": "2.9.2.1",
    "title": "Variation of Security Bond Money",
    "type": "PT06-C",
    "parent": "2.9.2",
    "path": "/residential/forms-and-notices/property-condition-report-rent-increase-and-other-general-forms/variation-of-security-bond-money",
    "href": "/residential/forms-and-notices/bonds/variation-of-security-bond-money",
    "mode": "alias",
    "sourceRef": "1.1.1.1"
  },
  {
    "ref": "2.9.2.2",
    "title": "Form 10: Notice to Tenant of Rent Increase (except for rent calculated by tenant's income)",
    "type": "PT06-C",
    "parent": "2.9.2",
    "path": "/residential/forms-and-notices/property-condition-report-rent-increase-and-other-general-forms/form-10-notice-to-tenant-of-rent-increase-except-for-rent-calculated-by-tenants-income",
    "href": "/residential/forms-and-notices/property-condition-report-rent-increase-and-other-general-forms/form-10-notice-to-tenant-of-rent-increase-except-for-rent-calculated-by-tenants-income",
    "mode": "review",
    "sourceRef": "1.1.1.2"
  },
  {
    "ref": "2.9.2.3",
    "title": "Form 11: Notice to Tenant of Rent Increase calculated by tenant's income",
    "type": "PT06-C",
    "parent": "2.9.2",
    "path": "/residential/forms-and-notices/property-condition-report-rent-increase-and-other-general-forms/form-11-notice-to-tenant-of-rent-increase-calculated-by-tenants-income",
    "href": "/residential/forms-and-notices/property-condition-report-rent-increase-and-other-general-forms/form-11-notice-to-tenant-of-rent-increase-calculated-by-tenants-income",
    "mode": "review",
    "sourceRef": "1.1.1.3"
  },
  {
    "ref": "2.9.2.4",
    "title": "Form 19: Notice of Proposed Entry to Premises",
    "type": "PT06-C",
    "parent": "2.9.2",
    "path": "/residential/forms-and-notices/property-condition-report-rent-increase-and-other-general-forms/form-19-notice-of-proposed-entry-to-premises",
    "href": "/residential/forms-and-notices/property-condition-report-rent-increase-and-other-general-forms/form-19-notice-of-proposed-entry-to-premises",
    "mode": "review",
    "sourceRef": "1.1.1.4"
  },
  {
    "ref": "2.9.3",
    "title": "Breach Notices",
    "type": "PT04-B",
    "parent": "2.9",
    "path": "/residential/forms-and-notices/breach-notices",
    "href": "/residential/forms-and-notices/breach-notices",
    "mode": "review",
    "sourceRef": "2.9.2"
  },
  {
    "ref": "2.9.3.1",
    "title": "Form 20: Notice to Tenant of Breach of Agreement (Other than failure to pay rent)",
    "type": "PT06-C",
    "parent": "2.9.3",
    "path": "/residential/forms-and-notices/breach-notices/form-20-notice-to-tenant-of-breach-of-agreement-other-than-failure-to-pay-rent",
    "href": "/residential/forms-and-notices/breach-notices/form-20-notice-to-tenant-of-breach-of-agreement-other-than-failure-to-pay-rent",
    "mode": "review",
    "sourceRef": "2.9.2.1"
  },
  {
    "ref": "2.9.3.2",
    "title": "Form 21: Breach notice for non-payment of rent",
    "type": "PT06-C",
    "parent": "2.9.3",
    "path": "/residential/forms-and-notices/breach-notices/form-21-breach-notice-for-non-payment-of-rent",
    "href": "/residential/forms-and-notices/breach-notices/form-21-breach-notice-for-non-payment-of-rent",
    "mode": "review",
    "sourceRef": "2.9.2.2"
  },
  {
    "ref": "2.9.4",
    "title": "Pets and Modification",
    "type": "PT04-B",
    "parent": "2.9",
    "path": "/residential/forms-and-notices/pets-and-modification",
    "href": "/residential/forms-and-notices/pets-and-modification",
    "mode": "review",
    "sourceRef": "2.9.3"
  },
  {
    "ref": "2.9.4.1",
    "title": "Form 24: Request to Lessor to affix furniture",
    "type": "PT06-C",
    "parent": "2.9.4",
    "path": "/residential/forms-and-notices/pets-and-modification/form-24-request-to-lessor-to-affix-furniture",
    "href": "/residential/forms-and-notices/pets-and-modification/form-24-request-to-lessor-to-affix-furniture",
    "mode": "review",
    "sourceRef": "2.9.3.1"
  },
  {
    "ref": "2.9.4.2",
    "title": "Form 25: Pet Request",
    "type": "PT06-C",
    "parent": "2.9.4",
    "path": "/residential/forms-and-notices/pets-and-modification/form-25-pet-request",
    "href": "/residential/forms-and-notices/pets-and-modification/form-25-pet-request",
    "mode": "review",
    "sourceRef": "2.9.3.2"
  },
  {
    "ref": "2.9.4.3",
    "title": "Form 26: Minor modification request",
    "type": "PT06-C",
    "parent": "2.9.4",
    "path": "/residential/forms-and-notices/pets-and-modification/form-26-minor-modification-request",
    "href": "/residential/forms-and-notices/pets-and-modification/form-26-minor-modification-request",
    "mode": "review",
    "sourceRef": "2.9.3.3"
  },
  {
    "ref": "2.9.4.4",
    "title": "Form 27: Request to landlord (lessor) make major modification",
    "type": "PT06-C",
    "parent": "2.9.4",
    "path": "/residential/forms-and-notices/pets-and-modification/form-27-request-to-landlord-lessor-make-major-modification",
    "href": "/residential/forms-and-notices/pets-and-modification/form-27-request-to-landlord-lessor-make-major-modification",
    "mode": "review",
    "sourceRef": "2.9.3.4"
  },
  {
    "ref": "2.9.4.5",
    "title": "Form 28: Request to Tenant make modification",
    "type": "PT06-C",
    "parent": "2.9.4",
    "path": "/residential/forms-and-notices/pets-and-modification/form-28-request-to-tenant-make-modification",
    "href": "/residential/forms-and-notices/pets-and-modification/form-28-request-to-tenant-make-modification",
    "mode": "review",
    "sourceRef": "2.9.3.5"
  },
  {
    "ref": "2.9.5",
    "title": "Bonds",
    "type": "PT04-B",
    "parent": "2.9",
    "path": "/residential/forms-and-notices/bonds",
    "href": "/residential/forms-and-notices/bonds",
    "mode": "review",
    "sourceRef": "2.9.4"
  },
  {
    "ref": "2.9.5.1",
    "title": "Lodgement of Security Bond Money",
    "type": "PT06-C",
    "parent": "2.9.5",
    "path": "/residential/forms-and-notices/bonds/lodgement-of-security-bond-money",
    "href": "/residential/forms-and-notices/bonds/lodgement-of-security-bond-money",
    "mode": "review",
    "sourceRef": "2.9.4.1"
  },
  {
    "ref": "2.9.5.2",
    "title": "Variation of Security Bond Money",
    "type": "PT06-C",
    "parent": "2.9.5",
    "path": "/residential/forms-and-notices/bonds/variation-of-security-bond-money",
    "href": "/residential/forms-and-notices/bonds/variation-of-security-bond-money",
    "mode": "review",
    "sourceRef": "2.9.4.2"
  },
  {
    "ref": "2.9.5.3",
    "title": "Joint Disposal of Security Bond",
    "type": "PT06-C",
    "parent": "2.9.5",
    "path": "/residential/forms-and-notices/bonds/joint-disposal-of-security-bond",
    "href": "/residential/forms-and-notices/bonds/joint-disposal-of-security-bond",
    "mode": "review",
    "sourceRef": "2.9.4.3"
  },
  {
    "ref": "2.9.6",
    "title": "Ending a Tenancy",
    "type": "PT04-B",
    "parent": "2.9",
    "path": "/residential/forms-and-notices/ending-a-tenancy",
    "href": "/residential/forms-and-notices/ending-a-tenancy",
    "mode": "review",
    "sourceRef": "2.9.5"
  },
  {
    "ref": "2.9.6.1",
    "title": "Form 1A: Notice of termination for non-payment of rent",
    "type": "PT06-C",
    "parent": "2.9.6",
    "path": "/residential/forms-and-notices/ending-a-tenancy/form-1a-notice-of-termination-for-non-payment-of-rent",
    "href": "/residential/forms-and-notices/ending-a-tenancy/form-1a-notice-of-termination-for-non-payment-of-rent",
    "mode": "review",
    "sourceRef": "2.9.5.1"
  },
  {
    "ref": "2.9.6.2",
    "title": "Form 1B: Notice of termination for non-payment of rent",
    "type": "PT06-C",
    "parent": "2.9.6",
    "path": "/residential/forms-and-notices/ending-a-tenancy/form-1b-notice-of-termination-for-non-payment-of-rent",
    "href": "/residential/forms-and-notices/ending-a-tenancy/form-1b-notice-of-termination-for-non-payment-of-rent",
    "mode": "review",
    "sourceRef": "2.9.5.2"
  },
  {
    "ref": "2.9.6.3",
    "title": "Form 1C: Notice of Termination",
    "type": "PT06-C",
    "parent": "2.9.6",
    "path": "/residential/forms-and-notices/ending-a-tenancy/form-1c-notice-of-termination",
    "href": "/residential/forms-and-notices/ending-a-tenancy/form-1c-notice-of-termination",
    "mode": "review",
    "sourceRef": "2.9.5.3"
  },
  {
    "ref": "2.9.6.4",
    "title": "Form CP2: Notice to former tenant as to disposal of goods",
    "type": "PT06-C",
    "parent": "2.9.6",
    "path": "/residential/forms-and-notices/ending-a-tenancy/form-cp2-notice-to-former-tenant-as-to-disposal-of-goods",
    "href": "/residential/forms-and-notices/ending-a-tenancy/form-cp2-notice-to-former-tenant-as-to-disposal-of-goods",
    "mode": "review",
    "sourceRef": "2.9.5.4"
  },
  {
    "ref": "2.9.6.5",
    "title": "Form 3: Notice as to Disposal of Goods",
    "type": "PT06-C",
    "parent": "2.9.6",
    "path": "/residential/forms-and-notices/ending-a-tenancy/form-3-notice-as-to-disposal-of-goods",
    "href": "/residential/forms-and-notices/ending-a-tenancy/form-3-notice-as-to-disposal-of-goods",
    "mode": "review",
    "sourceRef": "2.9.5.5"
  },
  {
    "ref": "2.9.6.6",
    "title": "Form 12: Notice to tenant of abandonment of premises",
    "type": "PT06-C",
    "parent": "2.9.6",
    "path": "/residential/forms-and-notices/ending-a-tenancy/form-12-notice-to-tenant-of-abandonment-of-premises",
    "href": "/residential/forms-and-notices/ending-a-tenancy/form-12-notice-to-tenant-of-abandonment-of-premises",
    "mode": "review",
    "sourceRef": "2.9.5.6"
  },
  {
    "ref": "2.9.6.7",
    "title": "Form 13: Notice of termination to tenant if premises abandoned",
    "type": "PT06-C",
    "parent": "2.9.6",
    "path": "/residential/forms-and-notices/ending-a-tenancy/form-13-notice-of-termination-to-tenant-if-premises-abandoned",
    "href": "/residential/forms-and-notices/ending-a-tenancy/form-13-notice-of-termination-to-tenant-if-premises-abandoned",
    "mode": "review",
    "sourceRef": "2.9.5.7"
  },
  {
    "ref": "2.10",
    "title": "Everything Else",
    "type": "PT04-A",
    "parent": "2",
    "path": "/residential/everything-else",
    "href": "/residential/services/other-property-support",
    "mode": "existing"
  },
  {
    "ref": "2.10.1",
    "title": "Eviction Support and Management",
    "type": "PT05-A",
    "parent": "2.10",
    "path": "/residential/everything-else/eviction-support-and-management",
    "href": "/residential/everything-else/eviction-support-and-management",
    "mode": "review"
  },
  {
    "ref": "2.10.2",
    "title": "Legal Referral and Assistance",
    "type": "PT05-A",
    "parent": "2.10",
    "path": "/residential/everything-else/legal-referral-and-assistance",
    "href": "/residential/everything-else/legal-referral-and-assistance",
    "mode": "review"
  },
  {
    "ref": "2.10.3",
    "title": "Abandonment of Goods",
    "type": "PT05-A",
    "parent": "2.10",
    "path": "/residential/everything-else/abandonment-of-goods",
    "href": "/residential/everything-else/abandonment-of-goods",
    "mode": "review"
  },
  {
    "ref": "2.11",
    "title": "Subscription Offers",
    "type": "PT04-B",
    "parent": "2",
    "path": "/residential/subscription-offers",
    "href": "/residential/subscription-offers",
    "mode": "review"
  },
  {
    "ref": "2.11.1",
    "title": "Residential Inspection Subscription",
    "type": "PT05-B",
    "parent": "2.11",
    "path": "/residential/subscription-offers/residential-inspection-subscription",
    "href": "/subscriptions/residential-subscriptions/residential-inspections-subscription",
    "mode": "alias"
  },
  {
    "ref": "2.11.2",
    "title": "Residential Outsource Subscription",
    "type": "PT05-B",
    "parent": "2.11",
    "path": "/residential/subscription-offers/residential-outsource-subscription",
    "href": "/subscriptions/residential-subscriptions/residential-outsourced-subscription",
    "mode": "alias"
  },
  {
    "ref": "2.11.3",
    "title": "Residential Tailored Solutions",
    "type": "PT05-B",
    "parent": "2.11",
    "path": "/residential/subscription-offers/residential-tailored-solutions",
    "href": "/residential/subscription-offers/residential-tailored-solutions",
    "mode": "review"
  },
  {
    "ref": "3",
    "title": "Commercial",
    "type": "PT02-A",
    "parent": null,
    "path": "/commercial",
    "href": "/commercial",
    "mode": "existing"
  },
  {
    "ref": "3.1",
    "title": "ProInspect Commercial Offering",
    "type": "PT06-A",
    "parent": "3",
    "path": "/commercial/proinspect-commercial-offering",
    "href": "/commercial/proinspect-commercial-offering",
    "mode": "review"
  },
  {
    "ref": "3.1.1",
    "title": "What Our Commercial Offering Is",
    "type": "PT06-A",
    "parent": "3.1",
    "path": "/commercial/proinspect-commercial-offering/what-our-commercial-offering-is",
    "href": "/commercial/proinspect-commercial-offering/what-our-commercial-offering-is",
    "mode": "review"
  },
  {
    "ref": "3.2",
    "title": "Property Inspections",
    "type": "PT04-A",
    "parent": "3",
    "path": "/commercial/property-inspections",
    "href": "/commercial/property-inspections",
    "mode": "review"
  },
  {
    "ref": "3.2.1",
    "title": "Commercial Property Condition Report",
    "type": "PT05-A",
    "parent": "3.2",
    "path": "/commercial/property-inspections/commercial-property-condition-report",
    "href": "/commercial/property-inspections/commercial-property-condition-report",
    "mode": "review"
  },
  {
    "ref": "3.2.2",
    "title": "Commercial Routine Inspection",
    "type": "PT05-A",
    "parent": "3.2",
    "path": "/commercial/property-inspections/commercial-routine-inspection",
    "href": "/commercial/property-inspections/commercial-routine-inspection",
    "mode": "review"
  },
  {
    "ref": "3.2.3",
    "title": "Commercial Exit Inspection",
    "type": "PT05-A",
    "parent": "3.2",
    "path": "/commercial/property-inspections/commercial-exit-inspection",
    "href": "/commercial/property-inspections/commercial-exit-inspection",
    "mode": "review"
  },
  {
    "ref": "3.3",
    "title": "Tenant Engagement",
    "type": "PT04-A",
    "parent": "3",
    "path": "/commercial/tenant-engagement",
    "href": "/commercial/tenant-engagement",
    "mode": "review"
  },
  {
    "ref": "3.3.1",
    "title": "Vacant Property Advertising",
    "type": "PT05-A",
    "parent": "3.3",
    "path": "/commercial/tenant-engagement/vacant-property-advertising",
    "href": "/commercial/tenant-engagement/vacant-property-advertising",
    "mode": "review"
  },
  {
    "ref": "3.3.2",
    "title": "Tenant Applications",
    "type": "PT05-A",
    "parent": "3.3",
    "path": "/commercial/tenant-engagement/tenant-applications",
    "href": "/commercial/tenant-engagement/tenant-applications",
    "mode": "review"
  },
  {
    "ref": "3.3.3",
    "title": "Commercial Open for Inspections",
    "type": "PT05-A",
    "parent": "3.3",
    "path": "/commercial/tenant-engagement/commercial-open-for-inspections",
    "href": "/commercial/tenant-engagement/commercial-open-for-inspections",
    "mode": "review"
  },
  {
    "ref": "3.4",
    "title": "Leasing Support",
    "type": "PT04-A",
    "parent": "3",
    "path": "/commercial/leasing-support",
    "href": "/commercial/leasing-support",
    "mode": "review"
  },
  {
    "ref": "3.4.1",
    "title": "Commercial Lease Agreement",
    "type": "PT05-A",
    "parent": "3.4",
    "path": "/commercial/leasing-support/commercial-lease-agreement",
    "href": "/commercial/leasing-support/commercial-lease-agreement",
    "mode": "review"
  },
  {
    "ref": "3.4.2",
    "title": "Commercial Sub-Lease Agreement",
    "type": "PT05-A",
    "parent": "3.4",
    "path": "/commercial/leasing-support/commercial-sub-lease-agreement",
    "href": "/commercial/leasing-support/commercial-sub-lease-agreement",
    "mode": "review"
  },
  {
    "ref": "3.4.3",
    "title": "Assignment of Lease Agreement",
    "type": "PT05-A",
    "parent": "3.4",
    "path": "/commercial/leasing-support/assignment-of-lease-agreement",
    "href": "/commercial/leasing-support/assignment-of-lease-agreement",
    "mode": "review"
  },
  {
    "ref": "3.4.4",
    "title": "License to Occupy Agreement",
    "type": "PT05-A",
    "parent": "3.4",
    "path": "/commercial/leasing-support/license-to-occupy-agreement",
    "href": "/commercial/leasing-support/license-to-occupy-agreement",
    "mode": "review"
  },
  {
    "ref": "3.5",
    "title": "Maintenance, Insurance and Make-Good",
    "type": "PT04-A",
    "parent": "3",
    "path": "/commercial/maintenance-insurance-and-make-good",
    "href": "/commercial/maintenance-insurance-and-make-good",
    "mode": "review"
  },
  {
    "ref": "3.5.1",
    "title": "Commercial Maintenance",
    "type": "PT05-A",
    "parent": "3.5",
    "path": "/commercial/maintenance-insurance-and-make-good/commercial-maintenance",
    "href": "/commercial/maintenance-insurance-and-make-good/commercial-maintenance",
    "mode": "review"
  },
  {
    "ref": "3.5.2",
    "title": "Commercial Insurance Claims",
    "type": "PT05-A",
    "parent": "3.5",
    "path": "/commercial/maintenance-insurance-and-make-good/commercial-insurance-claims",
    "href": "/commercial/maintenance-insurance-and-make-good/commercial-insurance-claims",
    "mode": "review"
  },
  {
    "ref": "3.5.3",
    "title": "Make-Good Inspections",
    "type": "PT05-A",
    "parent": "3.5",
    "path": "/commercial/maintenance-insurance-and-make-good/make-good-inspections",
    "href": "/commercial/maintenance-insurance-and-make-good/make-good-inspections",
    "mode": "review"
  },
  {
    "ref": "3.6",
    "title": "Access & Property Attendance",
    "type": "PT04-A",
    "parent": "3",
    "path": "/commercial/access-and-property-attendance",
    "href": "/commercial/access-and-property-attendance",
    "mode": "review"
  },
  {
    "ref": "3.6.1",
    "title": "Key Storage and Management",
    "type": "PT05-A",
    "parent": "3.6",
    "path": "/commercial/access-and-property-attendance/key-storage-and-management",
    "href": "/commercial/access-and-property-attendance/key-storage-and-management",
    "mode": "review"
  },
  {
    "ref": "3.6.2",
    "title": "Key Safe Installation",
    "type": "PT05-A",
    "parent": "3.6",
    "path": "/commercial/access-and-property-attendance/key-safe-installation",
    "href": "/commercial/access-and-property-attendance/key-safe-installation",
    "mode": "review"
  },
  {
    "ref": "3.6.3",
    "title": "Locksmith Services",
    "type": "PT05-A",
    "parent": "3.6",
    "path": "/commercial/access-and-property-attendance/locksmith-services",
    "href": "/commercial/access-and-property-attendance/locksmith-services",
    "mode": "review"
  },
  {
    "ref": "3.6.4",
    "title": "Key Auditing",
    "type": "PT05-A",
    "parent": "3.6",
    "path": "/commercial/access-and-property-attendance/key-auditing",
    "href": "/commercial/access-and-property-attendance/key-auditing",
    "mode": "review"
  },
  {
    "ref": "3.7",
    "title": "The Properties We Deal With",
    "type": "PT04-B",
    "parent": "3",
    "path": "/commercial/the-properties-we-deal-with",
    "href": "/commercial/the-properties-we-deal-with",
    "mode": "review"
  },
  {
    "ref": "3.7.1",
    "title": "Retail Shops",
    "type": "PT04-B",
    "parent": "3.7",
    "path": "/commercial/the-properties-we-deal-with/retail-shops",
    "href": "/commercial/the-properties-we-deal-with/retail-shops",
    "mode": "review"
  },
  {
    "ref": "3.7.2",
    "title": "Hospitality Venues",
    "type": "PT04-B",
    "parent": "3.7",
    "path": "/commercial/the-properties-we-deal-with/hospitality-venues",
    "href": "/commercial/the-properties-we-deal-with/hospitality-venues",
    "mode": "review"
  },
  {
    "ref": "3.7.3",
    "title": "Offices",
    "type": "PT04-B",
    "parent": "3.7",
    "path": "/commercial/the-properties-we-deal-with/offices",
    "href": "/commercial/the-properties-we-deal-with/offices",
    "mode": "review"
  },
  {
    "ref": "3.7.4",
    "title": "Factories",
    "type": "PT04-B",
    "parent": "3.7",
    "path": "/commercial/the-properties-we-deal-with/factories",
    "href": "/commercial/the-properties-we-deal-with/factories",
    "mode": "review"
  },
  {
    "ref": "3.7.5",
    "title": "Mixed Use",
    "type": "PT04-B",
    "parent": "3.7",
    "path": "/commercial/the-properties-we-deal-with/mixed-use",
    "href": "/commercial/the-properties-we-deal-with/mixed-use",
    "mode": "review"
  },
  {
    "ref": "3.7.6",
    "title": "Medical and Healthcare",
    "type": "PT04-B",
    "parent": "3.7",
    "path": "/commercial/the-properties-we-deal-with/medical-and-healthcare",
    "href": "/commercial/the-properties-we-deal-with/medical-and-healthcare",
    "mode": "review"
  },
  {
    "ref": "3.7.7",
    "title": "Industrial",
    "type": "PT04-B",
    "parent": "3.7",
    "path": "/commercial/the-properties-we-deal-with/industrial",
    "href": "/commercial/the-properties-we-deal-with/industrial",
    "mode": "review"
  },
  {
    "ref": "3.8",
    "title": "Our Commercial Property Support Subscription",
    "type": "PT04-B",
    "parent": "3",
    "path": "/commercial/our-commercial-property-support-subscription",
    "href": "/commercial/our-commercial-property-support-subscription",
    "mode": "review"
  },
  {
    "ref": "3.8.1",
    "title": "Commercial Property Support Subscription",
    "type": "PT05-B",
    "parent": "3.8",
    "path": "/commercial/our-commercial-property-support-subscription/commercial-property-support-subscription",
    "href": "/subscriptions/commercial-subscriptions/commercial-property-support-subscription",
    "mode": "alias"
  },
  {
    "ref": "3.8.2",
    "title": "Co-Working Subscription",
    "type": "PT05-B",
    "parent": "3.8",
    "path": "/commercial/our-commercial-property-support-subscription/co-working-subscription",
    "href": "/subscriptions/co-space-subscription/co-working-subscription",
    "mode": "alias"
  },
  {
    "ref": "3.9",
    "title": "Tailored Support",
    "type": "PT05-B",
    "parent": "3",
    "path": "/commercial/tailored-support",
    "href": "/commercial/tailored-support",
    "mode": "review"
  },
  {
    "ref": "4",
    "title": "Co-Spaces",
    "type": "PT02-A",
    "parent": null,
    "path": "/co-spaces",
    "href": "/co-spaces",
    "mode": "existing"
  },
  {
    "ref": "4.1",
    "title": "What Are Co-Spaces",
    "type": "PT06-A",
    "parent": "4",
    "path": "/co-spaces/what-are-co-spaces",
    "href": "/co-spaces/what-are-co-spaces",
    "mode": "review"
  },
  {
    "ref": "4.2",
    "title": "Co-Living",
    "type": "PT04-B",
    "parent": "4",
    "path": "/co-spaces/co-living",
    "href": "/co-living",
    "mode": "existing"
  },
  {
    "ref": "4.2.1",
    "title": "How Co-Living Works",
    "type": "PT06-A",
    "parent": "4.2",
    "path": "/co-spaces/co-living/how-co-living-works",
    "href": "/co-living/how-it-works",
    "mode": "existing"
  },
  {
    "ref": "4.2.2",
    "title": "What Co-Living Includes",
    "type": "PT06-A",
    "parent": "4.2",
    "path": "/co-spaces/co-living/what-co-living-includes",
    "href": "/co-living/inclusions",
    "mode": "existing"
  },
  {
    "ref": "4.2.3",
    "title": "How We Onboard Co-Living Properties",
    "type": "PT06-B",
    "parent": "4.2",
    "path": "/co-spaces/co-living/how-we-onboard-co-living-properties",
    "href": "/co-spaces/co-living/how-we-onboard-co-living-properties",
    "mode": "review"
  },
  {
    "ref": "4.2.4",
    "title": "The Co-Living Set-Up Process",
    "type": "PT06-B",
    "parent": "4.2",
    "path": "/co-spaces/co-living/the-co-living-set-up-process",
    "href": "/co-living/property-setup",
    "mode": "existing"
  },
  {
    "ref": "4.2.5",
    "title": "How We Manage The Properties",
    "type": "PT06-B",
    "parent": "4.2",
    "path": "/co-spaces/co-living/how-we-manage-the-properties",
    "href": "/co-spaces/co-living/how-we-manage-the-properties",
    "mode": "review"
  },
  {
    "ref": "4.3",
    "title": "Co-Working",
    "type": "PT04-B",
    "parent": "4",
    "path": "/co-spaces/co-working",
    "href": "/co-spaces/co-working",
    "mode": "existing"
  },
  {
    "ref": "4.4",
    "title": "Onboarding Process",
    "type": "PT06-B",
    "parent": "4",
    "path": "/co-spaces/onboarding-process",
    "href": "/co-spaces/onboarding-process",
    "mode": "review"
  },
  {
    "ref": "4.4.1",
    "title": "Co-Living Onboarding Process",
    "type": "PT06-B",
    "parent": "4.4",
    "path": "/co-spaces/onboarding-process/co-living-onboarding-process",
    "href": "/co-spaces/onboarding-process/co-living-onboarding-process",
    "mode": "review"
  },
  {
    "ref": "4.4.2",
    "title": "Co-Working Onboarding Process",
    "type": "PT06-B",
    "parent": "4.4",
    "path": "/co-spaces/onboarding-process/co-working-onboarding-process",
    "href": "/co-spaces/onboarding-process/co-working-onboarding-process",
    "mode": "review"
  },
  {
    "ref": "4.4.3",
    "title": "How Long The Process Takes",
    "type": "PT06-B",
    "parent": "4.4",
    "path": "/co-spaces/onboarding-process/how-long-the-process-takes",
    "href": "/co-spaces/onboarding-process/how-long-the-process-takes",
    "mode": "review"
  },
  {
    "ref": "4.5",
    "title": "Example Income Changes",
    "type": "PT06-A",
    "parent": "4",
    "path": "/co-spaces/example-income-changes",
    "href": "/co-spaces/example-income-changes",
    "mode": "review"
  },
  {
    "ref": "4.5.1",
    "title": "Co-Living Income",
    "type": "PT06-A",
    "parent": "4.5",
    "path": "/co-spaces/example-income-changes/co-living-income",
    "href": "/co-living/example-property",
    "mode": "existing"
  },
  {
    "ref": "4.5.2",
    "title": "Co-Working Income",
    "type": "PT06-A",
    "parent": "4.5",
    "path": "/co-spaces/example-income-changes/co-working-income",
    "href": "/co-spaces/example-income-changes/co-working-income",
    "mode": "review"
  },
  {
    "ref": "4.6",
    "title": "What's Included and Fees",
    "type": "PT04-B",
    "parent": "4",
    "path": "/co-spaces/whats-included-and-fees",
    "href": "/co-spaces/whats-included-and-fees",
    "mode": "review"
  },
  {
    "ref": "4.6.1",
    "title": "Co-Living",
    "type": "PT04-B",
    "parent": "4.6",
    "path": "/co-spaces/whats-included-and-fees/co-living",
    "href": "/co-spaces/whats-included-and-fees/co-living",
    "mode": "review"
  },
  {
    "ref": "4.6.1.1",
    "title": "Resident Management",
    "type": "PT06-A",
    "parent": "4.6.1",
    "path": "/co-spaces/whats-included-and-fees/co-living/resident-management",
    "href": "/co-spaces/whats-included-and-fees/co-living/resident-management",
    "mode": "review"
  },
  {
    "ref": "4.6.1.2",
    "title": "Utilities and Charges",
    "type": "PT06-A",
    "parent": "4.6.1",
    "path": "/co-spaces/whats-included-and-fees/co-living/utilities-and-charges",
    "href": "/co-spaces/whats-included-and-fees/co-living/utilities-and-charges",
    "mode": "review"
  },
  {
    "ref": "4.6.1.3",
    "title": "Cleaning",
    "type": "PT06-A",
    "parent": "4.6.1",
    "path": "/co-spaces/whats-included-and-fees/co-living/cleaning",
    "href": "/co-spaces/whats-included-and-fees/co-living/cleaning",
    "mode": "review"
  },
  {
    "ref": "4.6.1.4",
    "title": "General Maintenance",
    "type": "PT06-A",
    "parent": "4.6.1",
    "path": "/co-spaces/whats-included-and-fees/co-living/general-maintenance",
    "href": "/co-spaces/whats-included-and-fees/co-living/general-maintenance",
    "mode": "review"
  },
  {
    "ref": "4.6.1.5",
    "title": "Regular Inspections",
    "type": "PT06-A",
    "parent": "4.6.1",
    "path": "/co-spaces/whats-included-and-fees/co-living/regular-inspections",
    "href": "/co-spaces/whats-included-and-fees/co-living/regular-inspections",
    "mode": "review"
  },
  {
    "ref": "4.6.1.6",
    "title": "Marketing",
    "type": "PT06-A",
    "parent": "4.6.1",
    "path": "/co-spaces/whats-included-and-fees/co-living/marketing",
    "href": "/co-spaces/whats-included-and-fees/co-living/marketing",
    "mode": "review"
  },
  {
    "ref": "4.6.1.7",
    "title": "Rent Administration",
    "type": "PT06-A",
    "parent": "4.6.1",
    "path": "/co-spaces/whats-included-and-fees/co-living/rent-administration",
    "href": "/co-spaces/whats-included-and-fees/co-living/rent-administration",
    "mode": "review"
  },
  {
    "ref": "4.6.1.8",
    "title": "What's Excluded",
    "type": "PT06-A",
    "parent": "4.6.1",
    "path": "/co-spaces/whats-included-and-fees/co-living/whats-excluded",
    "href": "/co-spaces/whats-included-and-fees/co-living/whats-excluded",
    "mode": "review"
  },
  {
    "ref": "4.6.2",
    "title": "Co-Working",
    "type": "PT04-B",
    "parent": "4.6",
    "path": "/co-spaces/whats-included-and-fees/co-working",
    "href": "/co-spaces/whats-included-and-fees/co-working",
    "mode": "review"
  },
  {
    "ref": "4.6.2.1",
    "title": "Co-Worker Management",
    "type": "PT06-A",
    "parent": "4.6.2",
    "path": "/co-spaces/whats-included-and-fees/co-working/co-worker-management",
    "href": "/co-spaces/whats-included-and-fees/co-working/co-worker-management",
    "mode": "review"
  },
  {
    "ref": "4.6.2.2",
    "title": "Utilities and Charges",
    "type": "PT06-A",
    "parent": "4.6.2",
    "path": "/co-spaces/whats-included-and-fees/co-working/utilities-and-charges",
    "href": "/co-spaces/whats-included-and-fees/co-working/utilities-and-charges",
    "mode": "review"
  },
  {
    "ref": "4.6.2.3",
    "title": "Cleaning",
    "type": "PT06-A",
    "parent": "4.6.2",
    "path": "/co-spaces/whats-included-and-fees/co-working/cleaning",
    "href": "/co-spaces/whats-included-and-fees/co-working/cleaning",
    "mode": "review"
  },
  {
    "ref": "4.6.2.4",
    "title": "General Maintenance",
    "type": "PT06-A",
    "parent": "4.6.2",
    "path": "/co-spaces/whats-included-and-fees/co-working/general-maintenance",
    "href": "/co-spaces/whats-included-and-fees/co-working/general-maintenance",
    "mode": "review"
  },
  {
    "ref": "4.6.2.5",
    "title": "Regular Inspections",
    "type": "PT06-A",
    "parent": "4.6.2",
    "path": "/co-spaces/whats-included-and-fees/co-working/regular-inspections",
    "href": "/co-spaces/whats-included-and-fees/co-working/regular-inspections",
    "mode": "review"
  },
  {
    "ref": "4.6.2.6",
    "title": "Marketing",
    "type": "PT06-A",
    "parent": "4.6.2",
    "path": "/co-spaces/whats-included-and-fees/co-working/marketing",
    "href": "/co-spaces/whats-included-and-fees/co-working/marketing",
    "mode": "review"
  },
  {
    "ref": "4.6.2.7",
    "title": "Rent Administration",
    "type": "PT06-A",
    "parent": "4.6.2",
    "path": "/co-spaces/whats-included-and-fees/co-working/rent-administration",
    "href": "/co-spaces/whats-included-and-fees/co-working/rent-administration",
    "mode": "review"
  },
  {
    "ref": "4.6.2.8",
    "title": "What's Excluded",
    "type": "PT06-A",
    "parent": "4.6.2",
    "path": "/co-spaces/whats-included-and-fees/co-working/whats-excluded",
    "href": "/co-spaces/whats-included-and-fees/co-working/whats-excluded",
    "mode": "review"
  },
  {
    "ref": "4.7",
    "title": "Co-Space Set-Up",
    "type": "PT06-B",
    "parent": "4",
    "path": "/co-spaces/co-space-set-up",
    "href": "/co-spaces/co-space-set-up",
    "mode": "review"
  },
  {
    "ref": "4.7.1",
    "title": "How The Set-Up Process Works",
    "type": "PT06-B",
    "parent": "4.7",
    "path": "/co-spaces/co-space-set-up/how-the-set-up-process-works",
    "href": "/co-spaces/co-space-set-up/how-the-set-up-process-works",
    "mode": "review"
  },
  {
    "ref": "4.7.2",
    "title": "Assessment and Approved Works",
    "type": "PT06-B",
    "parent": "4.7",
    "path": "/co-spaces/co-space-set-up/assessment-and-approved-works",
    "href": "/co-spaces/co-space-set-up/assessment-and-approved-works",
    "mode": "review"
  },
  {
    "ref": "4.7.3",
    "title": "Purchasing and Installation",
    "type": "PT06-B",
    "parent": "4.7",
    "path": "/co-spaces/co-space-set-up/purchasing-and-installation",
    "href": "/co-spaces/co-space-set-up/purchasing-and-installation",
    "mode": "review"
  },
  {
    "ref": "4.7.4",
    "title": "Inventory and Warranties",
    "type": "PT06-B",
    "parent": "4.7",
    "path": "/co-spaces/co-space-set-up/inventory-and-warranties",
    "href": "/co-spaces/co-space-set-up/inventory-and-warranties",
    "mode": "review"
  },
  {
    "ref": "4.7.5",
    "title": "Property Readiness",
    "type": "PT06-B",
    "parent": "4.7",
    "path": "/co-spaces/co-space-set-up/property-readiness",
    "href": "/co-spaces/co-space-set-up/property-readiness",
    "mode": "review"
  },
  {
    "ref": "4.7.6",
    "title": "Marketing and Open Inspections",
    "type": "PT06-B",
    "parent": "4.7",
    "path": "/co-spaces/co-space-set-up/marketing-and-open-inspections",
    "href": "/co-spaces/co-space-set-up/marketing-and-open-inspections",
    "mode": "review"
  },
  {
    "ref": "4.7.7",
    "title": "Tenancy Set-Ups and Move-Ins",
    "type": "PT06-B",
    "parent": "4.7",
    "path": "/co-spaces/co-space-set-up/tenancy-set-ups-and-move-ins",
    "href": "/co-spaces/co-space-set-up/tenancy-set-ups-and-move-ins",
    "mode": "review"
  },
  {
    "ref": "4.8",
    "title": "The ProInspect Co-Space Offer",
    "type": "PT05-B",
    "parent": "4",
    "path": "/co-spaces/the-proinspect-co-space-offer",
    "href": "/co-spaces/the-proinspect-co-space-offer",
    "mode": "review"
  },
  {
    "ref": "4.8.1",
    "title": "How the Co-Space Offer Works",
    "type": "PT06-A",
    "parent": "4.8",
    "path": "/co-spaces/the-proinspect-co-space-offer/how-the-co-space-offer-works",
    "href": "/co-spaces/the-proinspect-co-space-offer/how-the-co-space-offer-works",
    "mode": "review"
  },
  {
    "ref": "4.8.2",
    "title": "What's Included",
    "type": "PT06-A",
    "parent": "4.8",
    "path": "/co-spaces/the-proinspect-co-space-offer/whats-included",
    "href": "/co-spaces/the-proinspect-co-space-offer/whats-included",
    "mode": "review"
  },
  {
    "ref": "4.8.3",
    "title": "How Much it Costs",
    "type": "PT06-A",
    "parent": "4.8",
    "path": "/co-spaces/the-proinspect-co-space-offer/how-much-it-costs",
    "href": "/co-spaces/the-proinspect-co-space-offer/how-much-it-costs",
    "mode": "review"
  },
  {
    "ref": "4.8.4",
    "title": "Eligibility Criteria",
    "type": "PT06-A",
    "parent": "4.8",
    "path": "/co-spaces/the-proinspect-co-space-offer/eligibility-criteria",
    "href": "/co-spaces/the-proinspect-co-space-offer/eligibility-criteria",
    "mode": "review"
  },
  {
    "ref": "4.9",
    "title": "Book a Co-Space Discovery Call",
    "type": "PT07-A",
    "parent": "4",
    "path": "/co-spaces/book-a-co-space-discovery-call",
    "href": "/co-spaces/book-a-co-space-discovery-call",
    "mode": "review"
  },
  {
    "ref": "5",
    "title": "Maintenance",
    "type": "PT02-A",
    "parent": null,
    "path": "/maintenance",
    "href": "/maintenance",
    "mode": "existing"
  },
  {
    "ref": "5.1",
    "title": "Maintenance Solutions",
    "type": "PT03-A",
    "parent": "5",
    "path": "/maintenance/maintenance-solutions",
    "href": "/maintenance/maintenance-solutions",
    "mode": "review"
  },
  {
    "ref": "5.2",
    "title": "How Property Care Works",
    "type": "PT06-B",
    "parent": "5",
    "path": "/maintenance/how-property-care-works",
    "href": "/maintenance/how-property-care-works",
    "mode": "review"
  },
  {
    "ref": "5.3",
    "title": "Insurance Claims",
    "type": "PT05-A",
    "parent": "5",
    "path": "/maintenance/insurance-claims",
    "href": "/maintenance/insurance-claims",
    "mode": "review"
  },
  {
    "ref": "5.4",
    "title": "Fit-Out and Refurbishments",
    "type": "PT05-A",
    "parent": "5",
    "path": "/maintenance/fit-out-and-refurbishments",
    "href": "/maintenance/fit-out-and-refurbishments",
    "mode": "review"
  },
  {
    "ref": "5.5",
    "title": "Client Maintenance Requests",
    "type": "PT07-A",
    "parent": "5",
    "path": "/maintenance/client-maintenance-requests",
    "href": "/maintenance/client-maintenance-requests",
    "mode": "review"
  },
  {
    "ref": "5.6",
    "title": "Tenant Maintenance Requests",
    "type": "PT07-A",
    "parent": "5",
    "path": "/maintenance/tenant-maintenance-requests",
    "href": "/maintenance/tenant-maintenance-requests",
    "mode": "review"
  },
  {
    "ref": "6",
    "title": "Construction",
    "type": "PT02-A",
    "parent": null,
    "path": "/construction",
    "href": "/construction",
    "mode": "existing"
  },
  {
    "ref": "6.1",
    "title": "What Construction Project Management Is?",
    "type": "PT06-A",
    "parent": "6",
    "path": "/construction/what-construction-project-management-is",
    "href": "/construction/what-construction-project-management-is",
    "mode": "review"
  },
  {
    "ref": "6.2",
    "title": "How It Works",
    "type": "PT06-B",
    "parent": "6",
    "path": "/construction/how-it-works",
    "href": "/construction/how-it-works",
    "mode": "review"
  },
  {
    "ref": "6.3",
    "title": "What's Included",
    "type": "PT06-A",
    "parent": "6",
    "path": "/construction/whats-included",
    "href": "/construction/whats-included",
    "mode": "review"
  },
  {
    "ref": "6.4",
    "title": "How to Get Started",
    "type": "PT06-B",
    "parent": "6",
    "path": "/construction/how-to-get-started",
    "href": "/construction/how-to-get-started",
    "mode": "review"
  },
  {
    "ref": "6.5",
    "title": "Engage Us Today",
    "type": "PT07-A",
    "parent": "6",
    "path": "/construction/engage-us-today",
    "href": "/construction/engage-us-today",
    "mode": "review"
  },
  {
    "ref": "7",
    "title": "Modular",
    "type": "PT02-A",
    "parent": null,
    "path": "/modular",
    "href": "/modular",
    "mode": "existing"
  },
  {
    "ref": "7.1",
    "title": "What is Modular Construction?",
    "type": "PT06-A",
    "parent": "7",
    "path": "/modular/what-is-modular-construction",
    "href": "/modular/what-is-modular-construction",
    "mode": "review"
  },
  {
    "ref": "7.2",
    "title": "Modular Designs",
    "type": "PT03-A",
    "parent": "7",
    "path": "/modular/modular-designs",
    "href": "/modular/modular-designs",
    "mode": "review"
  },
  {
    "ref": "7.2.1",
    "title": "Baronia Display",
    "type": "PT05-C",
    "parent": "7.2",
    "path": "/modular/modular-designs/baronia-display",
    "href": "/modular/modular-designs/baronia-display",
    "mode": "review"
  },
  {
    "ref": "7.2.2",
    "title": "Petunia",
    "type": "PT05-C",
    "parent": "7.2",
    "path": "/modular/modular-designs/petunia",
    "href": "/modular/modular-designs/petunia",
    "mode": "review"
  },
  {
    "ref": "7.2.3",
    "title": "Swan River Daisy",
    "type": "PT05-C",
    "parent": "7.2",
    "path": "/modular/modular-designs/swan-river-daisy",
    "href": "/modular/modular-designs/swan-river-daisy",
    "mode": "review"
  },
  {
    "ref": "7.2.4",
    "title": "Iris Retreat",
    "type": "PT05-C",
    "parent": "7.2",
    "path": "/modular/modular-designs/iris-retreat",
    "href": "/modular/modular-designs/iris-retreat",
    "mode": "review"
  },
  {
    "ref": "7.2.5",
    "title": "Grasslands",
    "type": "PT05-C",
    "parent": "7.2",
    "path": "/modular/modular-designs/grasslands",
    "href": "/modular/modular-designs/grasslands",
    "mode": "review"
  },
  {
    "ref": "7.2.6",
    "title": "Banksia",
    "type": "PT05-C",
    "parent": "7.2",
    "path": "/modular/modular-designs/banksia",
    "href": "/modular/modular-designs/banksia",
    "mode": "review"
  },
  {
    "ref": "7.2.7",
    "title": "Avon Range",
    "type": "PT05-C",
    "parent": "7.2",
    "path": "/modular/modular-designs/avon-range",
    "href": "/modular/modular-designs/avon-range",
    "mode": "review"
  },
  {
    "ref": "7.2.8",
    "title": "Farmhouse",
    "type": "PT05-C",
    "parent": "7.2",
    "path": "/modular/modular-designs/farmhouse",
    "href": "/modular/modular-designs/farmhouse",
    "mode": "review"
  },
  {
    "ref": "7.2.9",
    "title": "Custom Designed Homes",
    "type": "PT05-C",
    "parent": "7.2",
    "path": "/modular/modular-designs/custom-designed-homes",
    "href": "/modular/modular-designs/custom-designed-homes",
    "mode": "review"
  },
  {
    "ref": "7.3",
    "title": "The Modular Construction Process",
    "type": "PT06-B",
    "parent": "7",
    "path": "/modular/the-modular-construction-process",
    "href": "/modular/the-modular-construction-process",
    "mode": "review"
  },
  {
    "ref": "7.4",
    "title": "Modular Information",
    "type": "PT06-A",
    "parent": "7",
    "path": "/modular/modular-information",
    "href": "/modular/modular-information",
    "mode": "review"
  },
  {
    "ref": "7.4.1",
    "title": "Building Permit Application",
    "type": "PT06-B",
    "parent": "7.4",
    "path": "/modular/modular-information/building-permit-application",
    "href": "/modular/modular-information/building-permit-application",
    "mode": "review"
  },
  {
    "ref": "7.5",
    "title": "How Modular Works With ProInspect",
    "type": "PT06-A",
    "parent": "7",
    "path": "/modular/how-modular-works-with-proinspect",
    "href": "/modular/how-modular-works-with-proinspect",
    "mode": "review"
  },
  {
    "ref": "7.6",
    "title": "Build to Rent with ProInspect",
    "type": "PT05-B",
    "parent": "7",
    "path": "/modular/buy-to-rent-with-proinspect",
    "href": "/modular/buy-to-rent-with-proinspect",
    "mode": "review"
  },
  {
    "ref": "7.7",
    "title": "Enquire Now",
    "type": "PT07-A",
    "parent": "7",
    "path": "/modular/enquire-now",
    "href": "/contact",
    "mode": "existing"
  },
  {
    "ref": "8",
    "title": "Tenants",
    "type": "PT02-B",
    "parent": null,
    "path": "/tenants",
    "href": "/tenants",
    "mode": "existing"
  },
  {
    "ref": "8.1",
    "title": "Tenant Assistance",
    "type": "PT03-C",
    "parent": "8",
    "path": "/tenants/tenant-assistance",
    "href": "/tenants/tenant-assistance",
    "mode": "review"
  },
  {
    "ref": "8.2",
    "title": "Inspection Guidance",
    "type": "PT06-B",
    "parent": "8",
    "path": "/tenants/inspection-guidance",
    "href": "/tenants/inspection-guidance",
    "mode": "review"
  },
  {
    "ref": "8.3",
    "title": "Tenant Requests",
    "type": "PT07-A",
    "parent": "8",
    "path": "/tenants/tenant-requests",
    "href": "/tenants/tenant-requests",
    "mode": "review"
  },
  {
    "ref": "9",
    "title": "Leasing",
    "type": "PT02-C",
    "parent": null,
    "path": "/leasing",
    "href": "/leasing",
    "mode": "existing"
  },
  {
    "ref": "9.1",
    "title": "Advertised Properties",
    "type": "PT03-B",
    "parent": "9",
    "path": "/leasing/advertised-properties",
    "href": "/leasing#available-properties",
    "mode": "existing"
  },
  {
    "ref": "9.1.1",
    "title": "Residential Listing (Filter)",
    "type": "PT03-B",
    "parent": "9.1",
    "path": "/leasing/advertised-properties/residential-listing-filter",
    "href": "/leasing?type=residential#available-properties",
    "mode": "existing"
  },
  {
    "ref": "9.1.2",
    "title": "Commercial Listing (Filter)",
    "type": "PT03-B",
    "parent": "9.1",
    "path": "/leasing/advertised-properties/commercial-listing-filter",
    "href": "/leasing?type=commercial#available-properties",
    "mode": "existing"
  },
  {
    "ref": "9.1.3",
    "title": "Co-Living Listing (Filter)",
    "type": "PT03-B",
    "parent": "9.1",
    "path": "/leasing/advertised-properties/co-living-listing-filter",
    "href": "/leasing?type=co-living#available-properties",
    "mode": "existing"
  },
  {
    "ref": "9.1.4",
    "title": "Co-Working Listing (Filter)",
    "type": "PT03-B",
    "parent": "9.1",
    "path": "/leasing/advertised-properties/co-working-listing-filter",
    "href": "/leasing?type=co-working#available-properties",
    "mode": "existing"
  },
  {
    "ref": "9.1.5",
    "title": "Other Listings (Filter)",
    "type": "PT03-B",
    "parent": "9.1",
    "path": "/leasing/advertised-properties/other-listings-filter",
    "href": "/leasing?type=other#available-properties",
    "mode": "existing"
  },
  {
    "ref": "9.2",
    "title": "Individual Property Details",
    "type": "PT07-B",
    "parent": "9",
    "path": "/leasing/individual-property-details",
    "href": "/leasing#available-properties",
    "mode": "existing"
  },
  {
    "ref": "9.3",
    "title": "Inspection Registration",
    "type": "PT07-A",
    "parent": "9",
    "path": "/leasing/inspection-registration",
    "href": "/leasing/inspection-registration",
    "mode": "review"
  },
  {
    "ref": "9.4",
    "title": "Applications",
    "type": "PT07-A",
    "parent": "9",
    "path": "/leasing/applications",
    "href": "/leasing/applications",
    "mode": "review"
  },
  {
    "ref": "9.4.1",
    "title": "Residential Applications",
    "type": "PT07-A",
    "parent": "9.4",
    "path": "/leasing/applications/residential-applications",
    "href": "/leasing/applications/residential-applications",
    "mode": "review"
  },
  {
    "ref": "9.4.2",
    "title": "Commercial Applications",
    "type": "PT07-A",
    "parent": "9.4",
    "path": "/leasing/applications/commercial-applications",
    "href": "/leasing/applications/commercial-applications",
    "mode": "review"
  },
  {
    "ref": "9.4.3",
    "title": "Co-Space Applications",
    "type": "PT07-A",
    "parent": "9.4",
    "path": "/leasing/applications/co-space-applications",
    "href": "/leasing/applications/co-space-applications",
    "mode": "review"
  },
  {
    "ref": "10",
    "title": "Subscriptions",
    "type": "PT02-A",
    "parent": null,
    "path": "/subscriptions",
    "href": "/subscriptions",
    "mode": "existing"
  },
  {
    "ref": "10.1",
    "title": "ProInspect Subscriptions",
    "type": "PT06-A",
    "parent": "10",
    "path": "/subscriptions/proinspect-subscriptions",
    "href": "/subscriptions/proinspect-subscriptions",
    "mode": "review"
  },
  {
    "ref": "10.1.1",
    "title": "What Our Subscriptions Are",
    "type": "PT06-A",
    "parent": "10.1",
    "path": "/subscriptions/proinspect-subscriptions/what-our-subscriptions-are",
    "href": "/subscriptions/proinspect-subscriptions/what-our-subscriptions-are",
    "mode": "review"
  },
  {
    "ref": "10.1.2",
    "title": "Why They Are Different",
    "type": "PT06-A",
    "parent": "10.1",
    "path": "/subscriptions/proinspect-subscriptions/why-they-are-different",
    "href": "/subscriptions/proinspect-subscriptions/why-they-are-different",
    "mode": "review"
  },
  {
    "ref": "10.2",
    "title": "Residential Subscriptions",
    "type": "PT04-B",
    "parent": "10",
    "path": "/subscriptions/residential-subscriptions",
    "href": "/subscriptions/residential-subscriptions",
    "mode": "review"
  },
  {
    "ref": "10.2.1",
    "title": "Residential Inspections Subscription",
    "type": "PT05-B",
    "parent": "10.2",
    "path": "/subscriptions/residential-subscriptions/residential-inspections-subscription",
    "href": "/subscriptions/residential-subscriptions/residential-inspections-subscription",
    "mode": "review"
  },
  {
    "ref": "10.2.2",
    "title": "Residential Outsourced Subscription",
    "type": "PT05-B",
    "parent": "10.2",
    "path": "/subscriptions/residential-subscriptions/residential-outsourced-subscription",
    "href": "/subscriptions/residential-subscriptions/residential-outsourced-subscription",
    "mode": "review"
  },
  {
    "ref": "10.3",
    "title": "Commercial Subscriptions",
    "type": "PT04-B",
    "parent": "10",
    "path": "/subscriptions/commercial-subscriptions",
    "href": "/subscriptions/commercial-subscriptions",
    "mode": "review"
  },
  {
    "ref": "10.3.1",
    "title": "Commercial Property Support Subscription",
    "type": "PT05-B",
    "parent": "10.3",
    "path": "/subscriptions/commercial-subscriptions/commercial-property-support-subscription",
    "href": "/subscriptions/commercial-subscriptions/commercial-property-support-subscription",
    "mode": "review"
  },
  {
    "ref": "10.4",
    "title": "Co-Space Subscription",
    "type": "PT04-B",
    "parent": "10",
    "path": "/subscriptions/co-space-subscription",
    "href": "/subscriptions/co-space-subscription",
    "mode": "review"
  },
  {
    "ref": "10.4.1",
    "title": "Co-Living Subscription",
    "type": "PT05-B",
    "parent": "10.4",
    "path": "/subscriptions/co-space-subscription/co-living-subscription",
    "href": "/subscriptions/co-space-subscription/co-living-subscription",
    "mode": "review"
  },
  {
    "ref": "10.4.2",
    "title": "Co-Working Subscription",
    "type": "PT05-B",
    "parent": "10.4",
    "path": "/subscriptions/co-space-subscription/co-working-subscription",
    "href": "/subscriptions/co-space-subscription/co-working-subscription",
    "mode": "review"
  },
  {
    "ref": "10.5",
    "title": "How To Sign Up",
    "type": "PT06-B",
    "parent": "10",
    "path": "/subscriptions/how-to-sign-up",
    "href": "/subscriptions/how-to-sign-up",
    "mode": "review"
  },
  {
    "ref": "10.6",
    "title": "Onboarding Process",
    "type": "PT06-B",
    "parent": "10",
    "path": "/subscriptions/onboarding-process",
    "href": "/subscriptions/onboarding-process",
    "mode": "review"
  },
  {
    "ref": "10.6.1",
    "title": "Residential Subscription Onboarding Process",
    "type": "PT06-B",
    "parent": "10.6",
    "path": "/subscriptions/onboarding-process/residential-subscription-onboarding-process",
    "href": "/subscriptions/onboarding-process/residential-subscription-onboarding-process",
    "mode": "review"
  },
  {
    "ref": "10.6.2",
    "title": "Commercial Subscription Onboarding Process",
    "type": "PT06-B",
    "parent": "10.6",
    "path": "/subscriptions/onboarding-process/commercial-subscription-onboarding-process",
    "href": "/subscriptions/onboarding-process/commercial-subscription-onboarding-process",
    "mode": "review"
  },
  {
    "ref": "10.6.3",
    "title": "Co-Living Subscription Onboarding Process",
    "type": "PT06-B",
    "parent": "10.6",
    "path": "/subscriptions/onboarding-process/co-living-subscription-onboarding-process",
    "href": "/subscriptions/onboarding-process/co-living-subscription-onboarding-process",
    "mode": "review"
  },
  {
    "ref": "10.6.4",
    "title": "Co-Working Subscription Onboarding Process",
    "type": "PT06-B",
    "parent": "10.6",
    "path": "/subscriptions/onboarding-process/co-working-subscription-onboarding-process",
    "href": "/subscriptions/onboarding-process/co-working-subscription-onboarding-process",
    "mode": "review"
  },
  {
    "ref": "10.7",
    "title": "Subscription Terms",
    "type": "PT06-C",
    "parent": "10",
    "path": "/subscriptions/subscription-terms",
    "href": "/subscription-terms",
    "mode": "existing"
  },
  {
    "ref": "11",
    "title": "Information",
    "type": "PT02-B",
    "parent": null,
    "path": "/information",
    "href": "/information",
    "mode": "existing"
  },
  {
    "ref": "11.1",
    "title": "About Us",
    "type": "PT06-A",
    "parent": "11",
    "path": "/information/about-us",
    "href": "/about",
    "mode": "existing"
  },
  {
    "ref": "11.1.1",
    "title": "What We Do",
    "type": "PT06-A",
    "parent": "11.1",
    "path": "/information/about-us/what-we-do",
    "href": "/information/about-us/what-we-do",
    "mode": "review"
  },
  {
    "ref": "11.1.2",
    "title": "Who We Help",
    "type": "PT06-A",
    "parent": "11.1",
    "path": "/information/about-us/who-we-help",
    "href": "/who-we-help",
    "mode": "existing"
  },
  {
    "ref": "11.1.3",
    "title": "Where We Service",
    "type": "PT06-A",
    "parent": "11.1",
    "path": "/information/about-us/where-we-service",
    "href": "/areas-we-service",
    "mode": "existing"
  },
  {
    "ref": "11.1.4",
    "title": "The ProInspect Difference",
    "type": "PT06-A",
    "parent": "11.1",
    "path": "/information/about-us/the-proinspect-difference",
    "href": "/why-proinspect",
    "mode": "existing"
  },
  {
    "ref": "11.2",
    "title": "Help Centre",
    "type": "PT03-C",
    "parent": "11",
    "path": "/information/help-centre",
    "href": "/help-centre",
    "mode": "existing"
  },
  {
    "ref": "11.2.1",
    "title": "Residential Help Centre",
    "type": "PT03-C",
    "parent": "11.2",
    "path": "/information/help-centre/residential-help-centre",
    "href": "/information/help-centre/residential-help-centre",
    "mode": "review"
  },
  {
    "ref": "11.2.2",
    "title": "Commercial Help Centre",
    "type": "PT03-C",
    "parent": "11.2",
    "path": "/information/help-centre/commercial-help-centre",
    "href": "/information/help-centre/commercial-help-centre",
    "mode": "review"
  },
  {
    "ref": "11.2.3",
    "title": "Co-Spaces Help Centre",
    "type": "PT03-C",
    "parent": "11.2",
    "path": "/information/help-centre/co-spaces-help-centre",
    "href": "/information/help-centre/co-spaces-help-centre",
    "mode": "review"
  },
  {
    "ref": "11.2.4",
    "title": "Maintenance Help Centre",
    "type": "PT03-C",
    "parent": "11.2",
    "path": "/information/help-centre/maintenance-help-centre",
    "href": "/information/help-centre/maintenance-help-centre",
    "mode": "review"
  },
  {
    "ref": "11.2.5",
    "title": "Construction Help Centre",
    "type": "PT03-C",
    "parent": "11.2",
    "path": "/information/help-centre/construction-help-centre",
    "href": "/information/help-centre/construction-help-centre",
    "mode": "review"
  },
  {
    "ref": "11.2.6",
    "title": "Modular Help Centre",
    "type": "PT03-C",
    "parent": "11.2",
    "path": "/information/help-centre/modular-help-centre",
    "href": "/information/help-centre/modular-help-centre",
    "mode": "review"
  },
  {
    "ref": "11.2.7",
    "title": "Tenants Help Centre",
    "type": "PT03-C",
    "parent": "11.2",
    "path": "/information/help-centre/tenants-help-centre",
    "href": "/information/help-centre/tenants-help-centre",
    "mode": "review"
  },
  {
    "ref": "11.2.8",
    "title": "Leasing Help Centre",
    "type": "PT03-C",
    "parent": "11.2",
    "path": "/information/help-centre/leasing-help-centre",
    "href": "/information/help-centre/leasing-help-centre",
    "mode": "review"
  },
  {
    "ref": "11.2.9",
    "title": "Subscription Help Centre",
    "type": "PT03-C",
    "parent": "11.2",
    "path": "/information/help-centre/subscription-help-centre",
    "href": "/information/help-centre/subscription-help-centre",
    "mode": "review"
  },
  {
    "ref": "11.3",
    "title": "Resources",
    "type": "PT03-C",
    "parent": "11",
    "path": "/information/resources",
    "href": "/resources",
    "mode": "existing"
  },
  {
    "ref": "11.3.1",
    "title": "Residential Resources",
    "type": "PT03-C",
    "parent": "11.3",
    "path": "/information/resources/residential-resources",
    "href": "/information/resources/residential-resources",
    "mode": "review"
  },
  {
    "ref": "11.3.2",
    "title": "Commercial Resources",
    "type": "PT03-C",
    "parent": "11.3",
    "path": "/information/resources/commercial-resources",
    "href": "/information/resources/commercial-resources",
    "mode": "review"
  },
  {
    "ref": "11.3.3",
    "title": "Co-Spaces Resources",
    "type": "PT03-C",
    "parent": "11.3",
    "path": "/information/resources/co-spaces-resources",
    "href": "/information/resources/co-spaces-resources",
    "mode": "review"
  },
  {
    "ref": "11.3.4",
    "title": "Maintenance Resources",
    "type": "PT03-C",
    "parent": "11.3",
    "path": "/information/resources/maintenance-resources",
    "href": "/information/resources/maintenance-resources",
    "mode": "review"
  },
  {
    "ref": "11.3.5",
    "title": "Construction Resources",
    "type": "PT03-C",
    "parent": "11.3",
    "path": "/information/resources/construction-resources",
    "href": "/information/resources/construction-resources",
    "mode": "review"
  },
  {
    "ref": "11.3.6",
    "title": "Modular Resources",
    "type": "PT03-C",
    "parent": "11.3",
    "path": "/information/resources/modular-resources",
    "href": "/information/resources/modular-resources",
    "mode": "review"
  },
  {
    "ref": "11.3.7",
    "title": "Tenants Resources",
    "type": "PT03-C",
    "parent": "11.3",
    "path": "/information/resources/tenants-resources",
    "href": "/information/resources/tenants-resources",
    "mode": "review"
  },
  {
    "ref": "11.4",
    "title": "Legal",
    "type": "PT03-C",
    "parent": "11",
    "path": "/information/legal",
    "href": "/information/legal",
    "mode": "review"
  },
  {
    "ref": "11.4.1",
    "title": "Website Terms",
    "type": "PT06-C",
    "parent": "11.4",
    "path": "/information/legal/website-terms",
    "href": "/website-terms",
    "mode": "existing"
  },
  {
    "ref": "11.4.2",
    "title": "Privacy Policy",
    "type": "PT06-C",
    "parent": "11.4",
    "path": "/information/legal/privacy-policy",
    "href": "/privacy",
    "mode": "existing"
  },
  {
    "ref": "11.4.3",
    "title": "Disclosure on Services",
    "type": "PT06-C",
    "parent": "11.4",
    "path": "/information/legal/disclosure-on-services",
    "href": "/service-scopes",
    "mode": "existing"
  },
  {
    "ref": "11.4.4",
    "title": "Engagement Terms and Conditions",
    "type": "PT06-C",
    "parent": "11.4",
    "path": "/information/legal/engagement-terms-and-conditions",
    "href": "/terms",
    "mode": "existing"
  },
  {
    "ref": "11.4.5",
    "title": "Subscription Terms",
    "type": "PT06-C",
    "parent": "11.4",
    "path": "/information/legal/subscription-terms",
    "href": "/subscription-terms",
    "mode": "existing"
  },
  {
    "ref": "11.4.6",
    "title": "Booking and Refunds Terms",
    "type": "PT06-C",
    "parent": "11.4",
    "path": "/information/legal/booking-and-refunds-terms",
    "href": "/booking-policy",
    "mode": "existing"
  },
  {
    "ref": "11.5",
    "title": "Contact Us",
    "type": "PT07-A",
    "parent": "11",
    "path": "/information/contact-us",
    "href": "/contact",
    "mode": "existing"
  },
  {
    "ref": "11.5.1",
    "title": "Contact Us Form",
    "type": "PT07-A",
    "parent": "11.5",
    "path": "/information/contact-us/contact-us-form",
    "href": "/contact",
    "mode": "existing"
  },
  {
    "ref": "11.5.2",
    "title": "Book A Discovery Call",
    "type": "PT07-A",
    "parent": "11.5",
    "path": "/information/contact-us/book-a-discovery-call",
    "href": "/information/contact-us/book-a-discovery-call",
    "mode": "review"
  },
  {
    "ref": "12",
    "title": "Contact Us",
    "type": "PT07-A",
    "parent": null,
    "path": "/contact-us",
    "href": "/contact",
    "mode": "existing"
  }
];
export const v2Children = (ref:string) => V2_PAGES.filter(p=>p.parent===ref);
export const v2ByRef = (ref:string) => V2_PAGES.find(p=>p.ref===ref);
export const v2ByPath = (path:string) => V2_PAGES.find(p=>p.path===path);
export const v2ReviewPath = (path:string) => V2_PAGES.some(p=>p.mode==='review'&&p.path===path);
export const V2_PRIMARY = V2_PAGES.filter(p=>p.parent===null && p.ref!=='1'&&p.ref!=='12');
export const V2_SECONDARY = Object.fromEntries(V2_PRIMARY.map(p=>[p.href,v2Children(p.ref).map(c=>({label:c.title,href:c.href}))]));

/** Alias paths preserve sitemap navigation without duplicating canonical pages. */
export const V2_ALIASES = V2_PAGES.filter(p=>p.mode!=='review'&&p.path!==p.href&&p.path!=='/');
export const v2EditorialPath = (path:string) => v2ReviewPath(path)||V2_ALIASES.some(p=>p.path===path);

/** Residential market launch projection. Keep the original register for archival and historical links. */
const DEFERRED_REFS = ['3','6','7','10','4.3','4.4.2','4.5.2','4.6.2','9.1.2','9.1.4','9.1.5','9.4.2','11.2.2','11.2.5','11.2.6','11.2.9','11.3.2','11.3.5','11.3.6'] as const;
export const isLaunchPage = (p: V2Page): boolean => !DEFERRED_REFS.some(ref => p.ref===ref || p.ref.startsWith(ref+'.'));
function coLivingPath(path:string):string {
 return path.replace(/^\/co-spaces\/co-living\//,'/co-living/').replace(/co-spaces?/g,'co-living').replace('what-are-co-living','what-is-co-living');
}
const launchTitles:Record<string,string>={'4':'Co-Living','4.1':'What Is Co-Living?','4.6.1':'Co-Living Service Inclusions','4.7':'Co-Living Set-Up','4.8':'The ProInspect Co-Living Offer','4.8.1':'How the Co-Living Offer Works','4.9':'Book a Co-Living Discovery Call','5.4':'Residential Refurbishments','9.4.3':'Co-Living Applications','11.2.3':'Co-Living Help Centre','11.3.3':'Co-Living Resources'};
function launchPage(p:V2Page):V2Page {
 const title=launchTitles[p.ref]??p.title;
 const href=['2.11.1','2.11.2'].includes(p.ref)?'/residential/subscriptions':p.ref==='4'?'/co-living':p.ref==='5.4'?'/maintenance/residential-refurbishments':coLivingPath(p.href);
 const path=p.mode==='review'?href:p.ref==='4'?'/co-living':p.path;
 return {...p,title,path,href};
}
export const V2_LAUNCH_PAGES=V2_PAGES.filter(isLaunchPage).map(launchPage);
export const V2_LAUNCH_PRIMARY=V2_LAUNCH_PAGES.filter(p=>p.parent===null&&p.ref!=='1'&&p.ref!=='12');
export const v2LaunchByRef=(ref:string)=>V2_LAUNCH_PAGES.find(p=>p.ref===ref);
export const v2LaunchByPath=(path:string)=>V2_LAUNCH_PAGES.find(p=>p.path===path&&p.mode==='review');
export const v2LaunchReviewPath=(path:string)=>Boolean(v2LaunchByPath(path));
/** The previous section URLs redirect to the corresponding Co-Living page, not to archived offerings. */
export const V2_LAUNCH_ALIASES=V2_PAGES.filter(isLaunchPage).flatMap(original=>{
 const p=launchPage(original);
 const target=p.mode==='review'?p.path:p.href;
 return original.path!==target&&original.path!=='/'?[{...p,path:original.path,href:target,mode:'alias' as const}]:[];
});
export const v2LaunchChildren=(ref:string)=>V2_LAUNCH_PAGES.filter(p=>ref==='4'?(p.parent==='4'&&p.ref!=='4.2'||p.parent==='4.2'):p.parent===ref);
export const V2_LAUNCH_SECONDARY=Object.fromEntries(V2_LAUNCH_PRIMARY.map(p=>[p.href,v2LaunchChildren(p.ref).map(c=>({label:c.title,href:c.href}))]));
const archivedPaths=new Set(V2_PAGES.filter(p=>!isLaunchPage(p)).flatMap(p=>[p.path,coLivingPath(p.path)]));
export function isLaunchArchivedPath(pathname:string):boolean {
 let path:string;
 try{path=decodeURIComponent(pathname).replace(/\.data$/,'').replace(/\/+$/,'')||'/';}catch{return true;}
 const prefixes=['/commercial','/construction','/modular','/subscriptions','/co-spaces/co-working','/co-living/co-working','/who-we-help/student-accommodation-operators','/who-we-help/building-operators'];
 return archivedPaths.has(path)||prefixes.some(prefix=>path===prefix||path.startsWith(prefix+'/'))||path==='/sectors/commercial';
}
