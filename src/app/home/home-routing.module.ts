import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ComponentRoutes } from '../shared/utils/component-routes';
import { HomeComponent } from './components/home/home.component';
import { NotFoundComponent } from '../shared/components/not-found/not-found.component';

const routes: Routes = [
//   {
//     path:ComponentRoutes.NOTFOUND,
//     component:NotFoundComponent
// },
  {
    path:'',
    component:HomeComponent,
    children:[
      {
        path: ComponentRoutes.DASHBOARD,
        loadChildren: () =>
          import('../dashboard/dashboard.module').then((m) => m.DashboardModule),
      },
      {
          path: ComponentRoutes.USER,
          loadChildren: () =>
            import('../user/user.module').then((m) => m.UserModule),
    },
     {
          path: ComponentRoutes.USERPINFO,
          loadChildren: () =>
            import('../profile/profile.module').then((m) => m.ProfileModule),
    },
   {
        path: ComponentRoutes.DELIVERYPERSON,
        loadChildren: () => import('../deliveryPerson/delivery-person.module').then(m => m.DeliveryPersonModule)
    },
     {
        path: ComponentRoutes.CATEGORIES,
        loadChildren: () => import('../category/category.module').then(m => m.CategoryModule)
    },
     {
        path: ComponentRoutes.PRODUCT,
        loadChildren: () => import('../product/product.module').then(m => m.ProductModule)
    },
     {
        path: ComponentRoutes.ORDER,
        loadChildren: () => import('../order/order.module').then(m => m.OrderModule)
    },
     {
        path: ComponentRoutes.CART,
        loadChildren: () => import('../cart/cart.module').then(m => m.CartModule)
    }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes),],
  exports: [RouterModule]
})
export class HomeRoutingModule { }
