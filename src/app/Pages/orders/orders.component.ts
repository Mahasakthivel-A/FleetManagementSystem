import { Component, OnInit } from '@angular/core';
import { GoogleMapsModule } from "@angular/google-maps";
import { DynamicModalComponent } from './../../component/dynamic-modal/dynamic-modal.component';
import { NgbPaginationModule, NgbTypeaheadModule } from '@ng-bootstrap/ng-bootstrap';
import { FormsModule } from '@angular/forms';
import { APIService } from '../../services/APIService/api.service';
import { HttpHeaders } from '@angular/common/http';
import { Router } from '@angular/router';
import { environment } from '../../../environments/environment.prod';

interface iAddButton {
  name: string,
  class: string,
  label: string,
  icon: string,
  functionName: Function
}

interface iTrackButton {
  name: string,
  class: string,
  label: string,
  icon: string,
  location: {
    lng: number,
    lat: number
  } | null
}
interface iDeleteButton {
  name: string,
  class: string,
  label: string,
  icon: string,
  id: string,
  tab: string
}

interface iOrder {
  id?: number;
  customername: string,
  ordernumber: number,
  vehiclenumber: string,
  orderstatus: string,
  orderdate: string,
  deliverydate: string,
  paymentstatus: string,
  location: {
    lng: number,
    lat: number
  } | null,

}

const orders: iOrder[] = []

@Component({
  selector: 'app-orders',
  standalone: true,
  imports: [GoogleMapsModule, DynamicModalComponent, NgbPaginationModule, NgbTypeaheadModule, FormsModule],
  templateUrl: './orders.component.html',
  styleUrl: './orders.component.css'
})
export class OrdersComponent implements OnInit {
  page = 1;
  pageSize = 10;
  currentPage!: number
  totalPage !: number
  token!: string
  collectionSize = orders.length;
  orders!: iOrder[];
  getAllOrders: string = `${environment.apiBaseUrl}/api/order/getall`
  trackButton: iTrackButton = {
    name: "trackVehicle",
    label: "",
    class: "btn btn-primary",
    icon: "bi bi-geo-alt-fill",
    location: null
  }
  constructor(private apiService: APIService) {
  }
  trackVehicle(val: number | undefined) {
    this.trackButton.location = (this.orders.find((data) => (data.ordernumber === val)))?.location || null
  }
  ngOnInit(): void {
    const token = localStorage.getItem('User Data')
    this.token = token ? JSON.parse(token).token : null
    this.getOrdersFn();
  }
  getOrdersFn() {
    this.apiService.postMethod(this.getAllOrders, { page: this.page, perPage: this.pageSize }, {
      headers: new HttpHeaders({
        'Content-Type': 'application/json',
        'authorization': `Bearer ${this.token}`
      })
    }).subscribe(async (data) => {
      if (data.success) {
        this.orders = (data.data);
        this.totalPage = data.totalPages
        this.currentPage = data.currentPage
      }
    }, 
    async (err) => {
      if (err.error.message === 'Token has expired') {
        await localStorage.removeItem('User Data')
        await setTimeout(() => window.location.reload(), 1000)
      }
      else {
        console.log(err);
      }
    })
  }
  deleteButton: iDeleteButton = {
    name: "delete",
    id: "",
    label: "",
    class: "btn btn-link bg-danger text-white",
    icon: "bi bi-trash-fill",
    tab: "order"
  }
  setDeleteId(data: string) {
    this.deleteButton.id = (data);
  }

  locations: any[] = [
    { lat: 11.6643, lng: 78.1460, id: 1 },
    { lat: 9.9252, lng: 78.1198, id: 2 },
    { lat: 10.7867, lng: 76.6548, id: 3 },
    { lat: 11.3410, lng: 77.7172, id: 4 },
    { lat: 11.1735, lng: 77.2686, id: 5 },
    { lat: 13.6373, lng: 79.5037, id: 6 },
  ];
  addButton: iAddButton = {
    name: "addOrder",
    label: "Add Order",
    class: "btn btn-secondary",
    icon: "bi bi-receipt",
    functionName: this.addOrder
  }
  addOrder() {
  }
  pageError!:string
  async paginationFn(data: string = "") {
    const pattern = /^[0-9]/
		pattern.test(this.pageSize.toString()) ? this.pageError="" : this.pageError="Invalid Page number. give a natural number!"
    if (data) {
      if (data === '+' && this.page < this.totalPage) {
        this.page += 1
      }
      else if (data === '-' && this.page > 1) {
        this.page -= 1
      }
    }
    await this.getOrdersFn()
  }
}
