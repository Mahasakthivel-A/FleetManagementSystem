import { ChangeDetectionStrategy, ChangeDetectorRef, Component, DoCheck, ElementRef, Input, OnDestroy, OnInit, TemplateRef, ViewChild } from '@angular/core';
import { NgbDatepickerModule, NgbModal, NgbModalConfig } from '@ng-bootstrap/ng-bootstrap';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { VehicleFormComponent } from '../vehicle-form/vehicle-form.component';
import { TelephoneComponent } from '../telephone/telephone.component';
import { NgClass, NgIf } from '@angular/common';
import { GoogleMapsModule } from '@angular/google-maps';
import { MapComponent } from '../map/map.component';
import { APIService } from '../../services/APIService/api.service';
import { HttpHeaders } from '@angular/common/http';
import { Router } from '@angular/router';
import { jwtDecode } from 'jwt-decode';
import { environment } from '../../../environments/environment.prod';

interface iPosition {
	lat: number;
	lng: number
}

interface iVehicle {
	manufacturername: string,
	typeofvehicle: string,
	vehiclecapacity: string,
	vehiclemodel: string,
	vehiclenumber: string,
	yearofmaking: string
}

@Component({
	selector: 'app-dynamic-modal',
	standalone: true,
	imports: [TelephoneComponent, ReactiveFormsModule, NgIf, GoogleMapsModule, MapComponent, NgbDatepickerModule],
	templateUrl: './dynamic-modal.component.html',
	styleUrl: './dynamic-modal.component.css',
	providers: [NgbModalConfig, NgbModal],
	changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DynamicModalComponent implements OnInit {
	showPassword: boolean = false;
	addOrderURL: string = `${environment.apiBaseUrl}/api/order/add`
	@Input() action!: any
	@ViewChild('addVehicle') addVehiclePopup: ElementRef | undefined;
	@ViewChild('addOrder') addOrderPopup: ElementRef | undefined;
	@ViewChild('delete') deletePopup: ElementRef | undefined;
	@ViewChild('addDriver') addDriverPopup: ElementRef | undefined;
	@ViewChild('telephone') telephonePopup: ElementRef | undefined;
	@ViewChild('selectLocation') selectLocationPopup: ElementRef | undefined;
	@ViewChild('trackVehicle') track_location: ElementRef | undefined;
	locations: any[] = [
		{ lat: 11.6643, lng: 78.1460, id: 1, name: "Salem" },
		{ lat: 9.9252, lng: 78.1198, id: 2, name: "Madurai" },
		{ lat: 10.7867, lng: 76.6548, id: 3, name: "Palakkad" },
		{ lat: 11.3410, lng: 77.7172, id: 4, name: "Erode" },
		{ lat: 11.1944, lng: 77.2686, id: 5, name: "Avinashi" },
		{ lat: 13.6373, lng: 79.5037, id: 6, name: "Renigunta" },
	];
	token!: string
	isDriverFormValid: boolean = true
	map!: any;
	tokenData !: any
	driverForm: FormGroup = new FormGroup({
		newVehicle: new FormControl(null, [Validators.required]),
		name: new FormControl(null, [Validators.required, Validators.pattern(/^[a-zA-Z\s]+$/)]),
		vehicleNumber: new FormControl(null, [Validators.required, Validators.pattern(/^[a-zA-Z0-9\s]+$/)]),
		password: new FormControl(null, [Validators.required, Validators.pattern(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[@!#$%^&*()_+\-=\[\]{};':"\\|.<>\/?]).{8,}$/)]),
		email: new FormControl(null, [Validators.required, Validators.pattern(/^[a-zA-Z0-9.{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*$/,)]),
		location: new FormControl(null, [Validators.required]),
		mobile: new FormControl(null, [Validators.required, Validators.pattern(/^[0-9]{10}$/)]),
		age: new FormControl(null, [Validators.required, Validators.pattern(/^[0-9\s]+$/)]),
		experience: new FormControl(null, [Validators.required, Validators.pattern(/^[0-9\s]+$/)]),
		typeOfEmployee: new FormControl(null, [Validators.required])
	})
	ngOnInit(): void {
		this.currentPosition();
	}
	currentPosition() {
		navigator.geolocation.getCurrentPosition((data) => {
			this.position = {
				lng: data.coords.longitude,
				lat: data.coords.latitude
			}
		})
	}
	isVehicleFormValid: boolean = true
	isOrderFormValid: boolean = true
	vehicleForm: FormGroup = new FormGroup({
		vehicleNumber: new FormControl(null, [Validators.required, Validators.pattern(/^[a-zA-Z0-9\s]+$/)]),
		vehicleCapacity: new FormControl(null, Validators.required),
		yearOfMaking: new FormControl(null, Validators.required),
		// name: new FormControl(null, [Validators.required, Validators.pattern(/^[a-zA-Z\s]+$/)]),
		typeOfVehicle: new FormControl(null, [Validators.required]),
		vehicleModel: new FormControl(null, [Validators.required]),
		manufacturerName: new FormControl(null, [Validators.required]),
		assigneddriver: new FormControl(null, [Validators.required])
	})
	position !: iPosition

	orderForm: FormGroup = new FormGroup({
		customername: new FormControl(null, [Validators.required, Validators.pattern(/^[a-zA-Z\s]+$/)]),
		ordernumber: new FormControl(null, [Validators.required, Validators.pattern(/^[A-Z0-9\s]+$/)]),
		vehicleNumber: new FormControl(null, [Validators.required, Validators.pattern(/^[a-zA-Z0-9\s]+$/)]),
		orderstatus: new FormControl(null, [Validators.required]),
		paymentstatus: new FormControl(null, [Validators.required]),
		orderdate: new FormControl(null, [Validators.required]),
		deliverydate: new FormControl(null, [Validators.required]),
		location: new FormControl(null, [Validators.required]),
	})
	options: google.maps.MapOptions = {
		mapId: "DEMO_MAP_ID",
		center: { lat: 11.0168, lng: 76.9558 },
		zoom: 8
	};
	deleteFn(tab: string, id: string, fn: Function) {
		if (tab === "order") {
			const deleteURL = `${environment.apiBaseUrl}/api/order/delete/${id}`
			this.api.delete(deleteURL, {
				headers: new HttpHeaders({
					'Content-Type': 'application/json',
					'authorization': `Bearer ${this.token}`
				})
			}).subscribe((data) => {
				try {
					if (data.success) {
						fn('')
						window.location.reload()
					}
				}
				catch (err) {
					console.log(err);
				}
			})
		}
		else if (tab === 'driver') {
			const deleteURL = `${environment.apiBaseUrl}/api/driver/delete/${id}`
			this.api.delete(deleteURL, {
				headers: new HttpHeaders({
					'Content-Type': 'application/json',
					'authorization': `Bearer ${this.token}`
				})
			}).subscribe((data) => {
				try {
					if (data.success) {
						fn('')
						window.location.reload()
					}
				}
				catch (err) {
					console.log(err);
				}
			})
		}
		else if (tab === 'vehicle') {
			const deleteURL = `${environment.apiBaseUrl}/api/vehicle/delete/${id}`
			this.api.delete(deleteURL, {
				headers: new HttpHeaders({
					'Content-Type': 'application/json',
					'authorization': `Bearer ${this.token}`
				})
			}).subscribe((data) => {
				try {
					if (data.success) {
						fn('')
						window.location.reload()
					}
				}
				catch (err) {
					console.log(err);
				}
			})
		}
	}
	driverURL: string = `${environment.apiBaseUrl}/api/auth/register`
	vehicleURL: string = `${environment.apiBaseUrl}/api/vehicle/add`
	location: any[] = [];
	constructor(
		config: NgbModalConfig,
		private modalService: NgbModal,
		private api: APIService,
		private router: Router,
		private cdr: ChangeDetectorRef
	) {
		config.backdrop = 'static';
		config.keyboard = false;
		config.windowClass = "dynamic-modal"
		const rawData = localStorage.getItem("User Data");
		this.token = rawData ? JSON.parse(rawData).token : null
		this.getFreeDriversFn()
		this.getAssignedVehicles()
	}
	forceTrigger() {
		this.orderForm.get('location')?.setValue(this.orderForm.get('location')?.value);
	}
	async open(content: any) {
		if (content === 'addVehicle') {
			this.modalService.open(this.addVehiclePopup)
		}
		else if (content === 'addDriver') {
			this.modalService.open(this.addDriverPopup)
			this.getFreeVehicles()
		}
		else if (content === 'editDriver') {
			await this.modalService.open(this.addDriverPopup)
			await this.getFreeVehicles()
			await this.getDriverDetailsById()
		}
		else if (content === 'addOrder') {
			this.modalService.open(this.addOrderPopup)
			this.getFreeVehicles()
		}
		else if (content === 'delete') {
			this.modalService.open(this.deletePopup)
		}
		else if (content === "telephone") {
			this.modalService.open(this.telephonePopup)
		}
		else if (content === "trackVehicle") {
			this.modalService.open(this.track_location)
		}
		else if (content === "selectLocation") {
			this.modalService.open(this.selectLocationPopup)
			if (this.orderForm.value.location.lat !== this.position.lat || this.orderForm.value.location.lng !== this.position.lng) {
				this.position = this.orderForm.value.location
			}
		}
	}
	driverFormDetailsFn() {
		this.isDriverFormValid = true
		Object.entries(this.driverForm.value).map((val) => {
			if (!val[1]) {
				this.isDriverFormValid = false
			}
		})
		const decodedToken: any = jwtDecode(this.token);
		const payload: {
			createdby?: string,
			adminid?: string,
			ownerid?: string,
			role: string,
			superadminid?: string
		} = { role: 'tenant' }
		if (decodedToken.role === 'superadmin') {
			payload.createdby = decodedToken.superadminid
			payload.superadminid = decodedToken.superadminid
		}
		else if (decodedToken.role === 'admin') {
			payload.superadminid = decodedToken.ownerid
			payload.adminid = decodedToken.adminid

		}
		const updatedPayload = ({ ...this.driverForm.value, ...payload });
		if (this.isDriverFormValid) {

			if (this.action.name.toLowerCase() === 'adddriver') {
				this.api.postMethod(this.driverURL, updatedPayload).subscribe(async (result: any) => {
					if (result.success) {
						await console.log(result);
						await setTimeout(() => window.location.reload(), 1000);
					}
				})
			}
			else if (this.action.name.toLowerCase() === 'editdriver') {
				const editDriverByIdURL= `${environment.apiBaseUrl}/api/driver/edit/${this.action.id}`;
				this.api.editUserById(editDriverByIdURL, updatedPayload,{
					headers: new HttpHeaders({
						'Content-Type': 'application/json',
						'authorization': `Bearer ${this.token}`
					})
				}).subscribe(async (result: any) => {
					if (result.success) {
						await console.log(result);
						await setTimeout(() => window.location.reload(), 1000);
					}
				})
			}
			console.log(this.driverForm);
		}

	}
	freeVehicles!: iVehicle[]
	assignedVehicles!: iVehicle[]
	getFreeVehicles() {
		const getFreeVehiclesURL = `${environment.apiBaseUrl}/api/vehicle/get/all/free`
		this.api.getAllUsers(getFreeVehiclesURL, {
			headers: new HttpHeaders({
				'Content-Type': 'application/json',
				'authorization': `Bearer ${this.token}`
			})
		}).subscribe((data) => {
			if (data.success) {
				this.freeVehicles = data.response
			}
			console.log(this.freeVehicles);
		})
	}
	getAssignedVehicles() {
		const getAssignedVehiclesURL = `${environment.apiBaseUrl}/api/vehicle/get/all/assigned`
		this.api.getAllUsers(getAssignedVehiclesURL, {
			headers: new HttpHeaders({
				'Content-Type': 'application/json',
				'authorization': `Bearer ${this.token}`
			})
		}).subscribe((data) => {
			if (data.success) {
				this.assignedVehicles = data.response
			}
		})
	}
	vehicleFormDetailsFn() {
		const token = localStorage.getItem('User Data')
		const parsedToken = token ? JSON.parse(token).token : null
		Object.entries(this.vehicleForm.value).map((val) => {
			if (!val[1]) {
				this.isVehicleFormValid = false
			}
		})
		if (this.isVehicleFormValid) {
			this.api.postMethod(this.vehicleURL, this.vehicleForm.value, {
				headers: new HttpHeaders({
					'Content-Type': 'application/json',
					'authorization': `Bearer ${parsedToken}`
				})
			}).subscribe((data) => {
				console.log(data);
			})
		}
		console.log(this.vehicleForm);
	}
	togglePasswordVisibility() {
		this.showPassword = !this.showPassword;
	}
	getGeoCodes(event: google.maps.MapMouseEvent) {
		if (event && event.latLng) {
			this.position = {
				lat: event?.latLng?.lat(),
				lng: event?.latLng?.lng()
			}

		} else {
			console.error("Map click event did not return latLng data.");
		}
	}
	confirmLocation() {
		this.orderForm.patchValue({
			location: this.position
		})
	}
	orderFormDetailsFn(fn: Function, form: FormGroup) {
		const token = localStorage.getItem('User Data')
		const parsedToken = token ? JSON.parse(token).token : null
		Object.entries(this.orderForm.value).map((val) => {
			if (!val[1]) {
				this.isOrderFormValid = false
			}
		})
		console.log(this.orderForm.value);
		if (this.isOrderFormValid) {
			this.api.postMethod(this.addOrderURL, this.orderForm.value, {
				headers: new HttpHeaders({
					'Content-Type': 'application/json',
					'authorization': `Bearer ${parsedToken}`
				})
			}).subscribe((data) => {
				if (data.success) {
					this.closeFn(fn, form);
					window.location.reload();
				}
			})
		}
		console.log(this.orderForm, this.isDriverFormValid);
	}
	onChange(data: any) {
		this.position = data.lngLat;

	}
	closeSelectLocationFn(data: any) {
		data('Cross click')
	}
	resetSelectLocationFn(data: any) {
		this.orderForm.value.location = this.position
		data('Cross click')
	}
	closeFn(fn: any, form: FormGroup) {
		fn()
		form.reset()
	}
	clearVehicleNumber() {
		this.driverForm.patchValue({ vehicleNumber: null })
	}
	setVehicleNumber() {
		if (this.action.name === 'editDriver') {
			this.getDriverDetailsById()
		}
	}
	freeDrivers !: any
	getFreeDriversFn() {
		const getFreeDriversURL = `${environment.apiBaseUrl}/api/driver/get/free`
		this.api.getAllUsers(getFreeDriversURL, {
			headers: new HttpHeaders({
				'Content-Type': 'application/json',
				'authorization': `Bearer ${this.token}`
			})
		}).subscribe((data) => {
			if (data.success) {
				this.freeDrivers = data.data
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
	async getDriverDetailsById() {
		const id = await this.action.id;
		const getDriverDetailsByIdURL = await `${environment.apiBaseUrl}/api/driver/getDetails/${id}`
		this.api.getAllUsers(getDriverDetailsByIdURL, {
			headers: new HttpHeaders({
				'Content-Type': 'application/json',
				'authorization': `Bearer ${this.token}`
			})
		}).subscribe((data) => {
			this.driverForm.patchValue({ ...data.data, typeOfEmployee: data.data.typeofemployee, vehicleNumber: data.data.vehiclenumber, newVehicle: 'false' })
			console.log('driverForm: ', this.driverForm);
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
}
