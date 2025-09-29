import { Component} from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ProductService } from './services/product/product.service';
import { CategoryService } from './services/category/category.service';
@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'LocalShopSupply';

  constructor(private productService: ProductService, private categoryService: CategoryService) {}

ngOnInit(): void {
  console.log('AppComponent initialized');
  this.productService.getTopDiscountedProducts().subscribe(); // trigger and cache
  this.categoryService.fetchAllCategories().subscribe();
   this.productService.getNewlyArrivedProducts().subscribe();
}
}
