export const UNIVERSAL_APPLICANT_FIELDS = [
  { id: 'first_name', label: 'First Name', type: 'text', required: true },
  { id: 'middle_name', label: 'Middle Name (Optional)', type: 'text', required: false },
  { id: 'last_name', label: 'Last Name', type: 'text', required: true },
  { id: 'dob', label: 'Date of Birth', type: 'date', required: true },
  { id: 'gender', label: 'Gender', type: 'select', options: ['Male', 'Female', 'Other'], required: true },
  { id: 'nationality', label: 'Nationality', type: 'text', required: true },
  { id: 'national_id', label: 'National ID Number', type: 'text', required: true },
  { id: 'passport_no', label: 'Passport Number', type: 'text', required: false },
  { id: 'phone', label: 'Phone Number', type: 'tel', required: true },
  { id: 'alt_phone', label: 'Alternative Phone', type: 'tel', required: false },
  { id: 'email', label: 'Email Address', type: 'email', required: true },
  { id: 'address', label: 'Residential Address', type: 'text', required: true },
  { id: 'location_info', label: 'County / City / District', type: 'text', required: true },
  { id: 'postal_address', label: 'Postal Address', type: 'text', required: false },
  { id: 'occupation', label: 'Occupation', type: 'text', required: true },
  { id: 'marital_status', label: 'Marital Status', type: 'select', options: ['Single', 'Married', 'Divorced', 'Widowed'], required: true },
  { id: 'id_type', label: 'National ID Type', type: 'select', options: ['Biometric', 'Voter ID', 'Driver License'], required: true },
  { id: 'id_issue_date', label: 'ID Date Issued', type: 'date', required: true },
  { id: 'id_expiry_date', label: 'ID Expiry Date', type: 'date', required: true },
  { id: 'emergency_contact', label: 'Emergency Contact Name', type: 'text', required: true },
  { id: 'emergency_phone', label: 'Emergency Contact Phone', type: 'tel', required: true },
  { id: 'emergency_relation', label: 'Relationship', type: 'text', required: true },
];

export const SERVICE_SPECIFIC_SCHEMAS: any = {
  /* 1. CIVIL REGISTRY */
  'birth-cert': {
    name: 'Birth Certificate',
    sections: [
      { id: 'child_full_name', label: 'Child Full Name', type: 'text', required: true },
      { id: 'child_dob', label: 'Date of Birth', type: 'date', required: true },
      { id: 'child_tob', label: 'Time of Birth', type: 'text', required: true },
      { id: 'birth_place', label: 'Place of Birth', type: 'text', required: true },
      { id: 'hospital', label: 'Hospital / Birth Center', type: 'text', required: true },
      { id: 'child_gender', label: 'Gender', type: 'select', options: ['Male', 'Female'], required: true },
      { id: 'father_name', label: 'Father Full Name', type: 'text', required: true },
      { id: 'mother_name', label: 'Mother Full Name', type: 'text', required: true },
      { id: 'parent_nid', label: 'Parent National ID', type: 'text', required: true },
      { id: 'informant_name', label: 'Informant Name', type: 'text', required: true },
      { id: 'informant_relation', label: 'Relationship to Child', type: 'text', required: true },
      { id: 'reg_type', label: 'Birth Registration Type', type: 'select', options: ['Normal', 'Late'], required: true },
      { id: 'parent_nid_card', label: 'Upload National ID Card (Optional)', type: 'file', required: false },
    ]
  },
  'marriage-license': {
    name: 'Marriage Certificate',
    sections: [
      { id: 'spouse_1_name', label: 'Spouse 1 Full Name', type: 'text', required: true },
      { id: 'spouse_2_name', label: 'Spouse 2 Full Name', type: 'text', required: true },
      { id: 'marriage_date', label: 'Marriage Date', type: 'date', required: true },
      { id: 'marriage_loc', label: 'Marriage Location', type: 'text', required: true },
      { id: 'marriage_type', label: 'Marriage Type', type: 'select', options: ['Civil', 'Traditional', 'Customary'], required: true },
      { id: 'witness_1', label: 'Witness 1', type: 'text', required: true },
      { id: 'witness_2', label: 'Witness 2', type: 'text', required: true },
      { id: 'registrar', label: 'Registrar Name', type: 'text', required: true },
    ]
  },
  'death-cert': {
    name: 'Death Certificate',
    sections: [
      { id: 'deceased_name', label: 'Deceased Full Name', type: 'text', required: true },
      { id: 'dod', label: 'Date of Death', type: 'date', required: true },
      { id: 'pod', label: 'Place of Death', type: 'text', required: true },
      { id: 'cause', label: 'Cause of Death', type: 'text', required: true },
      { id: 'informant', label: 'Informant Name', type: 'text', required: true },
      { id: 'relation', label: 'Relationship', type: 'text', required: true },
      { id: 'medical_officer', label: 'Medical Officer', type: 'text', required: true },
    ]
  },

  /* 2. IMMIGRATION */
  'passport-standard': {
    name: 'Passport Application',
    sections: [
      { id: 'pass_type', label: 'Passport Type', type: 'select', options: ['Ordinary', 'Diplomatic', 'Service'], required: true },
      { id: 'app_type', label: 'Application Type', type: 'select', options: ['New', 'Renewal', 'Replacement'], required: true },
      { id: 'reason', label: 'Reason for Application', type: 'text', required: true },
      { id: 'dest', label: 'Travel Destination', type: 'text', required: true },
      { id: 'travel_date', label: 'Expected Travel Date', type: 'date', required: true },
      { id: 'old_pass', label: 'Old Passport Number', type: 'text' },
      { id: 'lost_reason', label: 'Lost / Damaged Reason', type: 'text' },
      { id: 'pob', label: 'Place of Birth', type: 'text', required: true },
      { id: 'emp', label: 'Employer', type: 'text', required: true },
      { id: 'ext_contact', label: 'Emergency Contact Abroad', type: 'text', required: true },
    ]
  },
  'visa-on-arrival': {
    name: 'Visa Application',
    sections: [
      { id: 'visa_type', label: 'Visa Type', type: 'select', options: ['Tourist', 'Business', 'Official'], required: true },
      { id: 'purpose', label: 'Purpose of Visit', type: 'text', required: true },
      { id: 'duration', label: 'Duration of Stay', type: 'text', required: true },
      { id: 'sponsor', label: 'Sponsor Name', type: 'text', required: true },
      { id: 'host', label: 'Host Address', type: 'text', required: true },
      { id: 'origin', label: 'Country of Origin', type: 'text', required: true },
      { id: 'entry', label: 'Entry Point', type: 'text', required: true },
    ]
  },

  /* 3. BUSINESS */
  'business-reg': {
    name: 'Business Registration',
    sections: [
      { id: 'b_name', label: 'Business Name', type: 'text', required: true },
      { id: 'b_type', label: 'Business Type', type: 'select', options: ['Sole Prop', 'LLC', 'Corp', 'NGO'], required: true },
      { id: 'sector', label: 'Industry Sector', type: 'text', required: true },
      { id: 'tin', label: 'TIN', type: 'text', required: true },
      { id: 'capital', label: 'Initial Capital', type: 'number', required: true },
      { id: 'nature', label: 'Nature of Business', type: 'text', required: true },
    ]
  },

  /* 4. TAX */
  'tin-reg': {
    name: 'TIN Registration',
    sections: [
      { id: 'entity', label: 'Individual / Company', type: 'select', options: ['Individual', 'Company'], required: true },
      { id: 'b_cat', label: 'Business Category', type: 'text', required: true },
      { id: 'revenue', label: 'Expected Annual Revenue', type: 'number', required: true },
    ]
  },

  /* 5. LEGAL */
  'police-clearance': {
    name: 'Police Clearance',
    sections: [
      { id: 'reason', label: 'Reason for Request', type: 'text', required: true },
      { id: 'country', label: 'Country of Use', type: 'text', required: true },
      { id: 'biometric_consent', label: 'Biometric Consent', type: 'select', options: ['Yes', 'No'], required: true },
    ]
  },

  /* 6. HEALTH */
  'health-cert': {
    name: 'Health Certificate',
    sections: [
      { id: 'facility', label: 'Medical Facility', type: 'text', required: true },
      { id: 'physician', label: 'Attending Physician', type: 'text', required: true },
      { id: 'results', label: 'Test Results', type: 'text', required: true },
    ]
  },

  /* 7. LOCAL GOVT */
  'building-permit': {
    name: 'Building Permit',
    sections: [
      { id: 'owner', label: 'Property Owner Name', type: 'text', required: true },
      { id: 'title', label: 'Land Title Number', type: 'text', required: true },
      { id: 'cost', label: 'Estimated Cost', type: 'number', required: true },
    ]
  }
};
