import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { PrivateLayoutComponent } from '../layout/private-layout/private-layout.component';
import { HomeComponent } from './home/home.component';
import { DriversComponent } from './drivers/drivers.component';
import { VehiclesComponent } from './vehicles/vehicles.component';
import { OrdersComponent } from './orders/orders.component';
import { pagesGuard } from '../Guards/pages.guard';
import { ProfileComponent } from './profile/profile.component';

const router : Routes = [{
  path:"",component:PrivateLayoutComponent,
  children:[{
              path: "",
              redirectTo: "home",
              pathMatch: "full"
          },
          {
              path: "home",
              component: HomeComponent
          },
          {
              path: "drivers",
              component: DriversComponent
          },
          {
              path: "vehicles",
              component: VehiclesComponent
          },
          {
              path: "orders",
              component:OrdersComponent
          },
          {
              path: "profile",
              component:ProfileComponent
          },
        ],
          canActivate:[pagesGuard]
} ]

@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    RouterModule.forChild(router),
  ]
})
export class PagesModule { }
