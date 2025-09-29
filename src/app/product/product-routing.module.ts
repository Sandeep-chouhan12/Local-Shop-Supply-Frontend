import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ComponentRoutes } from '../shared/utils/component-routes';
import { ProductListComponent } from './components/product-list/product-list.component';
import { ProductDetailsComponent } from './components/product-details/product-details.component';
import { AddProductComponent } from './components/add-product/add-product.component';
import { ProductListForShopComponent } from './components/product-list-for-shop/product-list-for-shop.component';
import { ViewProductComponent } from './components/view-product/view-product.component';
import { SearchProductComponent } from './components/search-product/search-product.component';
import { authGuard } from '../guards/auth.guard';
const routes: Routes = [

  {path: `${ComponentRoutes.PRODUCTLIST}/:status`, component: ProductListComponent ,canActivate: [authGuard]},
  {path: ComponentRoutes.PRODUCTDETAILS+`/:id`, component: ProductDetailsComponent,canActivate: [authGuard]},
  {path: ComponentRoutes.PRODUCTADD, component: AddProductComponent,canActivate: [authGuard]},
  {path: ComponentRoutes.UPDATEPRODUCT+`/:id`, component: AddProductComponent,canActivate: [authGuard]},
  {path: ComponentRoutes.PRODUCTLISTFORSHOP, component: ProductListForShopComponent,canActivate: [authGuard]},
  {path: ComponentRoutes.VIEWPRODUCT, component: ViewProductComponent,canActivate: [authGuard]},
  {path: ComponentRoutes.SEARCHPRODUCT, component: SearchProductComponent,canActivate: [authGuard]},
   
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ProductRoutingModule { }
