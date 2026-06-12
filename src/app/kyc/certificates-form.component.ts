import { KeyValuePipe } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CardModule } from 'primeng/card';
import { CheckboxModule } from 'primeng/checkbox';
import { FileSelectEvent, FileUploadModule } from 'primeng/fileupload';
import { KycForm } from './kyc.models';

@Component({
  selector: 'app-certificates-form',
  imports: [CardModule, CheckboxModule, FileUploadModule, FormsModule, KeyValuePipe],
  template: `
    <p-card styleClass="border border-slate-200 shadow-xl shadow-slate-900/10">
      <div class="mb-6 border-b border-slate-200 pb-4">
        <p class="mb-2 text-xs font-bold uppercase tracking-wider text-blue-700">Part 3</p>
        <h2 class="text-2xl font-bold tracking-normal text-slate-950">Certificates and uploads</h2>
      </div>

      <div class="grid grid-cols-1 gap-5 md:grid-cols-3">
        @for (document of documentLabels | keyvalue; track document.key) {
          <div class="rounded-lg border border-dashed border-slate-300 bg-slate-50 p-4">
            <label class="mb-3 block text-sm font-bold text-slate-700">{{ document.value }}</label>
            <p-fileupload
              mode="basic"
              chooseIcon="pi pi-upload"
              chooseLabel="Choose file"
              [auto]="false"
              [customUpload]="true"
              accept=".pdf,.jpg,.jpeg,.png"
              styleClass="w-full"
              (onSelect)="documentSelected.emit({ key: document.key, files: $event.files })"
            />
            <small class="mt-3 block [overflow-wrap:anywhere] text-slate-500">
              {{ uploadedDocuments[document.key] || 'PDF, JPG, or PNG accepted' }}
            </small>
          </div>
        }
      </div>

      <div class="mt-6 flex items-start gap-3 rounded-lg border border-slate-200 bg-slate-50 p-4">
        <p-checkbox
          data-testid="declaration-checkbox"
          inputId="declarationAccepted"
          name="declarationAccepted"
          [(ngModel)]="form.declarationAccepted"
          [binary]="true"
          required
        />
        <label for="declarationAccepted" class="text-sm font-bold leading-6 text-slate-700">
          I confirm that the details and uploaded documents are true and may be used for KYC verification.
        </label>
      </div>
    </p-card>
  `,
})
export class CertificatesFormComponent {
  @Input({ required: true }) form!: KycForm;
  @Input({ required: true }) documentLabels: Record<string, string> = {};
  @Input({ required: true }) uploadedDocuments: Record<string, string> = {};
  @Output() documentSelected = new EventEmitter<{ key: string; files: FileSelectEvent['files'] }>();
}
