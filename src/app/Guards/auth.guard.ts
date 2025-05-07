import { Injectable } from '@angular/core';
import { CanActivate, Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class authGuard implements CanActivate {

  constructor(private router: Router) {}
  userDataString = (localStorage.getItem('User Data'))
  userData = this.userDataString ? JSON.parse(this.userDataString).token : ""
  canActivate(): boolean {
    if (this.userData) {
      this.router.navigate(['/dashboard']);
      return false;
    } else {
      
      return true;
    }
  }
}