import { Component, NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { ComponentRoutes } from '../../../shared/utils/component-routes';
import { isTokenExpired } from '../../../shared/utils/token-utils.ts';
import { CommonModule } from '@angular/common';
import { Category, CategoryService } from '../../../services/category/category.service';

@Component({
  selector: 'app-header',
  imports: [RouterModule,CommonModule],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})
export class HeaderComponent {
  routes = ComponentRoutes;
  accessToken: string | null = null;
  isTokenExpired: boolean = false;
  categories: Category[] = [];

  constructor(private categoryService: CategoryService) {}
  
  ngOnInit(): void {
    
    this.accessToken = localStorage.getItem('accessToken');
    if (this.accessToken && !isTokenExpired(this.accessToken)) {
      console.log('===== >  Access token is valid');
     this.isTokenExpired = true;
    }
   
    this.categoryService.getAllCategories().subscribe((res) => {
    console.log('Category response:', res);

    if (Array.isArray(res)) {
      this.categories = res;

      console.log('Categories Length: ===== > ', this.categories.length); // should now show the correct length
      // Now Swiper can be safely initialized with populated DOM
    }
  });
  }
}
