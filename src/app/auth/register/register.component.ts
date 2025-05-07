import { NgClass, NgIf } from '@angular/common';
import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { RouterLink } from '@angular/router';
import { APIService } from '../../services/APIService/api.service';
import { environment } from '../../../environments/environment.prod';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [ReactiveFormsModule, NgClass, MatInputModule, MatButtonModule, MatIconModule, RouterLink, NgIf],
  templateUrl: './register.component.html',
  styleUrl: './register.component.scss'
})
export class RegisterComponent {
  registerURL: string = `${environment.apiBaseUrl}/api/auth/register`
  showPassword: boolean = false;
  registerForm: FormGroup = new FormGroup({
    UserRole: new FormControl(null, [Validators.required]),
    email: new FormControl(null, [Validators.required, Validators.pattern(/^[a-zA-Z0-9.{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*$/,)]),
    name: new FormControl(null, [Validators.required, Validators.pattern(/^[a-zA-Z\s]+$/)]),
    superadminid: new FormControl("", [Validators.required, Validators.pattern(/^[A-Za-z0-9_]{10,}$/)]),
    adminid: new FormControl("", [Validators.pattern(/^[A-Za-z0-9_]{10,}$/)]),
    mobile: new FormControl(null, [Validators.required, Validators.pattern(/^[0-9]{10}$/)]),
    location: new FormControl(null, Validators.required),
    role: new FormControl('superadmin', [Validators.required]),
    age: new FormControl(null),
    experience: new FormControl(null),
    // vehicleNumber: new FormControl(null),
    typeOfEmployee: new FormControl(null),
    password: new FormControl(null, [Validators.required, Validators.pattern(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[@!#$%^&*()_+\-=\[\]{};':"\\|.<>\/?]).{8,}$/)])
  })
  constructor(private api: APIService) { }

  formDetailsFn() {

    if (this.registerForm.valid) {
      if (this.registerForm.value.UserRole === 'superadmin') {
        this.registerForm.value.adminid = null
      }
      this.api.postMethod(this.registerURL, this.registerForm.value).subscribe(async (result: any) => {
        if (result.success) {
          await console.log(result);
          await setTimeout(() => window.location.reload(), 1000);
        }
      })
    }
  }
  togglePasswordVisibility() {
    this.showPassword = !this.showPassword;
  }
}
