import { SafeResourceUrl } from '@angular/platform-browser';

export type KycStep = 'common' | 'background' | 'certificates';

export interface KycStepItem {
  id: KycStep;
  label: string;
  hint: string;
}

export interface KycForm {
  fullName: string;
  customerId: string;
  dateOfBirth: string | Date;
  gender: string;
  mobile: string;
  email: string;
  address: string;
  city: string;
  state: string;
  pinCode: string;
  occupation: string;
  incomeRange: string;
  taxResident: string;
  panNumber: string;
  aadhaarNumber: string;
  accountPurpose: string;
  politicallyExposed: string;
  nomineeName: string;
  declarationAccepted: boolean;
}

export interface KycPdfView {
  submitted: boolean;
  previewUrl: SafeResourceUrl;
  customerName: string;
}
