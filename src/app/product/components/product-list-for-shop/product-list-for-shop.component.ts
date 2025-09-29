import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { Category, CategoryService, Product } from '../../../services/category/category.service';
import { CommonModule, Location } from '@angular/common';
import { ComponentRoutes } from '../../../shared/utils/component-routes';
import { ProductService } from '../../../services/product/product.service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-product-list-for-shop',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './product-list-for-shop.component.html',
  styleUrl: './product-list-for-shop.component.css'
})
export class ProductListForShopComponent implements OnInit {
  products: Product[] = [];
  currentSearchText: string = '';
  isDeleted: boolean = false;
  category: Category | null = null;
  constructor(private route: ActivatedRoute,
    private router: Router,
    private categoryService: CategoryService,
    private location: Location,
    private productService: ProductService) { }

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      const categoryId = params['categoryId'];
      if (categoryId) {
        this.loadProductsByCategory(categoryId);
      } else {
        console.warn('No categoryId in query params');
      }
    });
  }

  loadProductsByCategory(categoryId: string) {
    this.categoryService.getCategoryById(categoryId).subscribe({
      next: (category) => {
        // Calculate average rating for each product
        this.category = category;
        this.products = category.products.map(product => {
          const reviews = product.review || [];

          // Calculate average rating
          const totalRating = reviews.reduce((sum, review) => sum + review.rating, 0);
          const avgRating = reviews.length ? (totalRating / reviews.length) : 0;
          console.log("totalRating == > " + totalRating + "avgRating === > " + avgRating)
          // Add a new property avgRating to product
          return {
            ...product,
            avgRating: Number(avgRating.toFixed(2)) // keep 2 decimal places as number
          };
        });

        console.log("Products with avg rating: ", this.products);
      },
      error: (err) => {
        console.error('Error fetching products:', err);
        alert(err.error.message);
      }
    });
  }

  viewProduct(productId: string) {
    console.log(" ======= > view product called " + productId)
    this.router.navigate([ComponentRoutes.VIEW_PRODUCT_LIST_BASE_ROUTES], {
      queryParams: { productId: productId }
    });
  }


  filters: {
    search: string | null,
    status: any,
    isActive: any,
    isAvailable: any,
    Discount: any,
    brand: string,
    minPrice: any,
    maxPrice: any,
    minStock: any,
    maxStock: any,
    availability: any,
    orderStatus: any,
    paymentStatus: any,
    deliveryStatus: any
  } = {
      search: null,
      status: null,
      isActive: null,
      isAvailable: null,
      Discount: null,
      brand: '',
      minPrice: null,
      maxPrice: null,
      minStock: null,
      maxStock: null,
      availability: null,
      orderStatus: null,
      paymentStatus: null,
      deliveryStatus: null
    };

  clearFilters() {
    this.filters = {
      search: null,
      status: null,
      isActive: null,
      isAvailable: null,
      Discount: null,
      brand: '',
      minPrice: null,
      maxPrice: null,
      minStock: null,
      maxStock: null,
      availability: null,
      orderStatus: null,
      paymentStatus: null,
      deliveryStatus: null
    };
    this.applyFilters();
  }

  applyFilters() {
    console.log('Applying Filters:', this.filters);
    this.filters.search = this.category?.categoryName ?? null // Include search text in filters
    this.productService.getFilteredProducts(this.filters, this.isDeleted).subscribe({
      next: (filteredProducts) => {
        if (Array.isArray(filteredProducts)) {
          this.products = filteredProducts.map((p: any) => ({
            ...p,
            productId: p.productId ?? p.id
          }));
        } else {
          this.products = []; // fallback in case response is null or not an array
          console.warn('Filtered products response is not an array:', filteredProducts);
        }

        console.log("Filtered Products ===>", this.products);
      },
      error: (err) => {
        console.error('Error applying filters:', err);
        alert('Error loading filtered products');
      }
    });
  }

  goBack(): void {
    this.location.back(); // Navigates to the previous page in history
  }
}
