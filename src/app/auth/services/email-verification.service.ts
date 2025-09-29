import { Injectable } from '@angular/core';
import { AuthService } from './auth.service';
import { Router } from '@angular/router';
import { ComponentRoutes } from '../../shared/utils/component-routes';

@Injectable({
  providedIn: 'root'
})
export class EmailVerificationService {
  public userEmail: any ; // ✅ Store email for later reuse


  constructor( private authService: AuthService,private router: Router) {

  
  }

  verifyEmail(emailDto: any) {
    console.log("Email Verification Service:",emailDto);
    this.authService.verifyEmail(emailDto).subscribe({
     next: (apiResponse) => {
     console.log("API Response:", apiResponse);
              
      // Handle OTP and Token
     const innerResponse=apiResponse.response;
      const otp = innerResponse.otp;
      const token = innerResponse.authToken;
      localStorage.setItem('authToken', token);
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
           error: (error) => {
             console.error("Registration failed:", error);
             alert(error.error.message );
           }
         });
        }
        
    verifyEmailForRegistration(emailDto: any) {
          console.log("Email Verification Service:",emailDto);
          this.authService.verifyEmailForRegistration(emailDto).subscribe({
           next: (apiResponse) => {
           console.log("API Response:", apiResponse);
                    
            // Handle OTP and Token
           const innerResponse=apiResponse.response;
            const otp = innerResponse.otp;
            const token = innerResponse.authToken;
             if(token){
               // Store the token in localStorage or sessionStorage
                localStorage.setItem('authToken', token);
                console.log("AuthToken:", localStorage.getItem('authToken'));
                          
                // Navigate to OTP verification page or handle OTP logic
                 console.log("OTP:", otp);
                 alert(apiResponse.message + " OTP: " + otp);
                  
                // ✅ Navigate to OTP verification page
                this.router.navigate([ComponentRoutes.VERIFY_OTP_BASE_ROUTES]);
                 }       
                 },
                 error: (error) => {
                   console.error("Registration failed:", error);
                   alert(error.error.message );
                 }
               });
              }
}
