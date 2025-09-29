import { Component } from '@angular/core';
import { AbstractControl, FormBuilder, FormGroup, NgModel, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';
import { ComponentRoutes } from '../../../shared/utils/component-routes';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-forgot-password',
  imports: [ReactiveFormsModule,CommonModule],
  templateUrl: './forgot-password.component.html',
  styleUrl: './forgot-password.component.css'
})
export class ForgotPasswordComponent {
  resetPasswordForm: FormGroup;

  constructor(private fb: FormBuilder, private authService: AuthService, private router: Router) {
    this.resetPasswordForm = this.fb.group({
      password: ['',
         [
            Validators.required, 
            Validators.minLength(8),
            Validators.pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%?&])[A-Za-z\d@$!%?&]{8,}$/)
         ]],
      confirmPassword: ['', [Validators.required]]
    }, {
      validators: this.passwordsMatchValidator
    });
  

  }

  passwordsMatchValidator(form: AbstractControl) {
    const password = form.get('password')?.value;
    const confirmPassword = form.get('confirmPassword')?.value;
    return password === confirmPassword ? null : { passwordMismatch: true };
  }
  
  onSubmit() {
    if (this.resetPasswordForm.valid) {
      const { password ,confirmPassword} = this.resetPasswordForm.value;

      const changePasswordRequest = {
        password,
        confirmPassword
      };

      console.log("Form Submitted:", this.resetPasswordForm.value);
      // Send password to backend
      this.authService.resetPassword(changePasswordRequest).subscribe({
        next: (response: any) => {
                  console.log("API Response:", response);
    
                 alert(response.message)
                     // ✅ Navigate to OTP verification page
                this.router.navigate([ComponentRoutes.LOGIN_BASE_ROUTES]);
                  
                },
             error: (error) => {
                  console.error("Login Error:", error);
        
                  alert(error.error.message );
                  // alert("Login failed. Please check your credentials.");
                }
             });
            } else {
              alert("Form Data is invalid");
            } 
    }

  getErrorMessage(controlName: string): string {
      const control = this.resetPasswordForm.get(controlName);
  
      if (!control || !control.errors || !control.touched) return '';
  
      if (control.errors['required']) {
        return 'This field is required.';
      }
  
      if (control.errors['minlength']) {
        return `Minimum ${control.errors['minlength'].requiredLength} characters required.`;
      }
  
      if (control.errors['pattern']) {
        if (controlName === 'password') {
          return 'Password must have uppercase, lowercase, number, and special character.';
        }
      }
  
      if (this.resetPasswordForm.errors?.['passwordMismatch'] && controlName === 'confirmPassword') {
        return 'Passwords do not match.';
      }
  
      return 'Invalid input.';
    }

}
