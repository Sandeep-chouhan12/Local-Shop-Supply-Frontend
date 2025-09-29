import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { DeliveryPersonRoutingModule } from './delivery-person-routing.module';
import { DeliveryPersonComponent } from './components/delivery-person/delivery-person.component';


@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    DeliveryPersonRoutingModule,
    DeliveryPersonComponent
  ]
})
export class DeliveryPersonModule { }
