import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './Components/login/login.component';
import { ComponentRoutes } from '../shared/utils/component-routes';
import { Verify } from 'crypto';
import { VerifyOtpComponent } from './Components/verify-otp/verify-otp.component';
import { RegisterComponent } from './Components/register/register.component';
import { DeliveryPersonRegistrationComponent } from './Components/delivery-person-registration/delivery-person-registration.component';
import { VerifyEmailComponent } from './Components/verify-email/verify-email.component';
import { ForgotPasswordComponent } from './Components/forgot-password/forgot-password.component';
import { authGuard } from '../guards/auth.guard';

const routes: Routes = [
  { path: ComponentRoutes.LOGIN, component: LoginComponent ,canActivate: [authGuard]},
  { path: ComponentRoutes.VERIFYOTP, component: VerifyOtpComponent,canActivate: [authGuard]},
  { path: ComponentRoutes.REGISTRATION, component: RegisterComponent ,canActivate: [authGuard]},
  { path: ComponentRoutes.DELIVERY_PARTNER_REGISTRATION, component: DeliveryPersonRegistrationComponent ,canActivate: [authGuard]},
  { path: ComponentRoutes.VERIFYEMAIL, component: VerifyEmailComponent,canActivate: [authGuard] },
  { path: ComponentRoutes.FORGOTPASSWORD, component: ForgotPasswordComponent,canActivate: [authGuard] },
  
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AuthRoutingModule { }
