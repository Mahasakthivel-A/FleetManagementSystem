import { DecimalPipe } from '@angular/common';
import { ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgbPaginationModule, NgbTypeaheadModule } from '@ng-bootstrap/ng-bootstrap';
import { DynamicModalComponent } from '../../component/dynamic-modal/dynamic-modal.component';
import { APIService } from '../../services/APIService/api.service';
import { HttpHeaders } from '@angular/common/http';
import { environment } from '../../../environments/environment.prod';

interface iDriver {
	createdby: string,
	email: string,
	name: string,
	location: string,
	mobile: string,
	orders: any,
	ownerid: string,
	password: string,
	role: string,
	vehiclenumber: string,
	age: number,
	typeofvehicle: string,
	typeofemployee: string,
	experience: number,
	__v: number
	_id: string
}
interface iDeleteButton {
	name: string,
	class: string,
	label?: string,
	icon: string,
	id?: string,
	tab: string
}
interface iEditButton {
	name: string,
	class: string,
	label?: string,
	icon: string,
	id?: string,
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
	selector: 'app-drivers',
	standalone: true,
	imports: [FormsModule, NgbPaginationModule, NgbTypeaheadModule, DynamicModalComponent],
	templateUrl: './drivers.component.html',
	styleUrl: './drivers.component.css',
	changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DriversComponent implements OnInit {
	token !: string
	page = 1;
	pageSize = 10;
	currentPage!: number
	totalPage !: number
	drivers!: iDriver[];
	getAllDriverURl: string = `${environment.apiBaseUrl}/api/driver/getall`
	constructor(private apiService: APIService, private cdr: ChangeDetectorRef) {
	}
	ngOnInit(): void {
		const token = localStorage.getItem('User Data')
		this.token = token ? JSON.parse(token).token : null
		this.getDriversFn();

	}
	getDriversFn() {

		this.apiService.postMethod(this.getAllDriverURl, { page: this.page, perPage: this.pageSize }, {
			headers: new HttpHeaders({
				'Content-Type': 'application/json',
				'authorization': `Bearer ${this.token}`
			})
		}).subscribe((data) => {
			if (data.success) {
				this.totalPage = data.totalPages
				this.currentPage = data.currentPage
				this.drivers = (data.paginatedData);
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
	addButton: iAddButton = {
		name: "addDriver",
		class: "btn btn-success",
		label: "Add Drivers",
		icon: "bi bi-person-plus-fill",
		functionName: this.addDriver
	}
	addDriver() {
	}
	deleteDriver() {
	}
	
	pageError!: string
	async paginationFn(data: string = "") {
		const pattern = /^[0-9]/
		pattern.test(this.pageSize.toString()) ? this.pageError = "" : this.pageError = "Invalid Page number. give a natural number!"
		if (data) {
			if (data === '+' && this.page < this.totalPage) {
				this.page += 1
			}
			else if (data === '-' && this.page > 1) {
				this.page -= 1
			}
		}
		await this.getDriversFn()
	}
}
