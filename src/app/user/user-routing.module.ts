import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AddUserComponent } from './components/add-user/add-user.component';
import { UserListComponent } from './components/user-list/user-list.component';
import { ComponentRoutes } from '../shared/utils/component-routes';
import { UserDetailsComponent } from './components/user-details/user-details.component';
import { authGuard } from '../guards/auth.guard';
// import { DeletedUserListComponent } from './components/deleted-user-list/deleted-user-list.component';

const routes: Routes = [
  { path:ComponentRoutes.USERADD, component: AddUserComponent ,canActivate: [authGuard]},
  { path: `${ComponentRoutes.SHOPLIST}/:status`, component: UserListComponent,canActivate: [authGuard]},
  { path:ComponentRoutes.USERDETAILS+`/:id`, component: UserDetailsComponent,canActivate: [authGuard]},

];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class UserRoutingModule { 
  ngOnInit() {
    console.log('UserRoutingModule initialized');
  }
}
