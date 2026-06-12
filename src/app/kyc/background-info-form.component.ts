import { Component, Input } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CardModule } from 'primeng/card';
import { InputTextModule } from 'primeng/inputtext';
import { SelectModule } from 'primeng/select';
import { KycForm } from './kyc.models';

@Component({
  selector: 'app-background-info-form',
  imports: [CardModule, FormsModule, InputTextModule, SelectModule],
  template: `
    <p-card styleClass="border border-slate-200 shadow-xl shadow-slate-900/10">
      <div class="mb-6 border-b border-slate-200 pb-4">
        <p class="mb-2 text-xs font-bold uppercase tracking-wider text-blue-700">Part 2</p>
        <h2 class="text-2xl font-bold tracking-normal text-slate-950">Background</h2>
      </div>

      <div class="grid grid-cols-1 gap-5 md:grid-cols-3">
        <div class="flex flex-col gap-2">
          <label class="text-sm font-bold text-slate-700" for="occupation">Occupation</label>
          <p-select data-testid="occupation-select" styleClass="w-full" inputId="occupation" name="occupation" [(ngModel)]="form.occupation" [options]="occupationOptions" placeholder="Select" required />
        </div>
        <div class="flex flex-col gap-2">
          <label class="text-sm font-bold text-slate-700" for="incomeRange">Annual income</label>
          <p-select data-testid="income-select" styleClass="w-full" inputId="incomeRange" name="incomeRange" [(ngModel)]="form.incomeRange" [options]="incomeOptions" placeholder="Select" required />
        </div>
        <div class="flex flex-col gap-2">
          <label class="text-sm font-bold text-slate-700" for="taxResident">Tax residency</label>
          <input class="w-full" pInputText id="taxResident" name="taxResident" [(ngModel)]="form.taxResident" required />
        </div>
        <div class="flex flex-col gap-2">
          <label class="text-sm font-bold text-slate-700" for="panNumber">PAN number</label>
          <input class="w-full" pInputText id="panNumber" name="panNumber" [(ngModel)]="form.panNumber" required placeholder="ABCDE1234F" />
        </div>
        <div class="flex flex-col gap-2">
          <label class="text-sm font-bold text-slate-700" for="aadhaarNumber">Aadhaar number</label>
          <input class="w-full" pInputText id="aadhaarNumber" name="aadhaarNumber" [(ngModel)]="form.aadhaarNumber" required inputmode="numeric" placeholder="12 digit Aadhaar" />
        </div>
        <div class="flex flex-col gap-2">
          <label class="text-sm font-bold text-slate-700" for="accountPurpose">Account purpose</label>
          <p-select data-testid="purpose-select" styleClass="w-full" inputId="accountPurpose" name="accountPurpose" [(ngModel)]="form.accountPurpose" [options]="purposeOptions" placeholder="Select" required />
        </div>
        <div class="flex flex-col gap-2">
          <label class="text-sm font-bold text-slate-700" for="politicallyExposed">Politically exposed person</label>
          <p-select data-testid="pep-select" styleClass="w-full" inputId="politicallyExposed" name="politicallyExposed" [(ngModel)]="form.politicallyExposed" [options]="pepOptions" required />
        </div>
        <div class="flex flex-col gap-2">
          <label class="text-sm font-bold text-slate-700" for="nomineeName">Nominee name</label>
          <input class="w-full" pInputText id="nomineeName" name="nomineeName" [(ngModel)]="form.nomineeName" placeholder="Optional" />
        </div>
      </div>
    </p-card>
  `,
})
export class BackgroundInfoFormComponent {
  @Input({ required: true }) form!: KycForm;

  readonly occupationOptions = ['Salaried', 'Self employed', 'Business owner', 'Student', 'Retired'];
  readonly incomeOptions = ['Below INR 2.5 lakh', 'INR 2.5 lakh to 5 lakh', 'INR 5 lakh to 10 lakh', 'Above INR 10 lakh'];
  readonly purposeOptions = ['Savings', 'Salary credit', 'Business transactions', 'Loan servicing', 'Investment linked banking'];
  readonly pepOptions = ['No', 'Yes'];
}
