import { Component, OnInit } from '@angular/core';
import { CartSerivceService } from '../../../services/cart/cart-serivce.service';
import { CommonModule, Location } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CartItemResponse, CartResponse } from '../../cart.module';
import { Router } from '@angular/router';
import { ComponentRoutes } from '../../../shared/utils/component-routes';

@Component({
  selector: 'app-cart',
  imports: [CommonModule, FormsModule],
  templateUrl: './cart.component.html',
  styleUrl: './cart.component.css'
})
export class CartComponent implements OnInit {
  cartItems: CartItemResponse[] = [];
  cartResponse: CartResponse | null = null;

  constructor(private cartService: CartSerivceService, private router: Router, private location: Location) { }

  ngOnInit(): void {
    this.loadCart();
  }
loading: boolean = true;
  loadCart(): void {
      this.loading = true;
    this.cartService.getCart().subscribe({
      next: (res) => {
        const response = res.response;
        this.cartItems = response.allCartItems.content;
        this.cartResponse = response.cartResponse;
        this.loading = false;
        console.log("cartItems === >", this.cartItems);
      },
      error: (err) => {
        console.error('Error loading cart');
        alert(err.error.message);
        this.loading = false;
      }
    });
  }

  allowOnlyNumbers(event: KeyboardEvent): void {
    const allowedKeys = ['Backspace', 'Tab', 'ArrowLeft', 'ArrowRight'];
    const isNumberKey = /^[1-9]$/.test(event.key);

    if (!isNumberKey && !allowedKeys.includes(event.key)) {
      event.preventDefault();
    }
  }
  increaseQuantity(item: any): void {
    console.log('Quantity input changed increase :', item.quantity);
    if (item.quantity < 10) {
      item.quantity++;
      this.updateQuantity(item);
    }
  }

  decreaseQuantity(item: any): void {
    console.log('Quantity input changed decrease:', item.quantity);
    if (item.quantity > 1) {
      item.quantity--;
      this.updateQuantity(item);
    }
  }
  onQuantityInputChange(item: any): void {
    console.log('Quantity input changed:', item.quantity);
    if (item.quantity === null)
      return;
    // Validate and fix invalid values
    if (item.quantity < 1) {
      item.quantity = 1;
    } else if (item.quantity > 10) {
      item.quantity = 10;
      alert("sorry only 10 quantity allow for each item")
    }
    console.log('Quantity input changed: 2222  22 ', item.quantity);
    this.updateQuantity(item);
  }

  updateQuantity(cartItem: any): void {
    console.log('Updating quantity for item:', cartItem.product.productId, 'to', cartItem.quantity);
    this.cartService.updateCartItem(cartItem.product.productId, cartItem.quantity).subscribe({
      next: (res) => {
        alert('✅ Quantity updated successfully!');
        console.log('Update response:', res);
        this.loadCart();
      },
      error: (err) => {
        console.error('❌ Error updating quantity:', err);
        alert('❌ Failed to update quantity: ' + (err.error?.message || 'Unknown error'));
      }
    });
  }


  removeFromCart(cartItem: any): void {
    const confirmDelete = confirm('🛑 Are you sure you want to remove this item from your cart?');

    if (!confirmDelete) {
      console.log('❎ Removal cancelled by user.');
      return;
    }


    console.log('🗑️ Removing item with ID === > :', cartItem); // it show undefined here


    this.cartService.removeCartItem(cartItem.product.productId).subscribe({
      next: (res) => {
        alert('✅ Item removed from cart successfully!');
        console.log('Remove response:', res);

        this.cartItems = this.cartItems.filter(item => item.id !== cartItem.product.productId);
        if (this.cartItems.length === 0)
          this.cartResponse = null; // Clear cart response if no items left
        this.loadCart();
      },
      error: (err) => {
        console.error('❌ Error removing item from cart:', err);
        alert('❌ Failed to remove item: ' + (err.error?.message || 'Unknown error'));
      }
    });
  }


  checkout(): void {
    console.log('Proceeding to checkout with:', this.cartItems);
    this.router.navigate([ComponentRoutes.CHECK_OUT_BASE_ROUTES]);  // Assuming you have a router set up
    //  this.router.navigate([ComponentRoutes.VIEW_CART_BASE_ROUTES]);
    // Add navigation to checkout or trigger payment
  }

  getDiscountedPrice(price: number, discount: number): number {
    return discount > 0 ? price - (price * discount) / 100 : price;
  }

  getItemSubtotal(item: CartItemResponse): number {
    const discountedPrice = this.getDiscountedPrice(item.product.price, item.product.discount);
    return discountedPrice * item.quantity;
  }

  getCartTotalAfterDiscount(): number {
    return this.cartItems.reduce((total, item) => {
      return total + this.getItemSubtotal(item);
    }, 0);
  }

  getFinalPriceAfterDiscount(): number {
    const discountedTotal = this.getCartTotalAfterDiscount(); // includes discounts
    console.log('Discounted total  ===== > > > > > >:', discountedTotal);
    const deliveryCharge = this.cartResponse?.deliveryCharge || 0;
    return discountedTotal + deliveryCharge;
  }

  getTotalSavings(): number {
    return this.cartItems.reduce((saving, item) => {
      const original = item.product.price * item.quantity;
      const discounted = this.getItemSubtotal(item);
      return saving + (original - discounted);
    }, 0);
  }

  hasOutOfStockItems(): boolean {
    return this.cartItems.some(item => item.product.stockQuantity === 0);
  }
  hasInactiveItems(): boolean {
    return this.cartItems.some(item => item.product.status === 'INACTIVE');
  }

  goBack(): void {
    this.location.back(); // Navigates to the previous page in history
  }
}
