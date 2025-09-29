import { Component } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { ComponentRoutes } from '../../../shared/utils/component-routes';

@Component({
  selector: 'app-login',
  imports: [FormsModule,CommonModule,ReactiveFormsModule,RouterModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  loginForm: FormGroup;
  email: string = '';
  password: string = '';
  routes = ComponentRoutes;
  private router: Router;
  loading = false;

  
 


  constructor(private fb: FormBuilder, private authService: AuthService, private routers: Router) {
   this.router =  routers;
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(8)]]
    });
    
  }
  onSubmit() {
      this.loading = true;
    if (this.loginForm.valid) {
      console.log(this.loginForm.value);
      this.authService.login(this.loginForm.value).subscribe(
        (apiResponse: any) => {
          console.log("API Response:", apiResponse);
          this.loading = false;
  
          // Handle OTP and Token
          const innerResponse=apiResponse.response;
          const otp = innerResponse.otp;
          const token = innerResponse.token;
          if(token){
          // Store the token in localStorage or sessionStorage
          localStorage.setItem('authToken', token);
           console.log("Token:", localStorage);
        
           // Navigate to OTP verification page or handle OTP logic
          console.log("OTP:", otp);
          alert(apiResponse.message + " OTP: " + otp);

             // ✅ Navigate to OTP verification page
        this.router.navigate([ComponentRoutes.VERIFY_OTP_BASE_ROUTES]);
          }
        },
        error => {
          console.error("Login Error:", error);
          this.loading = false
          alert(error.error.message);
          // alert("Login failed. Please check your credentials.");
        }
      );
    } else {
      alert("Form Data is invalid");
    }
  }
}
