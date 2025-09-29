import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-trending-products',
  imports: [CommonModule],
  templateUrl: './trending-products.component.html',
  styleUrl: './trending-products.component.css'
})
export class TrendingProductsComponent {
  products = [
    {
      image: 'images/TrendingProducts/thumb-bananas.png',
      name: 'Bananas',
      rating: 4.5,
      price: 18,
      discount: '-30%',
      quantity: 1
    },
    {
      image: 'images/TrendingProducts/thumb-biscuits.png',
      name: 'Bananas',
      rating: 4.5,
      price: 18,
      discount: '-30%',
      quantity: 1
    },
    {
      image: 'images/TrendingProducts/thumb-cucumber.png',
      name: 'Sunstar Fresh Melon Juice',
      rating: 4.5,
      price: 18,
      quantity: 1
    },
    {
      image: 'images/TrendingProducts/thumb-milk.png',
      name: 'Sunstar Fresh Melon Juice',
      rating: 4.5,
      price: 18,
      quantity: 1
    },
    // Add more as needed
  ];

  increment(product: any) {
    product.quantity++;
  }

  decrement(product: any) {
    if (product.quantity > 1) product.quantity--;
  }
}
