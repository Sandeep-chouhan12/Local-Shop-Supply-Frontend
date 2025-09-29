import { Routes } from '@angular/router';
import { ComponentRoutes } from './shared/utils/component-routes';
import { UserDetailsComponent } from './user/components/user-details/user-details.component';

export const routes: Routes = [
    {
        path: ComponentRoutes.HOME,
        loadChildren: () => import('./landing/landing.module').then(m => m.LandingModule)
    },

    {
        path: ComponentRoutes.AUTH,
        loadChildren: () => import('./auth/auth.module').then(m => m.AuthModule)
    },
    {
        path: ComponentRoutes.HOME,
        loadChildren: () => import('./home/home.module').then(m => m.HomeModule)
    },
    {
        path: ComponentRoutes.DASHBOARD,
        loadChildren: () => import('./dashboard/dashboard.module').then(m => m.DashboardModule)
        
    },   
  


];
