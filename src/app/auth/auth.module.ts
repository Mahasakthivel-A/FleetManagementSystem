import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { AppComponent } from '../app.component';
import { LoginComponent } from './login/login.component';
import { RegisterComponent } from './register/register.component';
import { authGuard } from '../Guards/auth.guard';

const router:Routes=[
  {
      path:'',component:AppComponent,
      children:[
          {path:'login',component:LoginComponent},
          {path: 'register', component:RegisterComponent},
          {path: '',redirectTo: 'login',pathMatch: 'full'},
      ],
      canActivate: [authGuard]
  }
]

@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    RouterModule.forChild(router),
  ]
})
export class AuthModule { }
