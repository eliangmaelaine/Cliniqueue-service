export interface Contact {
  email: string;
  mobileNumber: string;
  telNo: string;
}

export interface EmergencyContact {
  name: string;
  mobileNo: string;
  relationship: string;
}

export interface InsuranceInfo {
  provider: string;
  policyNo: string;
  coverageType: string;
}

export interface PaymentInfo {
  cardNo: string;
  expiresIn: string;
  expiryDateISO: string;
  cardHolder: string;
  issuingBank: string;
}

export interface MedicalLicense {
  licenseId: string;
  licenseNumber: string;
  firstName: string;
  middleName: string;
  lastName: string;
  fullName: string;
  profession: string;
  specialization: string;
  issuingAuthority: string;
  issueDate: string;
  expiryDate: string;
  status: "ACTIVE" | "INACTIVE";
}

export interface Metadata {
  createdAt: string;
  createdBy: string;
  tags: string[];
}

export interface IInternalUser {
  _id: string;
  name: string;
  gender: string;
  displayName: string;
  contact: Contact;
  bloodType: string;
  emergencyContact: EmergencyContact;
  medicalHistory: string;
  insuranceInfo: InsuranceInfo;
  paymentInfo: PaymentInfo;
  medicalLicense: MedicalLicense;
  metadata: Metadata;
}