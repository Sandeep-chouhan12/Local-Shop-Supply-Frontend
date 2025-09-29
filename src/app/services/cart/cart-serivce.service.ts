import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CartSerivceService {
  private apiUrl = 'http://localhost:8081/shop/cart'; // Adjust URL as needed

  constructor(private http: HttpClient) { }



  addToCart(id: any): Observable<any> {
    console.log("====== > " + JSON.stringify(id));
    return this.http.post(`${this.apiUrl}/addToCart`, { id });
  }

  getCart(): Observable<any> {
    return this.http.get(`${this.apiUrl}/getAllCartItemFromCart`);
  }

  updateCartItem(productId: string, quantity: number): Observable<any> {
     const cartRequest = {
    productId:productId,       // Or use cartItem.id if needed
    quantity: quantity
  };
    return this.http.put(`${this.apiUrl}/updateProductQuantityInCart`, cartRequest);
  }

  removeCartItem(productId: string): Observable<any> {
    return this.http.delete(`${this.apiUrl}/removeProductFromCartByProductId?id=${productId}`);
  }

changeDeliveryCharge(addressId: string ,id :string): Observable<any> {
  console.log("Address ID: " + addressId + ", Cart ID: " + id);
  return this.http.get<any>(`${this.apiUrl}/chnage-delivery-charge?addressId=${addressId}&id=${id}`);
}
}
