import { Component, EventEmitter, Input, Output } from '@angular/core';
import { SafeResourceUrl } from '@angular/platform-browser';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';

@Component({
  selector: 'app-kyc-pdf-preview',
  imports: [ButtonModule, CardModule],
  template: `
    @if (submitted) {
      <p-card styleClass="border border-slate-200 shadow-xl shadow-slate-900/10" data-testid="pdf-panel">
        <div class="grid grid-cols-1 gap-4 md:grid-cols-[1fr_auto]">
          <div>
            <p class="mb-2 text-xs font-bold uppercase tracking-wider text-blue-700">Generated PDF</p>
            <h2 class="text-2xl font-bold tracking-normal text-slate-950">{{ customerName || 'Customer' }} KYC copy</h2>
          </div>
          <p-button type="button" label="Download PDF" icon="pi pi-download" (onClick)="download.emit()" />
          <object
            class="h-[520px] w-full rounded-md border border-slate-200 md:col-span-2"
            [data]="previewUrl"
            type="application/pdf"
            aria-label="Generated KYC PDF preview"
          >
            <p>Your browser cannot preview this PDF. Use the download button to save it.</p>
          </object>
        </div>
      </p-card>
    }
  `,
})
export class KycPdfPreviewComponent {
  @Input({ required: true }) submitted = false;
  @Input({ required: true }) previewUrl: SafeResourceUrl = '';
  @Input({ required: true }) customerName = '';
  @Output() download = new EventEmitter<void>();
}
