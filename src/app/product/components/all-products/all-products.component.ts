import { Component } from '@angular/core';
import { Products, ProductService } from '../../../services/product/product.service';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { ComponentRoutes } from '../../../shared/utils/component-routes';

@Component({
  selector: 'app-all-products',
  imports: [CommonModule,RouterModule],
  templateUrl: './all-products.component.html',
  styleUrl: './all-products.component.css'
})
export class AllProductsComponent {
products: Products[] = []; // Assume this gets populated from your service
  sortedProducts: Products[] = [];

constructor(private productService: ProductService, private router: Router) {}

ngOnInit(): void {
    this.productService.getAllProducts().subscribe({
    next: (res: any) => {
       this.products = res;

      this.products.forEach((product: any) => {
        product.avgRating = this.calculateAverageRating(product.review);
      });

    // After fetching products, sort and slice
    this.sortedProducts = this.products
      .slice() // copy array
      .sort((a, b) => b.discount - a.discount)
      .slice(0, 10);
  },
   error: (err) => {
      console.error('Failed to load products:', err);
      this.sortedProducts = [];
     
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
  viewProduct(productId: string) {
     console.log(" ======= > view product called " + productId)
        this.router.navigate([ComponentRoutes.VIEW_PRODUCT_LIST_BASE_ROUTES], {
            queryParams: { productId : productId}
        });
      }
}
