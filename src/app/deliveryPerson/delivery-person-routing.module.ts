import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ComponentRoutes } from '../shared/utils/component-routes';
import { DeliveryPersonComponent } from './components/delivery-person/delivery-person.component';
import { DeliveryPersonDetailsComponent } from './components/delivery-person-details/delivery-person-details.component';
import { authGuard } from '../guards/auth.guard';

const routes: Routes = [
  { path: `${ComponentRoutes.DELIVERYPERSONLIST}/:status`, component: DeliveryPersonComponent ,canActivate: [authGuard]},
  {path: ComponentRoutes.DELIVERYPERSONDETAILS+`/:id`, component: DeliveryPersonDetailsComponent,canActivate: [authGuard]},
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class DeliveryPersonRoutingModule { }
