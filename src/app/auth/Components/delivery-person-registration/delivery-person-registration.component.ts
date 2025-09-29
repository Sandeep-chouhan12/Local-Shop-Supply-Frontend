import { Component } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';
import { ComponentRoutes } from '../../../shared/utils/component-routes';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-delivery-person-registration',
  imports: [ReactiveFormsModule,FormsModule,CommonModule],
  templateUrl: './delivery-person-registration.component.html',
  styleUrl: './delivery-person-registration.component.css'
})
export class DeliveryPersonRegistrationComponent {
  registerForm: FormGroup;
  selectedRole = 'DELIVERY_PARTNER';
  loading: boolean = false;
  constructor(private fb: FormBuilder, private authService: AuthService, private router: Router) {
    this.registerForm = this.fb.group({
      name: ['', [Validators.required, Validators.pattern(/^[a-zA-Z\s]*$/)]],
      email: ['', [Validators.required, Validators.pattern(/^[a-z][a-z0-9._-]*@[a-z0-9.-]+\.com$/)]],
      password: ['', [
        Validators.required,
        Validators.pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%?&])[A-Za-z\d@$!%?&]{8,}$/)
      ]],
      confirmPassword: ['', Validators.required],
      mobile: ['', [Validators.required, Validators.pattern(/^[6-9]\d{9}$/)]],
      address: ['', [Validators.required, Validators.pattern(/^[A-Za-z0-9,\s]*$/)]],
      city: ['', [Validators.required, Validators.maxLength(100)]],
      state: ['', [Validators.required, Validators.maxLength(100)]],
      pincode: ['', [Validators.required, Validators.pattern(/^[1-9][0-9]{5}$/)]],
      dateOfBirth: ['', Validators.required],
      gender: ['', Validators.required],
      aadhaarCard: [null, Validators.required],
      panCard: [null, Validators.required],
      role: ['Delivery_Partner', Validators.required]
    }, { validators: this.matchPasswords });
  }

  selectRole(role: string) {
    this.selectedRole = role;
    // You can do more logic here if needed, e.g., form changes based on role
  }

  navigateToShop() {
    this.router.navigate([ComponentRoutes.REGISTRATION_BASE_ROUTES]);
  }

  onFileChange(event: any, controlName: string) {
    const file = event.target.files[0];
    if (file) {
      this.registerForm.patchValue({
        [controlName]: file
      });
      this.registerForm.get(controlName)?.updateValueAndValidity();
    }
  }

  onSubmit() {
    if (this.registerForm.valid) {
        this.loading = true;
      const formValues = this.registerForm.value;
       console.log("Form Values:", formValues);
      const formData = new FormData();
      for (const key in formValues) {
        if (formValues.hasOwnProperty(key)) {
          formData.append(key, formValues[key]);
        }
      }

      this.authService.registerDeliveryPartner(formData).subscribe({
        next: (apiResponse) => {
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
        error: (error) => {
          this.loading = false;
          console.error("Registration Failed:", error);
          alert(error.error.message || "Registration failed. Please try again.");
        }
      });
    } else {
      alert("Form is invalid");
    }
  }

  matchPasswords(group: FormGroup) {
    const password = group.get('password')?.value;
    const confirm = group.get('confirmPassword')?.value;
    return password === confirm ? null : { passwordMismatch: true };
  }

  getErrorMessage(controlName: string): string {
    const control = this.registerForm.get(controlName);
    if (!control || !control.errors || !control.touched) return '';

    if (control.errors['required']) return 'This field is required.';
    if (control.errors['pattern']) {
      switch (controlName) {
        case 'name': return 'Only letters and spaces allowed.';
        case 'email': return 'Enter a valid email (e.g. user@example.com).';
        case 'password': return 'Must have uppercase, lowercase, number, and special character.';
        case 'mobile': return 'Enter a valid 10-digit Indian mobile number.';
        case 'address': return 'Only letters, numbers, spaces, and commas allowed.';
        case 'pincode': return 'Enter a valid 6-digit pincode.';
      }
    }
    if (control.errors['maxlength']) {
      return `Maximum ${control.errors['maxlength'].requiredLength} characters allowed.`;
    }
    if (controlName === 'confirmPassword' && this.registerForm.errors?.['passwordMismatch']) {
      return 'Passwords do not match.';
    }

    return 'Invalid input.';
  }

}
