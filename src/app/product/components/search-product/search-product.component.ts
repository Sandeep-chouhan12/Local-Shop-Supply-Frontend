import { Component, OnInit } from '@angular/core';
import { SearchServiceService } from '../../../services/search/search-service.service';
import { Products, ProductService } from '../../../services/product/product.service';
import { CommonModule, Location } from '@angular/common';
import { ComponentRoutes } from '../../../shared/utils/component-routes';
import { Route, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-search-product',
  imports: [CommonModule,FormsModule],
  templateUrl: './search-product.component.html',
  styleUrl: './search-product.component.css'
})
export class SearchProductComponent implements OnInit {
  currentSearchText: string = '';
  products: Products[] = [];
  isDeleted: boolean = false; // Assuming you want to filter by isDeleted status

  constructor(private searchService: SearchServiceService, 
    private productService: ProductService,
    private router :Router ,
    private location: Location) { }


  ngOnInit(): void {
    this.searchService.searchText$.subscribe(text => {
      this.currentSearchText = text;
      console.log("Search Product called:== > " + this.currentSearchText)
      // Use the search text to filter or fetch data
      if (this.currentSearchText)
        this.searchProduct(this.currentSearchText);
    });
  }
  searchProduct(searchText: string) {
    console.log('Search Product called:', searchText);
    console.log('Search Text:', searchText, " isDeleted :", this.isDeleted);
    if (!searchText) {
      console.warn('Search text is empty, not fetching products.');
      return;
    }
    this.productService.getSearchedProducts(searchText, this.isDeleted).subscribe({
      next: (data) => {
         this.products = data;
        console.log("Searched Products === > ", this.products);
      },
      error: (err) => {
        console.error('Error fetching searched shops:', err);
        alert(err.error.message)
      }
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
   this.filters.search = this.currentSearchText; // Include search text in filters
  this.productService.getFilteredProducts(this.filters ,this.isDeleted).subscribe({
    next: (filteredProducts) => {
      this.products = filteredProducts;
      console.log("Filtered Products ===>", this.products);
    },
    error: (err) => {
      console.error('Error applying filters:', err);
      alert('Error loading filtered products');
    }
  });
}

viewProduct(productId: string) {
    console.log(" ======= > view product called " + productId)
    this.router.navigate([ComponentRoutes.VIEW_PRODUCT_LIST_BASE_ROUTES], {
        queryParams: { productId : productId}
    });
  }

   
  goBack(): void {
    this.location.back(); // Navigates to the previous page in history
  }
}
