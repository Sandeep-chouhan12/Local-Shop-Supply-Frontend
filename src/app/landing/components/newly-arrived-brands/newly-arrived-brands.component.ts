import { AfterViewInit, Component, Inject, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import Swiper from 'swiper';
import { Navigation } from 'swiper/modules';
import { ProductService } from '../../../services/product/product.service';
import { Router } from '@angular/router';
import { Product } from '../../../services/category/category.service';

@Component({
  selector: 'app-newly-arrived-brands',
  imports: [CommonModule],
  templateUrl: './newly-arrived-brands.component.html',
  styleUrl: './newly-arrived-brands.component.css'
})
export class NewlyArrivedBrandsComponent implements AfterViewInit {
  newlyArrivedProducts: Product[] = [];
  constructor(@Inject(PLATFORM_ID) private platformId: Object,
    private productService: ProductService,
    private router: Router) {}


    ngAfterViewInit(): void {
  this.productService.getNewlyArrivedProducts().subscribe((res) => {
    console.log('Top product response:', res);

    if (Array.isArray(res)) {
      this.newlyArrivedProducts = res;
     
      console.log('Newly arrived Products Length: ====== >', this.newlyArrivedProducts); // should now show 3
      setTimeout(() => this.initSwiper(), 0);
    }
  });
}

  initSwiper(): void {
    if (isPlatformBrowser(this.platformId)) {
      new Swiper('.brand-carousel', {
        slidesPerView: 4,
        spaceBetween: 15,
        loop: false,
        navigation: {
          nextEl: '.brand-carousel-next',
          prevEl: '.brand-carousel-prev',
        },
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
