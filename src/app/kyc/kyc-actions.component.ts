import { Component, EventEmitter, Input, Output } from '@angular/core';
import { ButtonModule } from 'primeng/button';
import { KycStep } from './kyc.models';

@Component({
  selector: 'app-kyc-actions',
  imports: [ButtonModule],
  template: `
    <div class="flex flex-col justify-end gap-3 sm:flex-row">
      <p-button
        type="button"
        label="Back"
        icon="pi pi-arrow-left"
        severity="secondary"
        [outlined]="true"
        [disabled]="activeStep === 'common'"
        (onClick)="back.emit()"
      />

      @if (activeStep !== 'certificates') {
        <p-button type="button" label="Continue" icon="pi pi-arrow-right" iconPos="right" (onClick)="continue.emit()" />
      } @else {
        <p-button type="submit" label="Save and create PDF" icon="pi pi-file-pdf" [disabled]="formInvalid" />
      }
    </div>
  `,
})
export class KycActionsComponent {
  @Input({ required: true }) activeStep: KycStep = 'common';
  @Input({ required: true }) formInvalid = true;
  @Output() back = new EventEmitter<void>();
  @Output() continue = new EventEmitter<void>();
}
