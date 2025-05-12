import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class APIService {
  constructor(private http: HttpClient) { }
  postMethod(url: string, data: any, headers: any = {
    headers: new HttpHeaders({
      'Content-Type': 'application/json'
    })
  }): Observable<any> {
    return this.http.post(url, data, headers)
  }
  getAllUsers(url: string, headers: any): Observable<any> {
    return this.http.get(url, headers)
  }
  getUserById(url: string, headers: any): Observable<any> {
    return this.http.get(url, headers)
  }
  delete(url: string, headers: any): Observable<any> {
    return this.http.delete(url, headers)
  }
  editUserById(url: string, data: any, headers: any): Observable<any> {
    return this.http.patch(url, data, headers)
  }
}
