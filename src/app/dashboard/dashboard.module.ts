import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { DashboardRoutingModule } from './dashboard-routing.module';


@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    DashboardRoutingModule,
  ]
})

export class DashboardModule { }

export interface EntityStats {
  
  response:Response;
  kpiChange: string;
  kpiPositive: boolean;
  icon: string;
  title: string;
}
export interface Response{
   total: number;
  active: number;
  deleted: number;
}
