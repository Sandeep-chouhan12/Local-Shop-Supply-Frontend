import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ProfileRoutingModule } from './profile-routing.module';


@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    ProfileRoutingModule
  ]
})
export class ProfileModule { }

export interface DeliveryAddress {
  addressId: string;
  contactPerson: string;
  contactNumber: string;
  address: string;
  city: string;
  state: string;
  postalCode: string;
  addressType: string;
  isDefault: boolean;
}

export interface VehicleDetailsResponse {
  id: string;
  vehicleType: string;
  vehicleRc: string;
  drivingLicense: string;
}

export interface BankDetailsResponse {
  id: string;
  bankAccountNumber: string;
  ifscCode: string;
  upiId: string;
}

export interface UserProfile {
  id: string;
  profileImage: string;
  name: string;
  mobile: string;
  email: string;
  role: 'ADMIN' | 'SHOP' | 'DELIVERY';
  createdAt: Date;

  shopName?: string;
  businessLicenseNumber?: string;
  address?: DeliveryAddress[];

  aadhaarCard?: string;
  panCard?: string;
  vehicleDetails?: VehicleDetailsResponse;
  bankDetails?: BankDetailsResponse;
  deliveryPesronAddress?: string;
  city?: string;
  state?: string;
  pincode?: string;
  dateOfBirth?: string;

  isVerified: string;
  isBlocked: boolean;
  isDeleted: boolean;
}
