import { DecimalPipe } from '@angular/common';
import { ChangeDetectionStrategy, ChangeDetectorRef, Component, DoCheck } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgbPaginationModule, NgbTypeaheadModule } from '@ng-bootstrap/ng-bootstrap';
import { DynamicModalComponent } from '../../component/dynamic-modal/dynamic-modal.component';
import { APIService } from '../../services/APIService/api.service';
import { HttpHeaders } from '@angular/common/http';
import { environment } from '../../../environments/environment.prod';

interface iVehicles {
	id?: number;
	vehiclenumber: string;
	typeofvehicle: string;
	vehiclecapacity: number;
	yearofmaking: number;
	manufacturername: string;
	vehiclemodel: string
	assigneddriver?: {
		name: string,
		id : string
	},
	orderdetails?:{
		customername : string,
		ordernumber : string
	}
}
interface iDeleteButton {
	name: string,
	class: string,
	label: string,
	icon: string,
	id: string,
	tab: string
}
interface iAddButton {
	name: string,
	class: string,
	label: string,
	icon: string,
	functionName: Function
}

@Component({
	selector: 'app-vehicles',
	standalone: true,
	imports: [FormsModule, NgbPaginationModule, NgbTypeaheadModule, DecimalPipe, DynamicModalComponent],
	templateUrl: './vehicles.component.html',
	styleUrl: './vehicles.component.css',
	changeDetection: ChangeDetectionStrategy.OnPush,

})
export class VehiclesComponent {
	vehicles!: iVehicles[];
	page = 1;
	pageSize = 10;
	pageError !: string
	currentPage!: number
	token!: string
	totalPage !: number
	addButton: iAddButton = {
		name: "addVehicle",
		label: "Add Vehicle",
		class: "btn btn-success",
		icon: "bi bi-truck",
		functionName: this.addVehicle
	}
	deleteButton: iDeleteButton = {
		name: "delete",
		id: "",
		label: "",
		class: "btn btn-link bg-danger text-white",
		icon: "bi bi-trash-fill",
		tab: "vehicle"
	}
	telephoneButton: iAddButton = {
		name: "telephone",
		label: "telephone",
		class: "btn btn-link bg-primary text-white",
		icon: "bi bi-trash-fill",
		functionName: this.telephone
	}
	setDeleteId(data: string) {
		this.deleteButton.id = (data);
	}
	addVehicle() {
	}
	deleteVehicle() {
	}
	telephone() {
	}
	constructor(private api: APIService, private cdr: ChangeDetectorRef) {
		const token = localStorage.getItem('User Data')
		this.token = token ? JSON.parse(token).token : null
		this.getAllVehiclesFn();
	}
	getAllVehiclesURL: string = `${environment.apiBaseUrl}/api/vehicle/get/all`
	getAllVehiclesFn() {
		this.api.postMethod(this.getAllVehiclesURL, { page: this.page, perPage: this.pageSize }, {
			headers: new HttpHeaders({
				'Content-Type': 'application/json',
				'authorization': `Bearer ${this.token}`
			})
		}).subscribe((data) => {
			if (data.success) {
				this.totalPage = data.totalPages
				this.currentPage = data.currentPage
				this.vehicles = (data.paginatedData);
				this.cdr.detectChanges()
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
	
	async paginationFn(data: any = "") {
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
		await this.getAllVehiclesFn()
	}

}
