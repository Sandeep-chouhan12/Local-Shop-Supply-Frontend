import { Component, ElementRef, ViewChild } from '@angular/core';
import { ProductService } from '../../../services/product/product.service';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { ComponentRoutes } from '../../../shared/utils/component-routes';

@Component({
  selector: 'app-top-products',
  imports: [CommonModule],
  templateUrl: './top-products.component.html',
  styleUrl: './top-products.component.css'
})
export class TopProductsComponent {
  topRatedProducts: any[] = [];
  isLoading = false;
  @ViewChild('carousel', { static: false }) carousel!: ElementRef;
  constructor(private productService: ProductService, private router: Router) {}

 ngOnInit(): void {
  this.isLoading = true;
  this.productService.getAllProducts().subscribe({
    next: (res: any) => {
      const products = res;

      products.forEach((product: any) => {
        product.averageRating = this.calculateAverageRating(product.review);
      });

      // Sort all products by rating DESC (including 0 ratings)
      this.topRatedProducts = products
        .sort((a: any, b: any) => b.averageRating - a.averageRating)
        .slice(0, 6); // Always show top 6 regardless of rating

      console.log("Top Rated Products ===>", this.topRatedProducts);
      this.isLoading = false;
    },
    error: (err) => {
      console.error('Failed to load products:', err);
      this.topRatedProducts = [];
      this.isLoading = false;
    }
  });
}


  calculateAverageRating(reviews: any[]): number {
    if (!reviews || reviews.length === 0) return 0;
    const total = reviews.reduce((sum, review) => sum + review.rating, 0);
    return parseFloat((total / reviews.length).toFixed(1));
  }

    scrollLeft() {
    this.carousel.nativeElement.scrollBy({ left: -window.innerWidth, behavior: 'smooth' });
  }

  scrollRight() {
    this.carousel.nativeElement.scrollBy({ left: window.innerWidth, behavior: 'smooth' });
  }

  viewProduct(productId: string) {
    console.log(" ======= > view product called " + productId)
    this.router.navigate([ComponentRoutes.VIEW_PRODUCT_LIST_BASE_ROUTES], {
        queryParams: { productId : productId}
    });
  }
}
