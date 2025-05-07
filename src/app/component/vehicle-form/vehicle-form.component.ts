import { NgIf } from '@angular/common';
import { Component } from '@angular/core';
import { ReactiveFormsModule, Validators, FormGroup, FormControl } from '@angular/forms';

@Component({
  selector: 'app-vehicle-form',
  standalone: true,
  imports: [ReactiveFormsModule, NgIf],
  templateUrl: './vehicle-form.component.html',
  styleUrl: './vehicle-form.component.css'
})
export class VehicleFormComponent {
  isFormValid: boolean = true
  vehicleForm: FormGroup = new FormGroup({
    vehicleNumber: new FormControl(null, [Validators.required, Validators.pattern(/^[a-zA-Z0-9\s]+$/)]),
    vehicleCapacity: new FormControl(null, Validators.required),
    yearOfMaking: new FormControl(null, Validators.required),
    name: new FormControl(null, [Validators.required, Validators.pattern(/^[a-zA-Z\s]+$/)]),
    typeOfVehicle: new FormControl(null, [Validators.required]),
    vehicleModel: new FormControl(null, [Validators.required]),
    manufacturerName: new FormControl(null, [Validators.required]),

  })


  formDetailsFn() {
    this.isFormValid = true
    Object.entries(this.vehicleForm.value).map((val) => {
      if (!val[1]) {
        this.isFormValid = false
      }
    })
    // if (this.isFormValid) {
      console.log(this.vehicleForm);
    // }
  }
}
