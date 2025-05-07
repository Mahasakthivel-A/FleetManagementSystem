import { Component, inject, TemplateRef } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from "@angular/forms"
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { RouterLink } from '@angular/router';
import { NgIf } from '@angular/common';
import { Router } from '@angular/router';
import { APIService } from '../../services/APIService/api.service';
import { ToastService } from '../../services/Toast/toast.service';
import { ToastContainerComponent } from '../../component/Toast/Toast-Container/toast-container/toast-container.component';
import { environment } from '../../../environments/environment.prod';


@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule, MatInputModule, MatButtonModule, MatIconModule, RouterLink, NgIf, ToastContainerComponent],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent {
  loginURL: string = `${environment.apiBaseUrl}/api/auth/login`
  loginForm: FormGroup = new FormGroup({
    email: new FormControl(null, [Validators.required, Validators.pattern(/^[a-zA-Z0-9.{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*$/,)]),
    password: new FormControl(null, [Validators.required, Validators.pattern(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[@!#$%^&*()_+\-=\[\]{};':"\\|.<>\/?]).{8,}$/)])
  })
  showPassword: boolean = false;
  togglePasswordVisibility() {
    this.showPassword = !this.showPassword;
  }

  constructor(private api: APIService, private router: Router) {

  }
  toast = inject(ToastService)

  ngOnDestroy(): void {
    this.toast.clear();
  }
  async formDetailsFn(template1: TemplateRef<any>, template2: TemplateRef<any>) {
    if (this.loginForm.valid) {
      this.api.postMethod(this.loginURL, this.loginForm.value).subscribe(async (result: any) => {
        try {
          if (result.success) {
            const template = template1
            await localStorage.setItem('User Data', JSON.stringify(result.user));
            this.toast.show({ template, classname: 'text-success bg-light h2 border border-success', delay: 10000 });
            await setTimeout(() => window.location.reload(), 1000);
          }
        }
        catch (err) {
          console.log(err);
        }
      },
        (err) => {
          const template = template2
          this.toast.show({ template, classname: 'text-danger bg-light h2 border border-danger', delay: 10000 });
        }
      )
    }
  }
}
