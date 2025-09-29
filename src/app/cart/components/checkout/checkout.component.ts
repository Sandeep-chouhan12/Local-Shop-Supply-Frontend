import { CommonModule, Location } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { CartItemResponse, CartResponse } from '../../cart.module';
import { CartSerivceService } from '../../../services/cart/cart-serivce.service';
import { Router } from '@angular/router';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { UserService } from '../../../services/shop/shop.service';
import { DeliveryAddress } from '../../../profile/profile.module';
import { OrderService } from '../../../services/order/order.service';
import { ComponentRoutes } from '../../../shared/utils/component-routes';

interface Address {
  id: number;
  name: string;
  mobile: string;
  addressLine: string;
  city: string;
  state: string;
  pincode: string;
}

@Component({
  selector: 'app-checkout',
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './checkout.component.html',
  styleUrl: './checkout.component.css'
})
export class CheckoutComponent implements OnInit {
  step: number = 1;
  selectedAddressId: number | null = null;
  editIndex: number | null = null;

  cartItems: CartItemResponse[] = [];
  cartResponse: CartResponse | null = null;
  deliveryAddresses: DeliveryAddress[] = [];

  editableAddressForm!: FormGroup;

  newAddressForm!: FormGroup;
  showNewAddressForm: boolean = false;
  paymentMethod: string = '';

  constructor(
    private cartService: CartSerivceService,
    private router: Router,
    private userService: UserService,
    private fb: FormBuilder,
    private orderService: OrderService, // Assuming you have an OrderService for placing orders
    private location: Location
  ) { }

  ngOnInit(): void {
    this.newAddressForm = this.fb.group({
      contactPerson: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(30), Validators.pattern('^[a-zA-Z ]+$')]],
      contactNumber: ['', [Validators.required, Validators.pattern('^[6-9]\\d{9}$')]],
      address: ['', [Validators.required, Validators.maxLength(255)]],
      city: ['', [Validators.required, Validators.maxLength(100)]],
      state: ['', [Validators.required, Validators.maxLength(100)]],
      postalCode: ['', [Validators.required, Validators.pattern('^[1-9][0-9]{5}$')]],
      addressType: ['', Validators.required]
    });
    this.loadAddresses();
    this.loadCart();
  
  }


  toggleNewAddressForm() {
    console.log('Toggling new address form visibility');
    this.showNewAddressForm = !this.showNewAddressForm;
    console.log('New address form visibility:', this.showNewAddressForm);
    if (!this.showNewAddressForm) this.newAddressForm.reset();
  }

  submitNewAddress() {
    if (this.newAddressForm.invalid) {
      this.newAddressForm.markAllAsTouched();
      return;
    }

    const newAddr = this.newAddressForm.value;
    newAddr.isDefault = this.deliveryAddresses.length === 0; // Default first
    console.log('Submitting new address:', newAddr);
    // this.deliveryAddresses.push(newAddr); // Add locally (replace with API call if needed)
    this.userService.addShopAddress(newAddr).subscribe({
      next: (data) => {  
        alert('✅ New address added successfully!');
        this.loadAddresses(); // Reload addresses after adding
      },
      error: (err) => { 
        console.error('❌ Error adding new address:', err);
        alert('❌ Failed to add new address: ' + err.error.message);
      } 
    });
    this.showNewAddressForm = false;
    this.newAddressForm.reset();
  }

  cancelNewAddress() {
    this.showNewAddressForm = false;
    this.newAddressForm.reset();
  }
  loadAddresses(): void {
    
    this.userService.getAllShopAddresses().subscribe({
      next: (data) => {
        this.deliveryAddresses = data;
        const defaultIndex = this.deliveryAddresses.findIndex(addr => addr.isDefault);
         this.selectedAddressId = defaultIndex !== -1 ? defaultIndex : 0; 
        console.log('✅ Shop Addresses Fetched:', data);
      },
      error: (err) => {
        console.error('❌ Error fetching user details:', err.error.message);
      }
    });
  }

  loadCart(): void {
    this.cartService.getCart().subscribe({
      next: (res) => {
        const response = res.response;
        this.cartItems = response.allCartItems.content;
        this.cartResponse = response.cartResponse;
      },
      error: (err) => {
        console.error('Error loading cart');
        alert(err.error.message);
      }
    });
  }

  getDiscountedPrice(price: number, discount: number): number {
    return discount > 0 ? price - (price * discount) / 100 : price;
  }

  getItemSubtotal(item: CartItemResponse): number {
    const discountedPrice = this.getDiscountedPrice(item.product.price, item.product.discount);
    return discountedPrice * item.quantity;
  }

  getCartTotalAfterDiscount(): number {
    return this.cartItems.reduce((total, item) => total + this.getItemSubtotal(item), 0);
  }

  getFinalPriceAfterDiscount(): number {
    const discountedTotal = this.getCartTotalAfterDiscount();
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

  increaseQuantity(item: any): void {
    if (item.quantity < 10) {
      item.quantity++;
      this.updateQuantity(item);
    }
  }

  decreaseQuantity(item: any): void {
    if (item.quantity > 1) {
      item.quantity--;
      this.updateQuantity(item);
    }
  }

  onQuantityInputChange(item: any): void {
    if (item.quantity === null) return;
    if (item.quantity < 1) {
      item.quantity = 1;
    } else if (item.quantity > 10) {
      item.quantity = 10;
      alert("Only 10 quantity allowed per item.");
    }
    this.updateQuantity(item);
  }

  updateQuantity(cartItem: any): void {
    this.cartService.updateCartItem(cartItem.product.productId, cartItem.quantity).subscribe({
      next: () => {
        alert('✅ Quantity updated successfully!');
        this.loadCart();
      },
      error: (err) => {
        alert('❌ Failed to update quantity: ' + (err.error?.message || 'Unknown error'));
      }
    });
  }

  removeFromCart(cartItem: any): void {
    const confirmDelete = confirm('🛑 Are you sure you want to remove this item from your cart?');
    if (!confirmDelete) return;

    this.cartService.removeCartItem(cartItem.product.productId).subscribe({
      next: () => {
        alert('✅ Item removed from cart successfully!');
        this.loadCart();
      },
      error: (err) => {
        alert('❌ Failed to remove item: ' + (err.error?.message || 'Unknown error'));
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
  selectAddress(id: number) {
    this.selectedAddressId = id;

   if (this.cartResponse?.id !== undefined && this.cartResponse?.id !== null) {
     this.cartService.changeDeliveryCharge(this.deliveryAddresses[this.selectedAddressId!].addressId,this.cartResponse.id).subscribe(res => {
       console.log('Delivery charge updated successfully:', res);
       this.cartResponse!.deliveryCharge = res.response; // Update the delivery charge in the cart response
       alert('✅ Delivery charge updated successfully!');
      });
   } else {
     console.error('Cart ID is undefined or null, cannot change delivery charge.');
   }
    console.log('Selected address ID:', id);
    console.log('Selected address data:', this.deliveryAddresses[id]);
  }

  proceedToNextStep(stepNum: number) {
    console.log('Proceeding to step:', stepNum);
    this.step = stepNum;
  }

  placeOrder() {
    if (!this.paymentMethod) {
      alert('Please select a payment method!');
      return;
    }
    const orderDetails = {
      addressId: this.deliveryAddresses[this.selectedAddressId!].addressId,
      paymentMethod: this.paymentMethod,
      cartId : this.cartResponse?.id,
      deliveryCharge : this.cartResponse?.deliveryCharge,
    }
    this.orderService.placeOrder(orderDetails).subscribe({
      next: (res) => {
        console.log('Order placed successfully:', res);
        alert('✅ Order placed successfully!');
        this.router.navigate([ComponentRoutes.MY_ORDERS_BASE_ROUTES])
        // this.router.navigate(['/order-success']);
      },
      error: (err) => {
        console.error('Error placing order:', err);
        alert('❌ Failed to place order: ' + (err.error?.message || 'Unknown error'));
      }
    });
  }

  startEditingAddress(index: number) {
    const addr = this.deliveryAddresses[index];
    this.editIndex = index;
    this.editableAddressForm = this.fb.group({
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
    });
  }

  cancelEdit() {
    this.editIndex = null;
    this.editableAddressForm.reset();
  }

  saveEditedAddress(index: number) {
    if (this.editableAddressForm.invalid) {
      this.editableAddressForm.markAllAsTouched();
      alert('❌ Please correct the address form errors!');
      return;
    }

    const updatedAddress = {
      ...this.deliveryAddresses[index],
      ...this.editableAddressForm.value,
    };

    this.deliveryAddresses[index] = updatedAddress;

    this.userService.updateShopAddress(updatedAddress).subscribe({
      next: () => alert('✅ Address updated successfully!'),
      error: (err) => alert('❌ Address update failed: ' + err.error.message)
    });

    this.editIndex = null;
  }
   
  goBack(): void {
    this.location.back(); // Navigates to the previous page in history
  }
}