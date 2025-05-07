import { NgFor, NgIf } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { Chart } from 'chart.js/auto';
import { NgbPaginationModule, NgbTypeaheadModule } from '@ng-bootstrap/ng-bootstrap';
import { APIService } from '../../services/APIService/api.service';
import { HttpHeaders } from '@angular/common/http';
import { environment } from '../../../environments/environment.prod';


export interface iCardData {
  name: string,
  count: string,
  color: string,
  icon: string
}

interface iOrderList {
  orderNo?: number;
  customerName: string;
  deliveryDate: string;
  ETA: number | null;
  city: string;
  orderStatus: string;
  paymentStatus: string
}

const OrderList: iOrderList[] = [
  {
    orderNo: 128,
    customerName: "Johns smiths",
    deliveryDate: "17-09-2023",
    ETA: null,
    city: 'coimbatore',
    orderStatus: "pending",
    paymentStatus: "Pending"
  }
];


@Component({
  selector: 'app-home',
  standalone: true,
  imports: [NgFor, NgIf, MatButtonModule, FormsModule, NgbPaginationModule, NgbTypeaheadModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})

export class HomeComponent implements OnInit {
  userData!: iCardData[]
  barChart!: any;
  pieChart!: any;
  page = 1;
  pageSize = 4;
  collectionSize = OrderList.length;
  orderList!: iOrderList[];
  constructor(private apiService: APIService) {
    this.refreshCountries();

  }
  token!: string
  getDashboardURL: string = `${environment.apiBaseUrl}/api/user/dashboard/details`
  ngOnInit(): void {
    this.createChart();
    this.getDashboardDetailsFn();
  }
  async getDashboardDetailsFn() {
    const user_data = await localStorage.getItem("User Data");
    this.token = user_data ? JSON.parse(user_data).token : null
    this.apiService.getAllUsers(this.getDashboardURL, {
      headers: new HttpHeaders({
        'Content-Type': 'application/json',
        'authorization': `Bearer ${this.token}`
      })
    }).subscribe(async (data) => {
      if (data.success) {
        console.log(data.data);
        this.userData = [{ name: "Drivers", count: data.data.drivers, color: "#00C0EF", icon: "bi bi-person-workspace h1" },
        { name: "Vehicles", count: data.data.vehicles, color: "#00A65A", icon: "bi bi-truck-front-fill h1" },
        { name: "Orders", count: data.data.orders, color: "#F39C12", icon: "bi bi-person-video h1" },
        { name: "Pending Orders", count: data.data.pendingOrders, color: "#A957C5", icon: "bi bi-hourglass-split  h1" },
        { name: "Delivered Orders", count: data.data.deliveredOrders, color: "#F25DF6", icon: "bi bi-truck h1" },
          // { name: "Number of Vehicles", count: "31", color: "#0089A6", icon: "bi bi-truck-front h1" },
          // { name: "Customers", count: "37", color: "#D9534F", icon: "bi bi-people h1" },
          // { name: "", count: "1", color: "#B77B7B", icon: "bi bi-clock-history h1" }
        ];
      }
    }, async (err) => {
      if (err.error.message === 'Token has expired') {
        await localStorage.removeItem('User Data');
        await setTimeout(() => window.location.reload(), 1000);
      }
      else {
        console.log(err);
      }
    })
  }
  refreshCountries() {
    this.orderList = OrderList.map((data, i) => ({ id: i + 1, ...data })).slice(
      (this.page - 1) * this.pageSize,
      (this.page - 1) * this.pageSize + this.pageSize,
    );
  }
  createChart() {

    this.barChart = new Chart("barChart", {
      type: 'bar',
      data: {
        labels: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
        datasets: [{
          label: '# of Votes',
          data: [0, 0, 0, 2, 2, 2, 22, 18, 0, 0, 0],
          borderWidth: 1
        }]
      },
      options: {
        scales: {
          y: {
            beginAtZero: true
          }
        }
      }
    });
    this.pieChart = new Chart("pieChart", {
      type: 'pie',
      data: {
        labels: ['Within the Windows', 'Outside the Window'],
        datasets: [{
          label: '# of Votes',
          data: [99, 0.1],
          backgroundColor: [
            '#B77B7B', 'white'
          ],
          borderWidth: 1
        }],
      }
    });
  }

}
