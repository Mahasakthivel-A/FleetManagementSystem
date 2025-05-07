import { Component } from '@angular/core';
import { ReactiveFormsModule, Validators, FormGroup, FormControl } from '@angular/forms';
import { SearchCountryField, CountryISO } from 'ngx-intl-tel-input';
import { NgIf } from '@angular/common';
import { NgxIntlTelInputModule } from 'ngx-intl-tel-input';

@Component({
  selector: 'app-telephone',
  standalone: true,
  imports: [ReactiveFormsModule, NgIf, NgxIntlTelInputModule],
  templateUrl: './telephone.component.html',
  styleUrl: './telephone.component.css'
})
export class TelephoneComponent {
  isFormValid: boolean = true;
  telephone: FormGroup = new FormGroup({
    telephone: new FormControl(null, [Validators.required]),
    phone: new FormControl(null, [Validators.required])
  });

  CountryISO = CountryISO;
  SearchCountryField = SearchCountryField;

  formDetailsFn() {
    this.isFormValid = this.telephone.valid;
    if (this.isFormValid) {
      console.log(this.telephone.value);
    }
  }
}
