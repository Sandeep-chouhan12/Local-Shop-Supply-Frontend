import { Component } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { UserInfoService } from '../../services/User/user-info.service';
import { CommonModule, Location } from '@angular/common';
import { UserProfile } from '../profile.module';
import { UserService } from '../../services/shop/shop.service';
import { DeliveryPersonService } from '../../services/deliveryPerson/delivery-person.service';

@Component({
  selector: 'app-user-profile',
  imports: [FormsModule, CommonModule, ReactiveFormsModule],
  templateUrl: './user-profile.component.html',
  styleUrl: './user-profile.component.css'
})
export class UserProfileComponent {
  profileForm!: FormGroup;
  userData!: UserProfile;
  role: string = '';
  defaultProfileImage = 'assets/default-avatar.png'; // fallback image path
  profileImageUrl: string | null = null; // preview updated profile image
  licenseFileName: string | null = null; // to display uploaded license file name
  hasSavedBankDetails = false;
  hasSavedVehicleDetails = false;
  vehicleTypes: string[] = ['CAR', 'BIKE', 'SCOOTER', 'TRUCK'];
  vehicleRcFile: File | null = null;
  drivingLicenseFile: File | null = null;
  resetPasswordForm: FormGroup;
  submitted = false;
  showForm = false;
  constructor(private fb: FormBuilder, 
    private userInfoService: UserInfoService,
     private shopService: UserService, 
    private deliveryPersonService: DeliveryPersonService,
    private location: Location) {
    this.resetPasswordForm = this.fb.group({
      oldPassword: ['', Validators.required],
      newPassword: ['', [Validators.required, Validators.pattern(  /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%?&])[A-Za-z\d@$!%?&]{8,}$/),]],
      confirmPassword: ['', Validators.required],
    }, { validators: this.passwordsMatch });
  }
  get f() {
    return this.resetPasswordForm.controls;
  }

  passwordsMatch(group: FormGroup) {
    const newPassword = group.get('newPassword')?.value;
    const confirmPassword = group.get('confirmPassword')?.value;
    return newPassword === confirmPassword ? null : { passwordMismatch: true };
  }
  ngOnInit() {

    console.log("Profile called ")

    this.userInfoService.getUser().subscribe({
      next: (data) => {
        this.userData = data;
        this.role = data.role;
        this.buildForm(data);
        console.log('User Details Data 234353 ====== >:', this.profileForm.value);
        this.hasSavedBankDetails = !!(data.bankDetails?.bankAccountNumber || data.bankDetails?.ifscCode || data.bankDetails?.upiId);
        this.hasSavedVehicleDetails = !!(data.vehicleDetails?.vehicleType || data.vehicleDetails?.vehicleRc || data.vehicleDetails?.drivingLicense);
        console.log('Vehicle  Data=========== ====== >:', data.vehicleDetails?.vehicleRc);
        this.profileImageUrl = this.profileForm.get('profileImage')?.value;
      console.log('✅ User Details Data ====== >:', this.userData.address)
      },
      error: (err) => {
        console.error('❌ Error fetching user details:', err.error.message);
        // Optional: Show error to user or redirect
      }
    });
    if (this.role !== 'ADMIN') {
      this.profileForm.get('isVerified')?.disable();
      this.profileForm.get('isBlocked')?.disable();
      this.profileForm.get('isDeleted')?.disable();
    }

    this.profileForm = this.fb.group({
      profileImage: [''],
      businessLicenseNumber: [''],
    });


  }


  buildForm(user: UserProfile) {
    this.profileForm = this.fb.group({
      id: [user.id],

      // Basic Info with Validations
      name: [
        user.name,
        [
          Validators.required,
          Validators.minLength(2),
          Validators.maxLength(30),
          Validators.pattern(/^[a-zA-Z\s]*$/),
        ],
      ],
      mobile: [
        user.mobile,
        [
          Validators.required,
          Validators.pattern(/^[6-9]\d{9}$/),
        ],
      ],
      email: [
        user.email,
        [
          Validators.required,
          Validators.pattern(/^[a-z][a-z0-9._-]*@[a-z0-9.-]+\.[a-z]{2,}$/),
        ],
      ],
      profileImage: [user.profileImage],
      isVerified: [user.isVerified],
      isBlocked: [user.isBlocked],
      isDeleted: [user.isDeleted],
      role: [user.role],
      createdAt: [user.createdAt],

      // Shop Info with Validations
      shopName: [
        user.shopName,
        [
          Validators.required,
          Validators.minLength(3),
          Validators.maxLength(50),
          Validators.pattern(/^[a-zA-Z0-9\s,.'-]{3,50}$/),
        ],
      ],
      businessLicenseNumber: [user.businessLicenseNumber],
      address: this.fb.array(
        user.address?.map((addr) =>
          this.fb.group({
            addressId: [addr.addressId],
            contactPerson: [
              addr.contactPerson,
              [
                Validators.required,
                Validators.minLength(2),
                Validators.maxLength(30),
                Validators.pattern(/^[a-zA-Z\s]*$/),
              ],
            ],
            contactNumber: [
              addr.contactNumber,
              [
                Validators.required,
                Validators.pattern(/^[6-9]\d{9}$/),
              ],
            ],
            address: [
              addr.address,
              [
                Validators.required,
                Validators.maxLength(255),
              ],
            ],
            city: [
              addr.city,
              [
                Validators.required,
                Validators.maxLength(100),
              ],
            ],
            state: [
              addr.state,
              [
                Validators.required,
                Validators.maxLength(100),
              ],
            ],
            postalCode: [
              addr.postalCode,
              [
                Validators.required,
                Validators.pattern(/^[1-9][0-9]{5}$/),
              ],
            ],
            addressType: [
              addr.addressType,
              Validators.required,
            ],
            isDefault: [{ value: addr.isDefault, disabled: true }],
          })
        ) || []
      ),

      // Delivery Person Info
      aadhaarCard: [user.aadhaarCard],
      panCard: [user.panCard],
      deliveryPesronAddress: [
        user.deliveryPesronAddress,
        [
          Validators.required,
          Validators.maxLength(255),
        ],
      ],
      city: [
        user.city,
        [
          Validators.required,
          Validators.maxLength(100),
        ],
      ],
      state: [
        user.state,
        [
          Validators.required,
          Validators.maxLength(100),
        ],
      ],
      pincode: [
        user.pincode,
        [
          Validators.required,
          Validators.pattern(/^[1-9][0-9]{5}$/),
        ],
      ],
      dateOfBirth: [
        this.formatDateForInput(user.dateOfBirth ?? ''),  // convert to 'YYYY-MM-DD'
        [
          Validators.required,
          this.pastDateValidator()
        ]
      ],
      // Vehicle Details
      vehicleDetails: this.fb.group({
        id: [user.vehicleDetails?.id],
        vehicleType: [
          user.vehicleDetails?.vehicleType || '',
          [
            Validators.required,
          ]
        ],
        vehicleRc: [user.vehicleDetails?.vehicleRc || ''],
        // [
        //   Validators.required,
        // ]

        // ],
        drivingLicense: [user.vehicleDetails?.drivingLicense || ''],
        // [
        //   Validators.required,
        // ]],
      }),

      // Bank Details
      bankDetails: this.fb.group({
        bankAccountNumber: [
          user.bankDetails?.bankAccountNumber,
          [
            Validators.required,
            Validators.pattern(/^\d{9,18}$/) // BANK_ACCOUNT_REGEX
          ]
        ],
        ifscCode: [
          user.bankDetails?.ifscCode,
          [
            Validators.required,
            Validators.pattern(/^[A-Z]{4}0[A-Z0-9]{6}$/) // IFSC_CODE_REGEX
          ]
        ],
        upiId: [
          user.bankDetails?.upiId,
          [
            Validators.required,
            Validators.pattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z]+$/) // UPI_REGEX
          ]
        ]
      })
      ,
    });
  }

  onSubmit() {
    console.log("Form value after update  ===  > " + JSON.stringify(this.profileForm.value));
    // call update API here
  }
  //  get addressControls() {
  //   return (this.profileForm.get('address') as FormArray).controls;
  // }

  currentAddressIndex: number = 0;

  get addressFormArray(): FormArray {
    return this.profileForm.get('address') as FormArray;
  }


  get currentAddressGroup(): FormGroup {
    return this.addressFormArray.at(this.currentAddressIndex) as FormGroup;
  }

  nextAddress() {
    if (this.currentAddressIndex < this.addressFormArray.length - 1) {
      this.currentAddressIndex++;
    }
  }

  previousAddress() {
    if (this.currentAddressIndex > 0) {
      this.currentAddressIndex--;
    }
  }

  updateShopInfo() {
    const requiredControls = [
      'shopName',
      'name',
      'mobile',
      'email',
      'businessLicenseNumber',
    ];

    let isInvalid = false;

    requiredControls.forEach(controlName => {
      const control = this.profileForm.get(controlName);
      control?.markAsTouched();
      if (control?.invalid) {
        isInvalid = true;
      }
    });

    if (isInvalid) {
      return; // ⛔ Skip if any of the required fields are invalid
    }
    const shopPayload = {
      id: this.profileForm.get('id')?.value, // or wherever ID is stored
      shopName: this.profileForm.get('shopName')?.value,
      name: this.profileForm.get('name')?.value,
      mobile: this.profileForm.get('mobile')?.value,
      email: this.profileForm.get('email')?.value,
      businessLicenseNumber: this.profileForm.get('businessLicenseNumber')?.value
    };
    console.log("updateed id shop -===== >" + this.profileForm.get('id')?.value)
    this.shopService.updateShopInfo(shopPayload).subscribe({
      next: (res) => alert('Shop updated successfully'),
      error: (err) => {
        alert(err.error.message + ' Shop update failed')
      }
    });
  }
  updateAdminInfo() {
    const requiredControls = [
      'name',
      'mobile',
      'email',
    ];

    let isInvalid = false;

    requiredControls.forEach(controlName => {
      const control = this.profileForm.get(controlName);
      control?.markAsTouched();
      if (control?.invalid) {
        isInvalid = true;
      }
    });

    if (isInvalid) {
      return; // ⛔ Skip if any of the required fields are invalid
    }
    const adminPayload = {
      id: this.profileForm.get('id')?.value, // or wherever ID is stored
      name: this.profileForm.get('name')?.value,
      mobile: this.profileForm.get('mobile')?.value,
      email: this.profileForm.get('email')?.value,
    };
    console.log("updateed id admin-===== >" + this.profileForm.get('id')?.value)
    this.userInfoService.updateAdminInfo(adminPayload).subscribe({
      next: (res) => alert('Admin updated successfully'),
      error: (err) => {
        //  this.errorMessage = err.error.message;
        alert(err.error.message + ' Admin update failed ')
      }
    });
  }
  updateDeliveryPersonInfo() {
    const requiredControls = [
      'name',
      'mobile',
      'email',
      'deliveryPesronAddress',
      'city',
      'state',
      'pincode',
      'dateOfBirth'
    ];

    let isInvalid = false;

    requiredControls.forEach(controlName => {
      const control = this.profileForm.get(controlName);
      control?.markAsTouched();
      if (control?.invalid) {
        isInvalid = true;
      }
    });

    if (isInvalid) {
      return; // ⛔ Skip if any of the required fields are invalid
    }
    const deliveryPersonPayload = {
      id: this.profileForm.get('id')?.value, // or wherever ID is stored
      name: this.profileForm.get('name')?.value,
      mobile: this.profileForm.get('mobile')?.value,
      email: this.profileForm.get('email')?.value,
      address: this.profileForm.get('deliveryPesronAddress')?.value,
      city: this.profileForm.get('city')?.value,
      state: this.profileForm.get('state')?.value,
      pincode: this.profileForm.get('pincode')?.value,
      dateOfBirth: this.profileForm.get('dateOfBirth')?.value,

    };
    console.log("updateed id -===== >" + this.profileForm.get('id')?.value)
    this.deliveryPersonService.updateDeliveryPersonInfo(deliveryPersonPayload).subscribe({
      next: (res) => alert('DeliveryPerson updated successfully'),
      error: (err) => {
        alert(err.error.message + ' DeliveryPerson update failed: ')
      }
    });
  }

  updateAddress() {
    const addrGroup = this.currentAddressGroup;
    if (addrGroup.invalid) {
      addrGroup.markAllAsTouched(); // 🔔 Trigger validation error display
      return; // ⛔ Stop here if validation fails
    }
    const addressPayload = {
      addressId: addrGroup.get('addressId')?.value, // needs to be added to form
      contactPerson: addrGroup.get('contactPerson')?.value,
      contactNumber: addrGroup.get('contactNumber')?.value,
      address: addrGroup.get('address')?.value,
      city: addrGroup.get('city')?.value,
      state: addrGroup.get('state')?.value,
      postalCode: addrGroup.get('postalCode')?.value,
      addressType: addrGroup.get('addressType')?.value,
      isDefault: addrGroup.get('isDefault')?.value
    };
    console.log("address Id  ====  >" + addressPayload.addressId)
    this.shopService.updateShopAddress(addressPayload).subscribe({
      next: (res) => alert('Address updated successfully'),
      error: (err) => {
        alert(err.error.message + ' Address update failed')
      }
    });
  }
  imageError: string = '';
  licenseError: string = '';

  onFileChange(event: Event, fileKey: string) {
    console.log("update file called ")
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      const file = input.files[0];

      const validImageTypes = ['image/jpeg', 'image/png', 'image/webp'];
      const maxSize = 1 * 1024 * 1024; // 1MB

      // Clear previous errors
      this.imageError = '';
      // this.licenseError = '';

      // if (fileKey === 'profileImage') {
      if (!validImageTypes.includes(file.type)) {
        this.imageError = 'Invalid file type. Only JPG, PNG, or WEBP allowed.';
        alert(this.imageError)
        return;
      } else if (file.size > maxSize) {
        this.imageError = 'Image size must be less than 1MB.';
        alert(this.imageError)
        return;
      }
      // }

      const formData = new FormData();
      formData.append('file', file);
      formData.append('key', fileKey);

      this.userInfoService.updateFile(formData).subscribe({
        next: (res: any) => {
          console.log(`${fileKey} uploaded successfully`, res);
          alert(`${fileKey} uploaded successfully`)
          if (fileKey === 'profileImage') {
            this.profileImageUrl = URL.createObjectURL(file);
          } else if (fileKey === 'businessLicenseNumber') {
            this.licenseFileName = file.name;
          }
        },
        error: (err) => {
          console.error('Upload failed', err);
          if (fileKey === 'profileImage') {
            this.imageError = 'Image upload failed. Try again.';
          } else {
            this.licenseError = 'Document upload failed. Try again.';
          }
        },
      });
    }
  }
  onFileSelected(event: Event, fileType: 'vehicleRc' | 'drivingLicense') {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      if (fileType === 'vehicleRc') {
        this.vehicleRcFile = input.files[0];
      } else if (fileType === 'drivingLicense') {
        this.drivingLicenseFile = input.files[0];
      }
    }
  }

  formatDate(dateString: string): string {
    const date = new Date(dateString);
    return date.toLocaleDateString() + ' ' + date.toLocaleTimeString();
  }
  formatDateForInput(dateString: string): string {
    const date = new Date(dateString);
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0'); // Months are 0-indexed
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`; // ✅ Correct format: "YYYY-MM-DD"
  }
  pastDateValidator() {
    return (control: any) => {
      const inputDate = new Date(control.value);
      const today = new Date();
      // Reset time to 00:00 to compare only dates
      inputDate.setHours(0, 0, 0, 0);
      today.setHours(0, 0, 0, 0);

      return inputDate < today ? null : { notPastDate: true };
    };
  }

  // Button click handlers
  onVehicleDetailClick() {
    console.log("Vehicle Details clicked" + JSON.stringify (this.profileForm.get('vehicleDetails')?.value));
    const vehicleDetails = this.profileForm.get('vehicleDetails')?.value;
    const vehicleForm = this.profileForm.get('vehicleDetails') as FormGroup;
    console.log("Vehicle Details clicked 1");
    if (vehicleForm.invalid) {
      vehicleForm.markAllAsTouched(); // show all validation errors
      return; // ⛔ stop here, don't call backend
    }
     console.log("Vehicle Details clicked 2");
    console.log(' Vehicle Details clicked ==== > ' + JSON.stringify(vehicleDetails));
    if (this.hasSavedVehicleDetails) {
      console.log('Update Vehicle Details clicked 12121' + vehicleDetails.vehicleType);
      this.deliveryPersonService.updateVehicleDetails({ vehicleType: vehicleDetails.vehicleType }).subscribe({
        next: (res) => {
          console.log('Vehicle details updated successfully!', res);
          alert('Vehicle details updated successfully!');
        },
        error: (err) => {
          console.error('Error updating vehicle details:', err);
          alert(err.error.message + ' Failed to update vehicle details.');
        }
      });

    } else {
      const formData = new FormData();
      formData.append('vehicleType', vehicleDetails.vehicleType);

      if (this.vehicleRcFile) {
        formData.append('vehicleRc', this.vehicleRcFile);
      }

      if (this.drivingLicenseFile) {
        formData.append('drivingLicense', this.drivingLicenseFile);
      }

      console.log('Add Vehicle Details clicked');
      this.deliveryPersonService.addVehicleDetails(formData).subscribe({
        next: (res) => {
          console.log('Vehicle details added successfully!', res);
          alert('Vehicle details added successfully!');
        },
        error: (err) => {
          console.error('Error adding vehicle details:', err);
          alert(err.error.message + ' Failed to add vehicle details.');
        }
      });
    }
  }

  onBankDetailClick() {
    const bankDetails = this.profileForm.get('bankDetails')?.value;
    const vehicleForm = this.profileForm.get('bankDetails') as FormGroup;

    if (vehicleForm.invalid) {
      vehicleForm.markAllAsTouched(); // show all validation errors
      return; // ⛔ stop here, don't call backend
    }
    console.log("bankDetails === > " + JSON.stringify(bankDetails))
    if (this.hasSavedBankDetails) {
      console.log('Update Bank Details clicked');
      this.deliveryPersonService.updateBankDetails(bankDetails).subscribe({
        next: (res) => {
          console.log('Bank details updated successfully!', res);
          alert('Bank details updated successfully!');
        },
        error: (err) => {
          console.error('Error updating bank details:', err);
          alert(err.error.message + ' Failed to update bank details.');
        }
      });

    } else {
      console.log('Add Bank Details clicked');
      this.deliveryPersonService.addBankDetails(bankDetails).subscribe({
        next: (res) => {
          console.log('Bank details added successfully!', res);
          alert('Bank details added successfully!');
        },
        error: (err) => {
          console.error('Error adding bank details:', err);
          alert(err.error.message + ' Failed to add bank details.');
        }
      });
    }
  }

  // Checks if any vehicle detail field has a non-empty value
  hasVehicleDetails(): boolean {
    const vehicle = this.profileForm.get('vehicleDetails')?.value;
    if (!vehicle) return false;

    // Check if at least one field in vehicleDetails is non-empty/non-null
    return Object.values(vehicle).some(
      val => val !== null && val !== undefined && val.toString().trim() !== ''
    );
  }

  // Checks if any bank detail field has a non-empty value
  hasBankDetails(): boolean {
    const bank = this.profileForm.get('bankDetails')?.value;
    if (!bank) return false;

    return Object.values(bank).some(
      val => val !== null && val !== undefined && val.toString().trim() !== ''
    );
  }

  onResetPassword() {
    this.submitted = true;
    if (this.resetPasswordForm.invalid) return;

    const { oldPassword, newPassword } = this.resetPasswordForm.value;
    const payload = {
      oldPassword: oldPassword,
      newPassword: newPassword
    };
    // TODO: Call backend service to reset password
    console.log('Resetting password with:', oldPassword, newPassword);

    this.userInfoService.resetPassword(payload).subscribe({
      next: (res) => {
        console.log('Password changed successfully:', res);
        alert('Password changed successfully');
      },
      error: (err) => {
        console.error('Password change failed:', err);
        alert(err.error.message + ' Password change failed:');
      }
    });
  }

  goBack(): void {
    this.location.back(); // Navigates to the previous page in history
  }

}