import { Component, EventEmitter, Input, Output } from '@angular/core';
import { ButtonModule } from 'primeng/button';
import { KycStep, KycStepItem } from './kyc.models';

@Component({
  selector: 'app-kyc-stepper',
  imports: [ButtonModule],
  template: `
    <nav class="grid grid-cols-1 gap-3 md:grid-cols-3" aria-label="KYC form sections">
      @for (step of steps; track step.id; let index = $index) {
        <p-button
          type="button"
          styleClass="w-full justify-start text-left"
          [outlined]="activeStep !== step.id"
          [severity]="activeStep === step.id ? 'primary' : 'secondary'"
          (onClick)="stepChange.emit(step.id)"
        >
          <div class="grid grid-cols-[2rem_1fr] items-center gap-2">
            <span
              class="flex size-8 items-center justify-center rounded-full text-sm font-bold"
              [class.bg-white]="activeStep === step.id"
              [class.text-blue-700]="activeStep === step.id"
              [class.bg-slate-100]="activeStep !== step.id"
              [class.text-slate-700]="activeStep !== step.id"
            >
              {{ index + 1 }}
            </span>
            <span class="font-bold">{{ step.label }}</span>
            <small class="col-start-2 text-xs opacity-80">{{ step.hint }}</small>
          </div>
        </p-button>
      }
    </nav>
  `,
})
export class KycStepperComponent {
  @Input({ required: true }) steps: KycStepItem[] = [];
  @Input({ required: true }) activeStep: KycStep = 'common';
  @Output() stepChange = new EventEmitter<KycStep>();
}
