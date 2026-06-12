import { Component } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { BackgroundInfoFormComponent } from './kyc/background-info-form.component';
import { CertificatesFormComponent } from './kyc/certificates-form.component';
import { CommonInfoFormComponent } from './kyc/common-info-form.component';
import { KycActionsComponent } from './kyc/kyc-actions.component';
import { KycHeaderComponent } from './kyc/kyc-header.component';
import { KycPdfPreviewComponent } from './kyc/kyc-pdf-preview.component';
import { KycStepperComponent } from './kyc/kyc-stepper.component';
import { KycForm, KycStep, KycStepItem } from './kyc/kyc.models';

@Component({
  selector: 'app-root',
  imports: [
    BackgroundInfoFormComponent,
    CertificatesFormComponent,
    CommonInfoFormComponent,
    FormsModule,
    KycActionsComponent,
    KycHeaderComponent,
    KycPdfPreviewComponent,
    KycStepperComponent,
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  readonly steps: KycStepItem[] = [
    { id: 'common', label: 'Common Info', hint: 'Identity and contact' },
    { id: 'background', label: 'Background', hint: 'Occupation and tax' },
    { id: 'certificates', label: 'Certificates', hint: 'Uploads and declaration' },
  ];

  readonly documentLabels: Record<string, string> = {
    photo: 'Passport size photo',
    panCard: 'PAN card',
    aadhaarCard: 'Aadhaar card',
    addressProof: 'Address proof',
    signature: 'Signature specimen',
  };

  activeStep: KycStep = 'common';
  submitted = false;
  pdfUrl = '';
  pdfPreviewUrl: SafeResourceUrl = '';
  uploadedDocuments: Record<string, string> = {};

  form: KycForm = {
    fullName: '',
    customerId: '',
    dateOfBirth: '',
    gender: '',
    mobile: '',
    email: '',
    address: '',
    city: '',
    state: '',
    pinCode: '',
    occupation: '',
    incomeRange: '',
    taxResident: 'India',
    panNumber: '',
    aadhaarNumber: '',
    accountPurpose: '',
    politicallyExposed: 'No',
    nomineeName: '',
    declarationAccepted: false,
  };

  constructor(private readonly sanitizer: DomSanitizer) {}

  setStep(step: KycStep): void {
    this.activeStep = step;
  }

  nextStep(): void {
    const currentIndex = this.steps.findIndex((step) => step.id === this.activeStep);
    this.activeStep = this.steps[Math.min(currentIndex + 1, this.steps.length - 1)].id;
  }

  previousStep(): void {
    const currentIndex = this.steps.findIndex((step) => step.id === this.activeStep);
    this.activeStep = this.steps[Math.max(currentIndex - 1, 0)].id;
  }

  handleDocumentUpload(event: { key: string; files: File[] }): void {
    const file = event.files[0];
    const key = event.key;
    this.uploadedDocuments[key] = file ? `${file.name} (${this.formatBytes(file.size)})` : '';
  }

  saveKyc(): void {
    this.submitted = true;
    if (this.pdfUrl) {
      URL.revokeObjectURL(this.pdfUrl);
    }

    const pdfBlob = this.createPdf();
    this.pdfUrl = URL.createObjectURL(pdfBlob);
    this.pdfPreviewUrl = this.sanitizer.bypassSecurityTrustResourceUrl(this.pdfUrl);
  }

  downloadPdf(): void {
    if (!this.pdfUrl) {
      this.saveKyc();
    }

    const link = document.createElement('a');
    link.href = this.pdfUrl;
    link.download = `sbi-kyc-${this.form.fullName || 'application'}.pdf`;
    link.click();
  }

  private createPdf(): Blob {
    const lines = [
      'State Bank of India - Customer KYC Application',
      `Generated on: ${new Date().toLocaleString()}`,
      '',
      'Common Information',
      `Full name: ${this.form.fullName}`,
      `Customer ID / CIF: ${this.form.customerId}`,
      `Date of birth: ${this.formatDate(this.form.dateOfBirth)}`,
      `Gender: ${this.form.gender}`,
      `Mobile: ${this.form.mobile}`,
      `Email: ${this.form.email}`,
      `Address: ${this.form.address}, ${this.form.city}, ${this.form.state} - ${this.form.pinCode}`,
      '',
      'Background',
      `Occupation: ${this.form.occupation}`,
      `Annual income: ${this.form.incomeRange}`,
      `Tax residency: ${this.form.taxResident}`,
      `PAN: ${this.form.panNumber}`,
      `Aadhaar: ${this.maskAadhaar(this.form.aadhaarNumber)}`,
      `Account purpose: ${this.form.accountPurpose}`,
      `Politically exposed person: ${this.form.politicallyExposed}`,
      `Nominee: ${this.form.nomineeName}`,
      '',
      'Certificates and Documents',
      ...Object.entries(this.documentLabels).map(([key, label]) => {
        return `${label}: ${this.uploadedDocuments[key] || 'Not uploaded'}`;
      }),
      '',
      `Declaration accepted: ${this.form.declarationAccepted ? 'Yes' : 'No'}`,
      '',
      'This PDF is generated from the customer-entered KYC form for branch review.',
    ];

    return new Blob([this.buildSimplePdf(lines)], { type: 'application/pdf' });
  }

  private buildSimplePdf(lines: string[]): string {
    const escapedLines = lines.flatMap((line) => this.wrapLine(line, 86));
    const contentLines = ['BT', '/F1 11 Tf', '50 790 Td', '14 TL'];

    escapedLines.forEach((line, index) => {
      if (index > 0) {
        contentLines.push('T*');
      }
      contentLines.push(`(${this.escapePdfText(line)}) Tj`);
    });

    contentLines.push('ET');
    const stream = contentLines.join('\n');
    const objects = [
      '1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n',
      '2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n',
      '3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 842] /Resources << /Font << /F1 4 0 R >> >> /Contents 5 0 R >>\nendobj\n',
      '4 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n',
      `5 0 obj\n<< /Length ${stream.length} >>\nstream\n${stream}\nendstream\nendobj\n`,
    ];

    let pdf = '%PDF-1.4\n';
    const offsets = [0];
    for (const object of objects) {
      offsets.push(pdf.length);
      pdf += object;
    }

    const xrefOffset = pdf.length;
    pdf += `xref\n0 ${objects.length + 1}\n`;
    pdf += '0000000000 65535 f \n';
    offsets.slice(1).forEach((offset) => {
      pdf += `${offset.toString().padStart(10, '0')} 00000 n \n`;
    });
    pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`;
    return pdf;
  }

  private wrapLine(line: string, maxLength: number): string[] {
    if (line.length <= maxLength) {
      return [line];
    }

    const chunks: string[] = [];
    let remaining = line;
    while (remaining.length > maxLength) {
      const splitAt = remaining.lastIndexOf(' ', maxLength);
      const index = splitAt > 0 ? splitAt : maxLength;
      chunks.push(remaining.slice(0, index));
      remaining = remaining.slice(index).trimStart();
    }
    chunks.push(remaining);
    return chunks;
  }

  private escapePdfText(value: string): string {
    return value.replace(/\\/g, '\\\\').replace(/\(/g, '\\(').replace(/\)/g, '\\)');
  }

  private maskAadhaar(value: string): string {
    return value ? `XXXX XXXX ${value.slice(-4)}` : '';
  }

  private formatDate(value: string | Date): string {
    if (!value) {
      return '';
    }

    return typeof value === 'string' ? value : value.toISOString().slice(0, 10);
  }

  private formatBytes(bytes: number): string {
    if (bytes < 1024) {
      return `${bytes} B`;
    }
    return `${(bytes / 1024).toFixed(1)} KB`;
  }
}
