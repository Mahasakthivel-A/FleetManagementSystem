import { NgIf } from '@angular/common';
import { Component, DoCheck, OnInit } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { jwtDecode } from 'jwt-decode';
import { APIService } from '../../services/APIService/api.service';
import { HttpHeaders } from '@angular/common/http';
import { environment } from '../../../environments/environment.prod';

@Component({
  selector: 'app-profile',
  imports: [ReactiveFormsModule, NgIf],
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.css'
})
export class ProfileComponent implements OnInit,DoCheck {
  role!: string
  token!: string
  getUserById!: string
  editUserById!: string
  profileForm: FormGroup = new FormGroup({
    name: new FormControl(null, [Validators.required, Validators.pattern(/^[a-zA-Z\s]+$/)]),
    mobile: new FormControl(null, [Validators.required, Validators.pattern(/^[0-9]{10}$/)]),
    profileImage: new FormControl({ name: "Default Image",base64:"" }, Validators.required),
    location: new FormControl(null, Validators.required),
    role:new FormControl(null,[Validators.required]),
    password: new FormControl(null, [Validators.required, Validators.pattern(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[@!#$%^&*()_+\-=\[\]{};':"\\|.<>\/?]).{8,}$/)]),
    email: new FormControl(null, [Validators.required, Validators.pattern(/^[a-zA-Z0-9.{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*$/,)])
  })
  UserData !: any
  edit:boolean = false
  isprofileFormValid: boolean = true
  async profileFormFn() {
    this.apiService.editUserById(this.editUserById,this.profileForm.value, {
      headers: new HttpHeaders({
        'Content-Type': 'application/json',
        'authorization': `Bearer ${this.token}`
      })
    }).subscribe(async(data)=>{
      if(data.success){
        this.edit=await false
        await this.getUserDataFn()
      }
    })
  }
  constructor(private apiService: APIService) {
    const user_data = localStorage.getItem("User Data");
    const id = user_data ? JSON.parse(user_data)._id : null
    this.token = user_data ? JSON.parse(user_data).token : null
    this.getUserById = `${environment.apiBaseUrl}/api/user/get/${id}`
    this.editUserById = `${environment.apiBaseUrl}/api/user/edit/${id}`
    // const parserToken = JSON.stringify(user_data)
    // const decodedData = jwtDecode(parserToken)
    // const stringifyDecodedData = JSON.stringify(decodedData)
    // this.role = stringifyDecodedData.includes('superadmin') ? 'superadmin' : stringifyDecodedData.includes('tenant') ? "tenant" : "admin"
  }
  ngOnInit(): void {
    this.getUserDataFn()
  }

  async profileUpdate(e: any) {
    const file = await e.target.files[0]
    if (file) {
      const reader = await new FileReader();
      reader.onloadend = async () => {
        this.profileForm.patchValue({
          profileImage: { name: file.name, base64: reader.result }
        })
      }
      await reader.readAsDataURL(file)
      await console.log(this.profileForm.value.profileImage);
    }
  }
  async getUserDataFn() {
    await this.apiService.getUserById(this.getUserById, {
      headers: new HttpHeaders({
        'Content-Type': 'application/json',
        'authorization': `Bearer ${this.token}`
      })
    }).subscribe(async (data) => {
      if (data.success) {
        this.UserData = data.data
        await this.profileForm.setValue({
          name: this.UserData?.name ? this.UserData.name : "",
          role : this.UserData.role ? this.UserData.role : "",
          email : this.UserData.email ? this.UserData.email : "",
          password : this.UserData.password ? this.UserData.password : "",
          profileImage : this.UserData.profileImage ? this.UserData.profileImage : "",
          mobile : this.UserData.mobile ? this.UserData.mobile : "",
          location : this.UserData.location ? this.UserData.location : ""
        })
      }
    }, async (err) => {
      if (err.error.message === 'Token has expired') {
        await localStorage.removeItem('User Data')
        await setTimeout(() => window.location.reload(), 1000)
      }
      else {
        console.log(err);
      }
    })
  }
  capitalizeFirstLetter(val: string) {
    return String(val).charAt(0).toUpperCase() + String(val).slice(1);
  }
  ngDoCheck(): void {
      console.log(this.profileForm.value.profileImage);
  }
}
