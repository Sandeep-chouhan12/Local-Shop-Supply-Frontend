import { Component, OnInit } from '@angular/core';
import { DashboardPieChartComponent } from '../dashboard-pie-chart/dashboard-pie-chart.component';
import { DashboardOrderBarChartComponent } from '../dashboard-order-bar-chart/dashboard-order-bar-chart.component';
import { DashBoardServiceService } from '../../../services/dashBoard/dash-board-service.service';
import { EntityStats } from '../../dashboard.module';
import { CommonModule } from '@angular/common';
import { stringify } from 'querystring';
import { jwtDecode } from 'jwt-decode';
import { FormsModule } from '@angular/forms';
import { NavbarComponent } from "../../../shared/components/navbar/navbar.component";
import { SearchServiceService } from '../../../services/search/search-service.service';
import { CategoryStripComponent } from "../../../category/components/category-strip/category-strip.component";
import { Category, Product } from '../../../services/category/category.service';
import { Router } from '@angular/router';
import { ComponentRoutes } from '../../../shared/utils/component-routes';
import { AddProductComponent } from "../../../product/components/add-product/add-product.component";
import { TopProductsComponent } from '../../../product/components/top-products/top-products.component';
import { AllProductsComponent } from "../../../product/components/all-products/all-products.component";
import { FooterComponent } from "../../../landing/components/footer/footer.component";
import { DeliveryPartnerDashboardComponent } from "../delivery-partner-dashboard/delivery-partner-dashboard.component";
import { coerceStringArray } from '@angular/cdk/coercion';

interface DecodedToken {
  userRole: string;
  // other fields like email, exp, etc.
}
@Component({
  selector: 'app-dashboard',
  imports: [DashboardPieChartComponent,
    DashboardOrderBarChartComponent,
    CommonModule,
    FormsModule,
    NavbarComponent,
    CategoryStripComponent,
    TopProductsComponent,
    AddProductComponent,
    AllProductsComponent, FooterComponent, DeliveryPartnerDashboardComponent],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})

export class DashboardComponent implements OnInit {
   stats: { [key: string]: EntityStats } = {};
   userRole: string = '';
  currentSearchText: string = '';
   products: Product[] = [];
   monthlyRevenueData: any[] = [];
  constructor(private dashboardService: DashBoardServiceService,private searchService: SearchServiceService,
    private router: Router
  ) {}



 

  ngOnInit(): void {

      const token = localStorage.getItem('accessToken');
    if (token) {
      console.log("jwt decode run ====== > " )
      try {
        const decoded = jwtDecode<DecodedToken>(token);
        this.userRole = decoded.userRole;
        console.log('User Role ===== > :', this.userRole);
      } catch  (error) {
        console.error('Invalid token:', error);
      }
    }
    if(this.userRole=="ADMIN"){
    console.log("dash board run ..... ")
    this.dashboardService.getAllStats().subscribe(data => {
      this.stats = data;
      console.log("Data ======  > "+JSON.stringify( this.stats))
    });
     this.getMonthlyRevenue();
  }

  
  // if(this.userRole=="SHOP"){
  //    this.searchService.searchText$.subscribe(text => {
  //     this.currentSearchText = text;
  //     console.log("search text in dash board == > " +this.currentSearchText)
  //     // Use the search text to filter or fetch data
  //     if (this.currentSearchText) 
  //     this.filterDashboardData(this.currentSearchText);
  //   });
  // }
  }

  getMonthlyRevenue(): void {
  this.dashboardService.getMonthlyRevenue().subscribe({
    next: (data) => {
      console.log('Monthly Revenue Data received --===== > :', data);
       this.monthlyRevenueData = data.response || [];
      console.log('Monthly Revenue Data:', this.monthlyRevenueData);
    },
    error: (err) => {
      console.error('Failed to load monthly revenue:', err);
    }
  });
}

   filterDashboardData(searchText: string) {
    console.log('Filtering dashboard data with:', searchText);
    // Add your filtering logic here
  }

  getPercentage(active: number, total: number): string {
    return total ? ((active / total) * 100).toFixed(1) : '0';
  }

  getDeletedPercentage(deleted: number, total: number): string {
    return total ? ((deleted / total) * 100).toFixed(1) : '0';
  } 
  
  onSearch(event: { search: string; }) {
  console.log("=============== "+event.search);
}
filteredProducts = [];

onCategoryClicked(category: Category) {
  console.log("category name click + ==== > " +JSON.stringify(category))
  this.products = category.products;
  console.log("Products from category  + ==== > " +JSON.stringify(this.products))
  this.router.navigate([ComponentRoutes.SHOP_PRODUCT_LIST_BASE_ROUTES], {
    queryParams: { categoryId: category.id }
});
  // Filter products by category
  // this.filteredProducts = this.allProducts.filter(p => p.category === categoryName);
}

}
