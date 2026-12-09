/**
 * Options for the contact form's treatment-of-interest field.
 *
 * Kept as a static list (not derived from pricing.ts) so the contact form's client
 * bundle carries no prices. Weight loss is offered as one neutral "Medical Weight Loss"
 * option: paid pages must not name prescription medications. The value is saved as-is
 * to the Leads "Treatment Interest" text field.
 */
export const TREATMENT_INTEREST_OPTIONS = [
  "Injectables",
  "Daxxify",
  "Dermal Fillers",
  "Sculptra",
  "RF Microneedling",
  "Fractional CO2 Laser",
  "Facials",
  "Glo2Facial",
  "Facials and Peels",
  "Chemical Peels",
  "Medical Weight Loss",
  "Hormone Optimization",
  "IV Therapy",
  "Laser and Light Treatments",
  "Laser Hair Removal",
  "IPL Photofacial",
  "Peptide Therapy",
  "Hair Restoration",
  "Body Treatments",
  "Skincare Treatments",
  "Wellness",
  "Memberships",
  "Other / Not sure",
];
