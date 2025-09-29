import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map, Observable, tap } from 'rxjs';

export interface DeliveryPerson {
  id: string;
  profileImage: string;
  name: string;
  email: string;
  mobile: string;
  isAvailable: boolean;
  status: 'VERIFIED' | 'REJECTED' | 'PENDING'; // adjust based on your Status enum
  isBlock: boolean;
  isDeleted: boolean;
  statusFinalized?: boolean;
  createdAt: number;
  aadhaarCard: string; // or File if you handle file uploads
  panCard: string; // or File if you handle file uploads
  // password: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  dateOfBirth: string; // or Date if you convert it properly in Angular
  gender: GenderType; // adjust based on your GenderType enum
  vehicleDetails: VehicleDetailsResponse;
  bankDetails: BankDetailsResponse;
}
export type GenderType = 'MALE' | 'FEMALE' | 'OTHER';
export type VehicleType = 'BIKE' | 'SCOOTER' | 'CAR' | 'OTHER';
export type Status = 'PENDING' | 'VERIFIED' | 'REJECTED';

interface VehicleDetailsResponse {
  id: string;
  vehicleType: VehicleType;
  vehicleRc:string;
  drivingLicense:string;
}

export interface BankDetailsResponse {
  id: string;
  bankAccountNumber: string;
  ifscCode: string;
  upiId: string;
}

interface ApiResponse {
  message: string;
  response: {
    content: DeliveryPerson[];
    // pagination fields like totalPages, totalElements can go here too
  };
}
interface Response {
  message: string;
  response: DeliveryPerson; 
}
@Injectable({
  providedIn: 'root'
})
export class DeliveryPersonService {

  private apiUrl = 'http://localhost:8081/DeliveryPerson'; // Adjust URL as needed

  constructor(private http: HttpClient) { }


   sendLocation(location: { latitude: number; longitude: number }) {
    console.log("Sending location to backend:", location);
    return this.http.post(`${this.apiUrl}/update-location`, location);
  }

  getAllDeliveryPersons(): Observable<DeliveryPerson[]> {

    return this.http.get<ApiResponse>(`${this.apiUrl}/getAllDeliveryPerson`).pipe(
      tap(response => console.log('Backend Response:', response)),
      map(response => response.response.content as DeliveryPerson[]) // 🔁 extract and cast
    );

  }
  getDeletedDeliveryPersons(): Observable<DeliveryPerson[]> {

    return this.http.get<ApiResponse>(`${this.apiUrl}/getDeletedDeliveryPerson`).pipe(
      tap(response => console.log('Backend Response:', response)),
      map(response => response.response.content as DeliveryPerson[]) // 🔁 extract and cast
    );

  }

  updateDeliveryPersonStatus(id: number, status: string) {
    return this.http.patch(`${this.apiUrl}/changeDeliveryPersonStatus?id=${id}`, { status });
  }
  updateDeliveryPersonBlockStatus(userId: number, isBlocked: boolean) {
    return this.http.patch(`${this.apiUrl}/changeDeliveryPersonBlockStatus`, { userId, isBlocked });
  }
  deleteDeliveryPerson(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/deleteDeliveryPerson?id=${id}`);
  }

  getSearchedDeliveryPersons(searchText: string, isDeleted: boolean) {
    return this.http.get<ApiResponse>(`${this.apiUrl}/searchDeliveryPerson?value=${searchText}&&isDeleted=${isDeleted}`).pipe(
      tap(response => console.log('Backend Response:', response)),
      map(response => response.response.content as DeliveryPerson[])
    );// 🔁 extract and cast;
  }

  getFilteredDeliveryPerson(isBlocked: string | null, status: string | null, isAvailable: string | null, isDeleted: boolean) {
    console.log('isBlocked:', isBlocked, 'status:', status);
    return this.http.get<ApiResponse>(`${this.apiUrl}/filterDeliveryPerson?isBlocked=${isBlocked}&status=${status}&isDeleted=${isDeleted}&isAvailable=${isAvailable}`).pipe(
      tap(response => console.log('Backend Response:', response)),
      map(response => response.response.content as DeliveryPerson[])
    );
  }

  getDeliveryById(id: string | null) {
    console.log(id);
    return this.http.get<Response>(`${this.apiUrl}/getDeliveryPersonById?id=${id}`).pipe(
      tap(response => console.log('Backend Response:', response)),
      map(response => response.response as DeliveryPerson)
    );
  }
  
updateDeliveryPersonInfo(data: any) {
  console.log("data of updated DeliveryPerson -==-=-=-= > " +JSON.stringify(data))
  return this.http.put(`${this.apiUrl}/unpdateDeliveryPerson`, data); // Update with correct endpoint
}
addVehicleDetails(data: FormData) {
  return this.http.post(`${this.apiUrl}/addVehicleDetails`, data);
}

updateVehicleDetails(data: any) {
  console.log("Date............ === > " +JSON.stringify(data))
  return this.http.put(`${this.apiUrl}/updateVehicleDetails`, data);
}

addBankDetails(data: any) {
  return this.http.post(`${this.apiUrl}/addBankDetails`, data);
}

updateBankDetails(data: any) {
  return this.http.put(`${this.apiUrl}/updateBankDetails`, data);
}
  

}
