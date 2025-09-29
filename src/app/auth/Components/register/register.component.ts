import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { ComponentRoutes } from '../../../shared/utils/component-routes';
import { Router } from '@angular/router';

@Component({
  selector: 'app-register',
  imports: [ReactiveFormsModule,CommonModule,FormsModule],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css'
})
export class RegisterComponent {
  registerForm: FormGroup;
  private router: Router;
  showAddressForm: boolean = false;
  selectedRole = 'SHOP';
  loading: boolean = false;

  constructor(private fb: FormBuilder, private authService: AuthService,private routers: Router) {
    this.router =  routers;    
    this.registerForm = this.fb.group({
      shopName: [
        '',
        [
          Validators.required,
          Validators.minLength(3),
          Validators.maxLength(50),
          Validators.pattern(/^[a-zA-Z0-9\s,.'-]{3,50}$/),
        ],
      ],
      name: [
        '',
        [
          Validators.required,
          Validators.minLength(2),
          Validators.maxLength(30),
          Validators.pattern(/^[a-zA-Z\s]*$/),
        ],
      ],
      mobile: [
        '',
        [
          Validators.required,
          Validators.pattern(/^[6-9]\d{9}$/),
        ],
      ],
      email: [
        '',
        [
          Validators.required,
          Validators.pattern(/^[a-z][a-z0-9._-]*@[a-z0-9.-]+\.com$/),
        ],
      ],
      // businessLicenseNumber: ['', Validators.required],
      password: [
        '',
        [
          Validators.required,
          Validators.pattern(
            /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%?&])[A-Za-z\d@$!%?&]{8,}$/
          ),
        ],
      ],
      confirmPassword: ['', Validators.required],
      // role: ['', Validators.required],
      
      role: ['SHOP'] ,
      deliveryAddressRequest: this.fb.group({
        contactPerson: [
          '',
          [
            Validators.required,
            Validators.minLength(2),
            Validators.maxLength(30),
            Validators.pattern(/^[a-zA-Z\s]*$/),
          ],
        ],
        contactNumber: [
          '',
          [
            Validators.required,
            Validators.pattern(/^[6-9]\d{9}$/),
          ],
        ],
        address: [
          '',
          [
            Validators.required,
            Validators.maxLength(255),
          ],
        ],
        city: [
          '',
          [
            Validators.required,
            Validators.maxLength(100),
          ],
        ],
        state: [
          '',
          [
            Validators.required,
            Validators.maxLength(100),
          ],
        ],
        postalCode: [
          '',
          [
            Validators.required,
            Validators.pattern(/^[1-9][0-9]{5}$/),
          ],
        ],
        country: [
          '',
          [
            Validators.required,
            Validators.maxLength(100),
          ],
        ],
        // landmark: ['', [Validators.maxLength(255)]],
        // latitude: [
        //   '',
        //   [
        //     Validators.required,
        //     Validators.min(-90),
        //     Validators.max(90),
        //   ],
        // ],
        // longitude: [
        //   '',
        //   [
        //     Validators.required,
        //     Validators.min(-180),
        //     Validators.max(180),
        //   ],
        // ],
        addressType: ['', Validators.required],
      }),
      licenseDocument: [null, Validators.required],
    },
    {
    validators: this.matchPasswords('password', 'confirmPassword') // ✅ custom validator here
     }
  );
  }
  selectRole(role: string) {
    this.selectedRole = role;
    // You can do more logic here if needed, e.g., form changes based on role
  }

  matchPasswords(passwordKey: string, confirmPasswordKey: string) {
  return (formGroup: FormGroup) => {
    const passwordControl = formGroup.get(passwordKey);
    const confirmPasswordControl = formGroup.get(confirmPasswordKey);

    if (!passwordControl || !confirmPasswordControl) return null;

    if (confirmPasswordControl.errors && !confirmPasswordControl.errors['passwordMismatch']) {
      return null; // return if another validator has already found an error
    }

    if (passwordControl.value !== confirmPasswordControl.value) {
      confirmPasswordControl.setErrors({ passwordMismatch: true });
    } else {
      confirmPasswordControl.setErrors(null);
    }

    return null;
  };
}


  navigateToDeliveryPartner() {
    this.router.navigate([ComponentRoutes.DELIVERY_PARTNER_REGISTRATION_BASE_ROUTES]);
  }


  toggleAddress() {
    this.showAddressForm = !this.showAddressForm;
  }

  onFileChange(event: any) {
    const file = event.target.files[0];
    if (file) {
      this.registerForm.patchValue({
        licenseDocument: file
      });
      this.registerForm.get('licenseDocument')?.updateValueAndValidity();
    }
  }

  onSubmit() {
    console.log("Form Submitted", this.registerForm.value);
    if (this.registerForm.valid) {
        this.loading = true;
      const formValues = this.registerForm.value;
  
      const formData = new FormData();
  
      // Flatten deliveryAddressRequest fields
      for (const key in formValues.deliveryAddressRequest) {
        if (formValues.deliveryAddressRequest.hasOwnProperty(key)) {
          formData.append(`deliveryAddressRequest.${key}`, formValues.deliveryAddressRequest[key]);
        }
      }
  
      // Append top-level ShopRequest fields
      formData.append('shopName', formValues.shopName);
      formData.append('name', formValues.name);
      formData.append('mobile', formValues.mobile);
      formData.append('email', formValues.email);
      // formData.append('businessLicenseNumber', formValues.businessLicenseNumber);
      formData.append('password', formValues.password);
      formData.append('confirmPassword', formValues.confirmPassword);
      formData.append('role', formValues.role);
  
      // Append the license file
      formData.append('businessLicenseNumber', formValues.licenseDocument);
  
      console.log("Form Data", formData);
      // Call API
      this.authService.register(formData).subscribe({
        next: (apiResponse) => {
               this.loading = false;
              console.log("API Response:", apiResponse);
           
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
          console.error("Registration failed:", error);
          alert(error.error.message );
        }
      });
  
    } else {
      alert("Form is invalid");
    }
  }
  
  getErrorMessage(controlName: string, groupName?: string): string {
   console.log("getErrorMessage called",controlName,groupName);
    const control = groupName 
      ? (this.registerForm.get(groupName) as FormGroup)?.get(controlName) 
      : this.registerForm.get(controlName);
  
    if (!control || !control.errors || !control.touched) return '';
  
    if (control.errors['required']) {
      return 'This field is required.';
    }
  
    if (control.errors['minlength']) {
      return `Minimum ${control.errors['minlength'].requiredLength} characters required.`;
    }
  
    if (control.errors['maxlength']) {
      return `Maximum ${control.errors['maxlength'].requiredLength} characters allowed.`;
    }
  
    if (control.errors['pattern']) {
      switch (controlName) {
        case 'shopName':
          return 'Only letters, numbers, and valid characters (.,\'-) are allowed.';
       case 'contactPerson':
       case 'name':
          return 'Only alphabetic characters allowed.';
        case 'email':
          return 'Please enter a valid email address.';
        case 'mobile':
        case 'contactNumber':
          return 'Please enter a valid 10-digit mobile number.';
        case 'password':
          return 'Password must have at least 1 uppercase, 1 lowercase, 1 number, 1 special character.';
        case 'postalCode':
          return 'Please enter a valid 6-digit postal code.';
      }
    }
  
    if (control.errors['passwordMismatch']) {
      return 'Passwords do not match.';
    }
  
    if (control.errors['min'] || control.errors['max']) {
      return `Value out of allowed range.`;
    }
  
    return 'Invalid input.';
  }
  

}
