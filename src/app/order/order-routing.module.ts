import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ComponentRoutes } from '../shared/utils/component-routes';
import { OrderListComponent } from './components/order-list/order-list.component';
import { OrderDetailComponent } from './components/order-detail/order-detail.component';
import { MyOrdersComponent } from './components/my-orders/my-orders.component';
import { DeliveryPartnerOrdersComponent } from './components/delivery-partner-orders/delivery-partner-orders.component';
import { authGuard } from '../guards/auth.guard';

const routes: Routes = [
  {path: `${ComponentRoutes.ORDERLIST}/:status`, component: OrderListComponent ,canActivate: [authGuard]},
  {path: ComponentRoutes.ORDERDETAILS+`/:id`, component: OrderDetailComponent,canActivate: [authGuard]},
  {path: ComponentRoutes.MY_ORDERS, component: MyOrdersComponent,canActivate: [authGuard]},
  {path: `${ComponentRoutes.DELIVERYPERSONORDERLIST}/:status`, component: DeliveryPartnerOrdersComponent,canActivate: [authGuard]},

  
  
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class OrderRoutingModule { }
