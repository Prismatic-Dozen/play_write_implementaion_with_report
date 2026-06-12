import { Component, Input } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CardModule } from 'primeng/card';
import { DatePickerModule } from 'primeng/datepicker';
import { InputTextModule } from 'primeng/inputtext';
import { SelectModule } from 'primeng/select';
import { TextareaModule } from 'primeng/textarea';
import { KycForm } from './kyc.models';

@Component({
  selector: 'app-common-info-form',
  imports: [CardModule, DatePickerModule, FormsModule, InputTextModule, SelectModule, TextareaModule],
  template: `
    <p-card styleClass="border border-slate-200 shadow-xl shadow-slate-900/10">
      <div class="mb-6 border-b border-slate-200 pb-4">
        <p class="mb-2 text-xs font-bold uppercase tracking-wider text-blue-700">Part 1</p>
        <h2 class="text-2xl font-bold tracking-normal text-slate-950">Common information</h2>
      </div>

      <div class="grid grid-cols-1 gap-5 md:grid-cols-3">
        <div class="flex flex-col gap-2">
          <label class="text-sm font-bold text-slate-700" for="fullName">Full name</label>
          <input class="w-full" pInputText id="fullName" name="fullName" [(ngModel)]="form.fullName" required placeholder="As per bank record" />
        </div>
        <div class="flex flex-col gap-2">
          <label class="text-sm font-bold text-slate-700" for="customerId">Customer ID / CIF</label>
          <input class="w-full" pInputText id="customerId" name="customerId" [(ngModel)]="form.customerId" required placeholder="Existing customer number" />
        </div>
        <div class="flex flex-col gap-2">
          <label class="text-sm font-bold text-slate-700" for="dateOfBirth">Date of birth</label>
          <p-datepicker
            styleClass="w-full"
            inputStyleClass="w-full"
            inputId="dateOfBirth"
            name="dateOfBirth"
            [(ngModel)]="form.dateOfBirth"
            dateFormat="yy-mm-dd"
            [showIcon]="true"
            appendTo="body"
            required
          />
        </div>
        <div class="flex flex-col gap-2">
          <label class="text-sm font-bold text-slate-700" for="gender">Gender</label>
          <p-select data-testid="gender-select" styleClass="w-full" inputId="gender" name="gender" [(ngModel)]="form.gender" [options]="genderOptions" placeholder="Select" required />
        </div>
        <div class="flex flex-col gap-2">
          <label class="text-sm font-bold text-slate-700" for="mobile">Mobile number</label>
          <input class="w-full" pInputText id="mobile" name="mobile" [(ngModel)]="form.mobile" required placeholder="10 digit mobile" inputmode="numeric" />
        </div>
        <div class="flex flex-col gap-2">
          <label class="text-sm font-bold text-slate-700" for="email">Email address</label>
          <input class="w-full" pInputText id="email" type="email" name="email" [(ngModel)]="form.email" required placeholder="name@example.com" />
        </div>
        <div class="flex flex-col gap-2 md:col-span-3">
          <label class="text-sm font-bold text-slate-700" for="address">Residential address</label>
          <textarea class="w-full" pTextarea id="address" name="address" [(ngModel)]="form.address" required rows="3" placeholder="House, street, locality"></textarea>
        </div>
        <div class="flex flex-col gap-2">
          <label class="text-sm font-bold text-slate-700" for="city">City</label>
          <input class="w-full" pInputText id="city" name="city" [(ngModel)]="form.city" required />
        </div>
        <div class="flex flex-col gap-2">
          <label class="text-sm font-bold text-slate-700" for="state">State</label>
          <input class="w-full" pInputText id="state" name="state" [(ngModel)]="form.state" required />
        </div>
        <div class="flex flex-col gap-2">
          <label class="text-sm font-bold text-slate-700" for="pinCode">PIN code</label>
          <input class="w-full" pInputText id="pinCode" name="pinCode" [(ngModel)]="form.pinCode" required inputmode="numeric" />
        </div>
      </div>
    </p-card>
  `,
})
export class CommonInfoFormComponent {
  @Input({ required: true }) form!: KycForm;

  readonly genderOptions = ['Female', 'Male', 'Other', 'Prefer not to say'];
}
