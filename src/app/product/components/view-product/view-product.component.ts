import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { Products, ProductService } from '../../../services/product/product.service';
import { CommonModule, Location } from '@angular/common';
import { CartSerivceService } from '../../../services/cart/cart-serivce.service';
import { ComponentRoutes } from '../../../shared/utils/component-routes';
import { CartItemResponse } from '../../../cart/cart.module';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-view-product',
  imports: [CommonModule, RouterModule,FormsModule],
  templateUrl: './view-product.component.html',
  styleUrl: './view-product.component.css'
})
export class ViewProductComponent implements OnInit {
  product!: Products;
  isInCart: boolean = false;
   cartItems: CartItemResponse[] = [];
  constructor(private route: ActivatedRoute,
    private productService: ProductService,
    private cartService: CartSerivceService,
    private router: Router,
  private location: Location) { }

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      const productId = params['productId'];
      console.log("productId === > " + productId)
      if (productId) {
        this.loadProductDetails(productId);
         this.checkIfProductInCart(productId);
      } else {
        console.warn('No categoryId in query params');
      }
    });
  }

  checkIfProductInCart(productId: string): void {
    console.log('Checking if product is in cart:', productId);
   this.cartService.getCart().subscribe({
      next: (res) => {
        const response = res.response;
        this.cartItems = response.allCartItems.content;
        console.log("cartItems === >", this.cartItems)
        this.isInCart = this.cartItems.some(cartItem => cartItem.product.productId === productId);
        console.log("isInCart ===>", this.isInCart);
      
      },
      error: (err) => {
        console.error('Error loading cart');
        alert(err.error.message);
      }
    });
  }


  loadProductDetails(productId: string): void {
    console.log('Loading product details for ID:', productId);
    this.productService.getProductById(productId).subscribe({
      next: (product) => {
        product.avgRating = this.calculateAverageRating(product.review);
        this.product = product;

        console.log("Products with avg rating: ", this.product);
      },
      error: (err) => {
        console.error('Error fetching products:', err);
        alert(err.error.message);
      }
    });
  }

  calculateAverageRating(reviews: any[]): number {
    if (!reviews || reviews.length === 0) return 0;
    const total = reviews.reduce((sum, review) => sum + review.rating, 0);
    return parseFloat((total / reviews.length).toFixed(1));
  }
  getStarClass(rating: number, star: number): string {
    if (rating >= star) return 'fa fa-star';
    if (rating >= star - 0.5) return 'fa fa-star-half-o';
    return 'fa fa-star-o';
  }
  addToCart(): void {
    if (!this.product || !this.product.id) {
      console.error('Product is undefined or missing ID.');
      return;
    }

    this.cartService.addToCart(this.product.id).subscribe({
      next: (response) => {
        console.log('Product added to cart successfully:', response);
        // Optionally show a toast or alert
        alert('Product added to cart!');
        this.router.navigate([ComponentRoutes.VIEW_CART_BASE_ROUTES]);
      },
      error: (err) => {
        console.error('Failed to add product to cart:', err);
        alert('Something went wrong while adding to car : ' + err.error.message);
      }
    });
  }
goToCart(): void {
  this.router.navigate([ComponentRoutes.VIEW_CART_BASE_ROUTES]);
}

  buyNow(): void {
    console.log('Buying now:', this.product);

    // Redirect to checkout or perform quick buy logic
    // this.checkoutService.quickBuy(product); // example
  }
   
  goBack(): void {
    this.location.back(); // Navigates to the previous page in history
  }
}
