import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { CartRoutingModule } from './cart-routing.module';
import { Products } from '../services/product/product.service';
import { CartProducts } from '../product/product.module';


@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    CartRoutingModule
  ]
})
export class CartModule { }
export interface CartItemResponse {
  id: string;
  product: CartProducts;
  quantity: number;
  subTotal: number;
}

export interface CartResponse {
  id: string;
  totalQuantity: number;
  totalPrice: number;
  deliveryCharge: number;
  finalPrice: number;
}