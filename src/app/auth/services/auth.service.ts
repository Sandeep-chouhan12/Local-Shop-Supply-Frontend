import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  registerDeliveryPerson(formData: FormData) {
    throw new Error('Method not implemented.');
  }
  private apiUrl = 'http://localhost:8081/auth/user'; // Replace with your API endpoint
 
  constructor(private http: HttpClient) {}

  login(credentials:any): Observable<any> {
   console.log("login called",credentials);
    return this.http.post(`${this.apiUrl}/userLogin`, credentials);
  }
  
  verifyOtp(otpData: { otp: string }): Observable<any> {
  console.log("OTP Verification Data ==== > :", otpData);
    return this.http.post(`${this.apiUrl}/verifyOtp`, otpData);
  }

  verifyOtpForDeliveryProof(otpData: { otp: string,email :string }): Observable<any> {
  console.log("OTP Verification Data ==== > :", otpData);
    return this.http.post(`${this.apiUrl}/verifyOtpForDeliveryProof`,otpData);
  }


  register(formData: FormData): Observable<any> {
    return this.http.post(`${this.apiUrl}/registerShop`, formData);
  }

  registerDeliveryPartner(formData: FormData): Observable<any> {
    return this.http.post(`${this.apiUrl}/registerDeliveryPartner`, formData);
  }

  verifyEmail(emailDto: any): Observable<any> {
    console.log("Email Verification Auth Service:", emailDto);

      return this.http.post(`${this.apiUrl}/verifyEmail`, emailDto);

  }
  verifyEmailForRegistration(emailDto: any): Observable<any> {
    console.log("Email Verification Auth Service:", emailDto);

      return this.http.post(`${this.apiUrl}/verifyEmailForRegistration`, emailDto);
  }

  
  resetPassword(changePasswordRequest: any): Observable<any> {
     return this.http.post(`${this.apiUrl}/changePassword`, changePasswordRequest);
  }

 
  logout(): Observable<any> {
   return this.http.get(`${this.apiUrl}/logout`);
   }

  isAuthenticated(): boolean {
    // Check if the user is authenticated
    return !!localStorage.getItem('authToken');
  }
}
