import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ComponentRoutes } from '../shared/utils/component-routes';
import { CartComponent } from './components/cart/cart.component';
import { CheckoutComponent } from './components/checkout/checkout.component';
import { authGuard } from '../guards/auth.guard';

const routes: Routes = [
   {path: ComponentRoutes.VIEWCART, component: CartComponent,canActivate: [authGuard]},
   {path: ComponentRoutes.CHECKOUT, component: CheckoutComponent,canActivate: [authGuard]},
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class CartRoutingModule { }
