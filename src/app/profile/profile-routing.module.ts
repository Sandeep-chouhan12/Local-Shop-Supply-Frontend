import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ComponentRoutes } from '../shared/utils/component-routes';
import { UserProfileComponent } from './user-profile/user-profile.component';
import { authGuard } from '../guards/auth.guard';

const routes: Routes = [

   {path: ComponentRoutes.USERPROFILE, component: UserProfileComponent,canActivate: [authGuard]},
  
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ProfileRoutingModule { }
