import { Component, Input, Output, EventEmitter, inject, TemplateRef } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSidenavModule } from '@angular/material/sidenav';
import { NavigationEnd, RouterLink } from '@angular/router';
import { CommonModule, NgClass, NgFor } from '@angular/common';
import { ActivatedRoute,Router } from '@angular/router';
import { filter } from 'rxjs';
import { ToastService } from '../../services/Toast/toast.service';
import { ToastContainerComponent } from '../../component/Toast/Toast-Container/toast-container/toast-container.component';

interface iSidebarEntities {
  icon: string;
  name: string;
  routerLink: string
}

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [MatSidenavModule, MatFormFieldModule, CommonModule, NgClass, MatSelectModule, MatButtonModule, RouterLink, NgClass, NgFor,ToastContainerComponent],
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.scss'
})
export class SidebarComponent {
  @Input() isExpanded: boolean = false;
  @Output() toggleSidebar: EventEmitter<boolean> = new EventEmitter<boolean>();
  activeTab!: string
  path!:string
  toast = inject(ToastService)

  ngOnDestroy(): void {
    this.toast.clear();
  }

  constructor(private activatedRoute: ActivatedRoute,private router:Router) {
    const events = 
    router.events.
    pipe(
      filter(event=>event instanceof NavigationEnd));

    events.subscribe((e:NavigationEnd)=>{
      this.path=e.urlAfterRedirects.split("/")[2]
    })
  }
  sidebarEntity: iSidebarEntities[] = [
    {
      icon: "bi bi-house",
      name: "Home",
      routerLink: '/dashboard/home'
    },
    // {
    //   icon: "bi bi-person-workspace",
    //   name: "Admins",
    //   routerLink: ''
    // },
    // {
    //   icon: "bi bi-people",
    //   name: "Customers",
    //   routerLink: ''
    // },
    {
      icon: "bi bi- bi-fan",
      name: "Drivers",
      routerLink: '/dashboard/drivers'
    },
    {
      icon: "bi bi-speedometer",
      name: "Vehicles",
      routerLink: '/dashboard/vehicles'
    },
    // {
    //   icon: "bi bi-radioactive",
    //   name: "Manifests",
    //   routerLink: ''
    // },
    {
      icon: "bi bi-shop",
      name: "Orders",
      routerLink: '/dashboard/orders'
    },
    {
      icon: "bi bi-gear",
      name: "Settings",
      routerLink: ''
    },
    {
      icon: "bi bi-person",
      name: "Profile",
      routerLink: '/dashboard/profile'
    }
    // ,
    // {
    //   icon: "bi bi-table",
    //   name: "Manifest Report",
    //   routerLink: ''
    // },
    // {
    //   icon: "bi bi-border-style",
    //   name: "Order Report",
    //   routerLink: ''
    // },
  ]
  activeTabFn() {
    this.activatedRoute.firstChild?.url.subscribe((data) => {
      this.activeTab=(data[0].path);
    })
  }
  logOutFn(template1:TemplateRef<any>){
    const template = template1
    localStorage.removeItem('User Data')
    this.toast.show({ template, classname: 'text-success bg-light h2 border border-success', delay: 10000 });
    setTimeout(()=>window.location.reload(),1000)
  }
  handleSidebarToggle = () => this.toggleSidebar.emit(!this.isExpanded);
}

