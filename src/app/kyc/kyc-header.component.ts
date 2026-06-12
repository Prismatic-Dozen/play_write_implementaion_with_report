import { Component, Input } from '@angular/core';
import { CardModule } from 'primeng/card';
import { TagModule } from 'primeng/tag';

@Component({
  selector: 'app-kyc-header',
  imports: [CardModule, TagModule],
  template: `
    <p-card styleClass="overflow-hidden border border-slate-200 shadow-xl shadow-slate-900/10">
      <ng-template pTemplate="header">
        <div class="h-1.5 bg-blue-700"></div>
      </ng-template>

      <div class="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
        <div>
          <p class="mb-2 text-xs font-bold uppercase tracking-wider text-blue-700">
            State Bank of India style workflow
          </p>
          <h1 class="text-3xl font-bold tracking-normal text-slate-950 sm:text-4xl">
            Customer KYC Application
          </h1>
          <p class="mt-3 max-w-2xl leading-7 text-slate-600">
            Capture identity, background, and certificate details, then generate a PDF copy for branch review.
          </p>
        </div>

        <div class="rounded-lg border border-slate-200 bg-slate-50 p-4">
          <span class="block text-sm font-bold text-slate-600">Application status</span>
          <p-tag
            styleClass="mt-2"
            [severity]="submitted ? 'success' : 'info'"
            [value]="submitted ? 'Saved for review' : 'Draft in progress'"
          />
        </div>
      </div>
    </p-card>
  `,
})
export class KycHeaderComponent {
  @Input({ required: true }) submitted = false;
}
