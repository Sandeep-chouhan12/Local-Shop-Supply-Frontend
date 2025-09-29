import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ProductRoutingModule } from './product-routing.module';
import { ProductStatus } from '../services/category/category.service';
import { ReviewResponse } from '../services/product/product.service';


@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    ProductRoutingModule
  ]
})
export class ProductModule { }
export interface CartProducts {
  productId: string;
  productName: string;
  productImage: string;
  description: string;
  price: number;
  stockQuantity: number;
  discount: number;
  brand: string;
  createdAt: number;
  updatedAt: number;
  status: ProductStatus;
  review: ReviewResponse[];
   avgRating?: number;
}