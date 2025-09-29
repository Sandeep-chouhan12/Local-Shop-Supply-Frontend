import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { ComponentRoutes } from '../../../shared/utils/component-routes';
import { CommonModule } from '@angular/common';
import { EmailVerificationService } from '../../services/email-verification.service';

@Component({
  selector: 'app-verify-email',
  imports: [ReactiveFormsModule,CommonModule],
  templateUrl: './verify-email.component.html',
  styleUrl: './verify-email.component.css'
})
export class VerifyEmailComponent {
 
  verifyEmailForm: FormGroup;

  constructor(private fb: FormBuilder, private authService: AuthService,private router: Router,private emailVerificationService: EmailVerificationService) {

    this.verifyEmailForm = this.fb.group({
      email: [
        '',
        [
          Validators.required,
          Validators.email,
          Validators.pattern(/^[a-z][a-z0-9._-]*@[a-z0-9.-]+\.com$/)
        ]
      ]
    });

  }
  
  onSubmit() {
    if (this.verifyEmailForm.valid) {
      // Call your OTP verification method
      const emailValue = this.verifyEmailForm.value.email;
      const otpType = "FORGOT_PASSWORD";
      const emailDto = { email: emailValue, otpType };
      // Example:
      console.log("Form Values:", emailDto);
       this.emailVerificationService.verifyEmail(emailDto);
  
          } else {
            alert("Form is invalid");
          }
        }    
       
  getErrorMessage(controlName: string): string {
          console.log("getErrorMessage called for:", controlName);
          const control = this.verifyEmailForm.get(controlName);
      
          if (!control || !control.errors || !control.touched) return '';
      
          if (control.errors['required']) {
            return 'This field is required.';
          }
      
          if (control.errors['email']) {
            return 'Enter a valid email address.';
          }
      
          if (control.errors['pattern']) {
            if (controlName === 'email') {
              return 'Email must start with a lowercase letter and end with .com';
            }
          }
      
          return 'Invalid input.';
        }
  }