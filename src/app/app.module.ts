import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NgxIntlTelInputModule } from 'ngx-intl-tel-input';
import { GoogleMapsModule } from '@angular/google-maps';
import { DynamicModalComponent } from './component/dynamic-modal/dynamic-modal.component';

@NgModule({
  declarations: [DynamicModalComponent],
  imports: [
    CommonModule,
    NgxIntlTelInputModule,
    GoogleMapsModule
  ]
})
export class AppModule { }
