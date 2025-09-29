import { CommonModule, isPlatformBrowser } from '@angular/common';
import { AfterViewInit, Component, Inject, OnInit, PLATFORM_ID } from '@angular/core';
import Swiper from 'swiper';
import { Products, ProductService } from '../../../services/product/product.service';
import { Router, RouterModule } from '@angular/router';
import { ComponentRoutes } from '../../../shared/utils/component-routes';
import { Product } from '../../../services/category/category.service';
@Component({
  selector: 'app-hero',
  imports: [CommonModule,RouterModule],
  templateUrl: './hero.component.html',
  styleUrl: './hero.component.css'
})
export class HeroComponent  implements AfterViewInit {
  topProducts: Product[] = [];
  swiperInitialized = false;

  constructor(
    @Inject(PLATFORM_ID) private platformId: Object,
    private productService: ProductService,
    private router: Router
  ) {}

   ngAfterViewInit(): void {
  this.productService.getTopDiscountedProducts().subscribe((res) => {
    console.log('Top product response:', res);

    if (Array.isArray(res)) {
      this.topProducts = res;
     
      console.log('Top Products Length:', this.topProducts[0].productId); // should now show 3
      setTimeout(() => this.initSwiper(), 0);
    }
  });
}

  initSwiper(): void {
    if (isPlatformBrowser(this.platformId) && !this.swiperInitialized) {
      new Swiper('.main-swiper', {
        loop: true,
        autoplay: {
          delay: 5000,
          disableOnInteraction: false,
        },
        pagination: {
          el: '.swiper-pagination',
          clickable: true,
        },
      });
      this.swiperInitialized = true;
    }
  }

  viewProduct(productId: string) {
      console.log(" ======= > view product called " + productId)
       this.router.navigate([ComponentRoutes.HOME,ComponentRoutes.DASHBOARD]);
       
    }
}
