import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map, Observable, tap } from 'rxjs';
import { DeliveryPerson } from '../deliveryPerson/delivery-person.service';
import { User } from '../shop/shop.service';


export interface OrderResponse {
  id: string;
  shop: User;
  deliveryAddress: DeliveryAddressResponse;
  deliverySlot: string;
  orderStatus: OrderStatus;
  totalAmount: number;
  paymentStatus: PaymentStatus;
  paymentMethod: PaymentType;
  transactionId: string;
  deliveryPerson: DeliveryPerson;
  deliveryStatus: DeliveryStatus;
  deliveryDate: string; // ISO format
  proofOfDelivery: string;
  productList: OrderItem[];
  orderNotes: string;
  verifiedBy: string;
  assignedBy: string;
  deliveryStartTime: string; // ISO format
  deliveryEndTimes: string; // ISO format
  orderType: string;
  cancellationReason: string;
  isPriority: boolean;
  createdAt: string; // ISO format
  updatedAt: string; // ISO format
}


export type OrderStatus =  'PLACED'| 'VERIFIED '|'ASSIGNED'|'PICKED_UP'|'DELIVERED'|'CANCELLED';
export type PaymentStatus = 'PENDING' | 'PAID' | 'COD_PENDING'|'FAILED';
	export type DeliveryStatus = 'PENDING' | 'OUT_FOR_DELIVERY' | 'DELIVERED' ;
   
export type PaymentType = 'COD' | 'CREDIT_CARD' | 'DEBIT_CARD'|'NET_BANKING'| 'UPI' | 'WALLET';

export interface OrderItem {
  itemImage: string;
  itemId: string;
  productId: string;
  productName: string;
  quantity: number;
  pricePerUnit: number;
  totalPrice: number;
  addressType?: string;
  isDefault?: boolean;
  reviewSubmitted?: boolean;
}

export interface DeliveryAddressResponse {
  addressId: string;
  contactPerson: string;
  contactNumber: string;
  address: string;
  city: string;
  state: string;
  postalCode: string;
  addressType?: string;
  isDefault?: boolean;
}


interface ApiResponse {
  message: string;
  response: {
    content: OrderResponse[];
    // pagination fields like totalPages, totalElements can go here too
  };
}
interface Response {
  message: string;
  response: OrderResponse; 
}

@Injectable({
  providedIn: 'root'
})
export class OrderService {
private apiUrl = 'http://localhost:8081/shop'; // Adjust URL as needed

  constructor(private http: HttpClient) { }

  getAllOrders(): Observable<OrderResponse[]> {

    return this.http.get<ApiResponse>(`${this.apiUrl}/getAllOrders`).pipe(
      tap(response => console.log('Backend Response:', response)),
      map(response => response.response.content as OrderResponse[]) // 🔁 extract and cast
    );
  }
  getMyOrders(): Observable<OrderResponse[]> {

    return this.http.get<ApiResponse>(`${this.apiUrl}/getOrderByShopId`).pipe(
      tap(response => console.log('Backend Response:', response)),
      map(response => response.response.content as OrderResponse[]) // 🔁 extract and cast
    );
  }
   updateOrderStatus(id: number, newStatus: string ,reason: string|null): Observable<any> {
    console.log('Updating order status for ID:', id, 'to', newStatus, 'with reason:', reason);
    return this.http.put(`${this.apiUrl}/updateOrderStatus?id=${id}`, { newStatus ,reason});
  } 
  getOrderById(id: string | null) {
      console.log(id);
      return this.http.get<Response>(`${this.apiUrl}/getOrderByOrderId?orderId=${id}`).pipe(
        tap(response => console.log('Backend Response:', response)),
        map(response => response.response as OrderResponse)
      );
    }

  assignOrderToDeliveryPerson(orderId: string | null){
    console.log('Updating order status for ID:', orderId);
    return this.http.put(`${this.apiUrl}/assignOrderToDeliveryPerson`, {orderId});
  
  }
  
    getFilteredOrders(orderStatus: string | null, paymentStatus: string | null, deliveryStatus: string | null) {
      console.log('orderStatus :', orderStatus, 'paymentStatus :', paymentStatus, 'deliveryStatus :', deliveryStatus);
      return this.http.get<ApiResponse>(`${this.apiUrl}/filterOrders?orderStatus=${orderStatus}&paymentStatus=${paymentStatus}&deliveryStatus=${deliveryStatus}`).pipe(
        tap(response => console.log('Backend Response:', response)),
        map(response => response.response.content as OrderResponse[])
      )
    }
    getFilteredOrdersOfDeliveryPerson(orderStatus: string | null, paymentStatus: string | null, deliveryStatus: string | null) {
      console.log('orderStatus :', orderStatus, 'paymentStatus :', paymentStatus, 'deliveryStatus :', deliveryStatus);
      return this.http.get<ApiResponse>(`${this.apiUrl}/filterOrdersOfDeliveryPerson?orderStatus=${orderStatus}&paymentStatus=${paymentStatus}&deliveryStatus=${deliveryStatus}`).pipe(
        tap(response => console.log('Backend Response:', response)),
        map(response => response.response.content as OrderResponse[])
      )
    }
  placeOrder(cartDetails :any): Observable<any> {

    return this.http.post(`${this.apiUrl}/placeOrder`, cartDetails);
  }

  getAllOrdersOfDeliveryPerson(): Observable<OrderResponse[]> {
    return this.http.get<ApiResponse>(`${this.apiUrl}/getOrdersByDeliveryPerson`).pipe(
      tap(response => console.log('Backend Response:', response)),
      map(response => response.response.content as OrderResponse[]) // 🔁 extract and cast
    );
  }
  getDeliveryPersonOrderSummary(): Observable<any> {
    return this.http.get<ApiResponse>(`${this.apiUrl}/countOrderStatusOfDeliveryPerson`).pipe(
      tap(response => console.log('Backend Response:', response)),
      map(response => response.response) // 🔁 extract and cast
    );
  }

  sendOtpToUser(emailDto: any): Observable<any> {
    console.log("Email Verification Delivery Proof:", emailDto);

      return this.http.post(`${this.apiUrl}/verifyEmailForDelivery`, emailDto);

  }
  verifyDeliveryOtp(otp: any): Observable<any> {
    console.log("Email Verification Delivery Proof:", otp);

      return this.http.post(`${this.apiUrl}/verifyEmail`, otp);

  }
  createReview(payload: { productId: string, rating: number, comment: string }) {
    console.log("Creating review with payload:", payload);
    return this.http.post(`${this.apiUrl}/createReview`, payload);
  }
}
