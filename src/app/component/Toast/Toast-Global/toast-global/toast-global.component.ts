import { Component, inject, OnDestroy, TemplateRef } from '@angular/core';
import { ToastService } from '../../../../services/Toast/toast.service';
import { NgbTooltipModule } from '@ng-bootstrap/ng-bootstrap';
import { ToastContainerComponent } from '../../Toast-Container/toast-container/toast-container.component';

@Component({
  selector: 'app-toast-global',
  imports: [NgbTooltipModule,ToastContainerComponent],
  templateUrl: './toast-global.component.html',
  styleUrl: './toast-global.component.css'
})
export class ToastGlobalComponent implements OnDestroy {
  toastService = inject(ToastService)
  showStandard(template: TemplateRef<any>){
    this.toastService.show({template})
  }
  showSuccess(template:TemplateRef<any>){
		this.toastService.show({ template, classname: 'bg-success text-light', delay: 10000 });
  }

  showDanger(template: TemplateRef<any>) {
		this.toastService.show({ template, classname: 'bg-danger text-light', delay: 15000 });
	}
  	ngOnDestroy(): void {
		this.toastService.clear();
	}
}
