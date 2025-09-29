import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { response } from 'express';
import { map, Observable, tap } from 'rxjs';


export interface DeliveryAddress {
  addressId: string;
  contactPerson: string;
  contactNumber: string;
  address: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  landmark?: string;
  latitude?: number;
  longitude?: number;
  addressType: 'SHIPPING' | 'BILLING' | 'WAREHOUSE'; // Match enum values 
  isDefault: boolean;
}

export interface User {
  profileImage: string;
  shopName: string;
  name: string;
  mobile: string;
  email: string;
  businessLicenseNumber: string;
  address: DeliveryAddress[]; // A list of delivery addresses
  isVerified: 'VERIFIED' | 'REJECTED' |'PENDING';
  isBlocked: boolean;
  isDeleted: boolean;
  statusFinalized?: boolean;
}
interface ApiResponse {
  message: string;
  response: {
    content: User[];
    // pagination fields like totalPages, totalElements can go here too
  };
}
interface DeliveryAddressResponse {
  message: string;
  response: {
    content: DeliveryAddress[];
    // pagination fields like totalPages, totalElements can go here too
  };
}

interface Response {
  message: string;
  response: User; 
}

export interface UserInfo {
  profileImage: string;
  name: string;
  mobile: string;
  email: string;
  role : 'ADMIN' | 'SHOP' | 'DELIVERY_PERSON' 
}
interface UserResponse {
  message: string;
  response: UserInfo; 
}
@Injectable({
  providedIn: 'root'
})
export class UserService {
  
  private apiUrl = 'http://localhost:8081/shop'; // Adjust URL as needed

  constructor(private http: HttpClient) {}

getAllUsers(pageIndex:number,pageSize:number): Observable<any> {

  return this.http.get<any>(`${this.apiUrl}/getAllShops?limit=${pageSize}&offset=${pageIndex}`).pipe(
    tap(response => console.log('Backend Response:', response)),
    map(response => response) // 🔁 extract and cast
  );
  
}

 getShopById(id: string | null) {
    console.log(id);
    return this.http.get<Response>(`${this.apiUrl}/getShopById?id=${id}`).pipe(
      tap(response => console.log('Backend Response:', response)),
      map(response => response.response as User)
    );
  }

updateShopStatus(id: number, status: string) {
  return this.http.patch(`${this.apiUrl}/changeShopStatus?id=${id}`, { status });
}
updateShopBlockStatus(userId: number, isBlocked: boolean ) {
  return this.http.patch(`${this.apiUrl}/changeShopBlockStatus`, {userId ,isBlocked});
}

getSearchedShops(searchText: string,isDeleted: boolean) {
    return this.http.get<ApiResponse>(`${this.apiUrl}/searchShop?value=${searchText}&&isDeleted=${isDeleted}`).pipe(
    tap(response => console.log('Backend Response:', response)),
    map(response => response.response.content as User[]) 
    );// 🔁 extract and cast;
  }
getFilteredShops(isBlocked: string | null, status: string | null ,isDeleted: boolean) {
console.log('isBlocked:', isBlocked, 'status:', status);
  return this.http.get<ApiResponse>(`${this.apiUrl}/filterShops?isBlocked=${isBlocked}&status=${status}&isDeleted=${isDeleted}`).pipe(
    tap(response => console.log('Backend Response:', response)),
    map(response => response.response.content as User[]) 
  );
} 

deleteUser(userId: number): Observable<any>  {
  return this.http.delete(`${this.apiUrl}/deleteShop?id=${userId}`);  
}

getDeletedShops(): Observable<User[]> {

  return this.http.get<ApiResponse>(`${this.apiUrl}/getDeletedShops`).pipe(
    tap(response => console.log('Backend Response:', response)),
    map(response => response.response.content as User[]) // 🔁 extract and cast
  );
}

getAllShopAddresses(): Observable<DeliveryAddress[]> {
  console.log("getAllShopAddresses called")
    return this.http.get<DeliveryAddressResponse>(`${this.apiUrl}/getAllDeliveryAddressOfShop`).pipe(
    tap(response => console.log('Backend Response:', response)),
    map(response => response.response.content as DeliveryAddress[]) // 🔁 extract and cast
  );
}

updateShopInfo(data: any) {
  console.log("data of updated shop " +JSON.stringify(data))
  return this.http.put(`${this.apiUrl}/updateShop`, data); // Update with correct endpoint
}
updateShopAddress(data: any) {
  console.log("data of updated Address " +JSON.stringify(data))
  return this.http.put(`${this.apiUrl}/updateDeliveryAddress`, data); // Update with correct endpoint
}
addShopAddress(data: any): Observable<any> {
  console.log("data of new Address " +JSON.stringify(data))
  return this.http.put(`${this.apiUrl}/addDeliveryAddress`, data); // Update with correct endpoint 
}
}