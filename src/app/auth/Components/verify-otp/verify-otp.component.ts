import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { CommonModule } from '@angular/common';
import { ComponentRoutes } from '../../../shared/utils/component-routes';
import { NavigationEnd, Router } from '@angular/router';
import { VerifyEmailComponent } from '../verify-email/verify-email.component';
import { EmailVerificationService } from '../../services/email-verification.service';
import { getEmailFromToken, getOtpTypeFromToken, getUserTypeFromToken } from '../../models/TokenPayload';
import { filter } from 'rxjs';
import { jwtDecode } from 'jwt-decode';
import { DeliveryPersonService } from '../../../services/deliveryPerson/delivery-person.service';
interface DecodedToken {
  userRole: string;
  // other fields like email, exp, etc.
}
@Component({
  selector: 'app-verify-otp',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './verify-otp.component.html',
  styleUrl: './verify-otp.component.css'
})
export class VerifyOtpComponent {
  otpForm: FormGroup;
  countdown: number = 30;
  canResend: boolean = false;
  private timerInterval: any;
  email: any;
  userRole: string = '';
  constructor(private fb: FormBuilder, private authService: AuthService, private router: Router, private deliveryPersonService: DeliveryPersonService, private emailVerificationService: EmailVerificationService) {

    this.otpForm = this.fb.group({
      otp: ['', [Validators.required]]
    });

  }
  ngOnInit(): void {
    console.log("====== >ngOnInit called");
    this.startCountdown();
  }

  onSubmit() {
    if (this.otpForm.valid) {
      console.log("OTP Form Submitted:", this.otpForm.value);

      this.authService.verifyOtp(this.otpForm.value).subscribe({
        next: (response: any) => {
          console.log("OTP Verification Response:", response);
          const accessToken = response.response.accessToken;
          const otpType = response.response.otpType;

          console.log("OTP Verification Success:", response);
          alert(response.message);

          console.log("OTP Type :", response.response.otpType);

          // Navigate to the next page or perform further actions
          switch (otpType) {
            case 'LOGIN':
              // Store the access token in localStorage or sessionStorage
              localStorage.setItem('accessToken', accessToken);
              console.log("Access Token:", localStorage.getItem('accessToken'));
              localStorage.removeItem('authToken');
              const token = localStorage.getItem('accessToken');
              if (token) {
                console.log("jwt decode run ====== > ")
                try {
                  const decoded = jwtDecode<DecodedToken>(token);
                  this.userRole = decoded.userRole;
                  console.log('User Role ===== > :', this.userRole);
                } catch (error) {
                  console.error('Invalid token:', error);
                }
              }
              if (this.userRole === 'DELIVERY_PARTNER') {
                if (this.userRole === 'DELIVERY_PARTNER') {
                  if ('geolocation' in navigator) {
                    navigator.geolocation.getCurrentPosition(
                      (position) => {
                        const latitude = position.coords.latitude;
                        const longitude = position.coords.longitude;

                        console.log('Current location:', latitude, longitude);

                        // Now call the API after location is fetched
                        this.deliveryPersonService.sendLocation({ latitude, longitude }).subscribe({
                          next: (res) => console.log('Location sent successfully!', res),
                          error: (err) => console.error('Failed to send location', err)
                        });
                      },
                      (error) => {
                        console.error('Error getting location:', error.message);
                      }
                    );
                  } else {
                    console.error('Geolocation is not supported by this browser.');
                  }
                }
              }
              this.router.navigate([ComponentRoutes.HOME, ComponentRoutes.DASHBOARD]);
              break;
            case 'REGISTER':
              this.router.navigate([ComponentRoutes.LOGIN_BASE_ROUTES]);
              break;
            case 'FORGOT_PASSWORD':
              console.log("FORGOT_PASSWORD OTP Type");
              this.router.navigate([ComponentRoutes.FORGOT_PASSWORD_BASE_ROUTES]);
              break;
          }
        },
        error: (error) => {
          console.error("OTP Verification Error:", error);
          alert(error.error.message);
        }
      });
    } else {
      alert("Please enter a valid OTP.");
    }
  }

  startCountdown() {
    console.log("====== >Countdown started");
    this.canResend = false;
    this.countdown = 30;
    this.timerInterval = setInterval(() => {
      this.countdown--;
      if (this.countdown === 0) {
        this.canResend = true;
        clearInterval(this.timerInterval);
      }
    }, 1000);
  }

  // ✅ Resend OTP method
  resendOtp() {

    if (!this.canResend)
      return;
    this.email = getEmailFromToken();
    const otpType = getOtpTypeFromToken();
    const userType = getUserTypeFromToken();
    const emailDto = { email: this.email, otpType };
    this.startCountdown();
    if (otpType == "REGISTER") {
      const emailDto = { email: this.email, userType };
      this.emailVerificationService.verifyEmailForRegistration(emailDto);
    }
    else {
      console.log("OTP Type from Token:", otpType);
      console.log("Email for OTP Resend:", this.email);
      this.emailVerificationService.verifyEmail(emailDto);
    }
  }


  currentLatitude: number | null = null;
  currentLongitude: number | null = null;
  locationError: string | null = null;

}