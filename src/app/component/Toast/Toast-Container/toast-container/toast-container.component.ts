import { Component,inject } from '@angular/core';
import { ToastService } from '../../../../services/Toast/toast.service';
import { NgTemplateOutlet } from '@angular/common';
import { NgbToastModule } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-toast-container',
  imports: [NgbToastModule,NgTemplateOutlet],
  templateUrl: './toast-container.component.html',
  host: { class: 'toast-container position-fixed top-0 end-0 p-3', style: 'z-index: 1200' },
  styleUrl: './toast-container.component.css'
})
export class ToastContainerComponent {
	toastService = inject(ToastService);
}
