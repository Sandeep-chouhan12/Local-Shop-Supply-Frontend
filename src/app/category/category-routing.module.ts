import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ComponentRoutes } from '../shared/utils/component-routes';
import { CategoryListComponent } from './components/category-list/category-list.component';
import { CategoryDetailsComponent } from './components/category-details/category-details.component';
import { AddCategoryComponent } from './components/add-category/add-category.component';
import { authGuard } from '../guards/auth.guard';
const routes: Routes = [
 { path: `${ComponentRoutes.CATEGORIESLIST}/:status`, component: CategoryListComponent ,canActivate: [authGuard]},
 {path: ComponentRoutes.CATEGORIESDETAIL+`/:id`, component: CategoryDetailsComponent,canActivate: [authGuard]},
 {path: ComponentRoutes.CATEGORIESADD, component: AddCategoryComponent,canActivate: [authGuard]},
 {path: ComponentRoutes.EDITCATEGORY+`/:id`, component: AddCategoryComponent,canActivate: [authGuard]},

];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class CategoryRoutingModule { }
