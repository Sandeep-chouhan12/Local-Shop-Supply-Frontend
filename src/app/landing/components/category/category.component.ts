import { AfterViewInit, Component, Inject, Output, PLATFORM_ID, EventEmitter } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import Swiper from 'swiper';
import { Category, CategoryService } from '../../../services/category/category.service';
import { Router, RouterModule } from '@angular/router';
import { ComponentRoutes } from '../../../shared/utils/component-routes';


@Component({
  selector: 'app-category',
  imports: [CommonModule,RouterModule],
  templateUrl: './category.component.html',
  styleUrl: './category.component.css'
})export class CategoryComponent implements AfterViewInit{
  @Output() categorySelected = new EventEmitter<Category>();

  
  categories: Category[] = [];
  constructor(@Inject(PLATFORM_ID) private platformId: Object,
     private categoryService: CategoryService,
    private router: Router) {}

 ngAfterViewInit(): void {
  this.categoryService.getAllCategories().subscribe((res) => {
    console.log('Category response:', res);

    if (Array.isArray(res)) {
      this.categories = res;

      console.log('Categories Length: ===== > ', this.categories.length); // should now show the correct length
      // Now Swiper can be safely initialized with populated DOM
      setTimeout(() => this.initSwiper(), 0);
    }
  });
}

  goToCategory(category: Category) {
    console.log("Category clicked: ", category.id);
     this.router.navigate([ComponentRoutes.HOME,ComponentRoutes.DASHBOARD]);
           
  }
  
   initSwiper(): void {
    if (isPlatformBrowser(this.platformId)) {
      new Swiper('.category-carousel', {
        slidesPerView: 4, // adjust as needed
        spaceBetween: 20,
        navigation: {
          nextEl: '.swiper-next',
          prevEl: '.swiper-prev',
        },
        loop: true,
        breakpoints: {
          768: {
            slidesPerView: 5,
          },
          576: {
            slidesPerView: 2,
          },
          320: {
            slidesPerView: 1,
          }
        }
      });
    }
  }
}

