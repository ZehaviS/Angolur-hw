import { Component } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, MinLengthValidator, ReactiveFormsModule, Validators } from '@angular/forms';
import { min } from 'rxjs';

@Component({
  selector: 'app-lesson7',
  standalone: true,
  imports: [FormsModule, ReactiveFormsModule],
  templateUrl: './lesson7.component.html',
  styleUrl: './lesson7.component.css'
})
export class Lesson7Component {
  inviteform: FormGroup;

  constructor(private fb: FormBuilder) {
    this.inviteform = fb.group({
      date: ['', []],
      customerName: ['', [Validators.required, Validators.minLength(2)]],
      address: ['', [Validators.required]],
      city: ['', [Validators.required]],
      phone: ['', [Validators.required, Validators.minLength(9)]],
      reason: ['', [Validators.required]],
      invoiceNumber: ['', [Validators.pattern('^[0-9]+$')]],
      description: ['', [Validators.required, Validators.minLength(5)]],

    })
    this.inviteform.get('reason')?.valueChanges.subscribe(() => {
      this.IfIsNew();
    });
  }
  IfIsNew() {
    if (this.inviteform.get('reason')?.value === 'התקנת מוצר חדש') {
      this.inviteform.get('invoiceNumber')?.setValidators([Validators.required, Validators.pattern('^[0-9]+$')]);
      this.inviteform.get('invoiceNumber')?.updateValueAndValidity();
      this.inviteform.get('description')?.setValidators([ Validators.minLength(5)]);
      this.inviteform.get('description')?.updateValueAndValidity();
    }
  }
  onSubmit() {
    if (this.inviteform.valid) {
      alert(JSON.stringify(this.inviteform.value));
    }
     else {
      alert(JSON.stringify('Form is invalid'));
    }
  }
}
