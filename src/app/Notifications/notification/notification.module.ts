import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { NotificationRoutingModule } from './notification-routing.module';


@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    NotificationRoutingModule
  ]
})
export class NotificationModule { }

export interface Notification {
  id: string;
  title: string;
  message: string;
  redirectUrl?: string;
  imageUrl?: string;
  seen: boolean;
  createdAt: string;

}
