import { Component } from '@angular/core';
import { HeaderComponent } from "./components/header/header.component";
import { HeroComponent } from "./components/hero/hero.component";
import { HowItWorksComponent } from "./components/how-it-works/how-it-works.component";
import { FeaturesComponent } from "./components/features/features.component";
import { FooterComponent } from "./components/footer/footer.component";
import { CategoryComponent } from "./components/category/category.component";
import { NewlyArrivedBrandsComponent } from "./components/newly-arrived-brands/newly-arrived-brands.component";
import { TrendingProductsComponent } from "./components/trending-products/trending-products.component";

@Component({
  selector: 'app-landing',
  imports: [HeaderComponent, HeroComponent, HowItWorksComponent, FeaturesComponent, FooterComponent, CategoryComponent, NewlyArrivedBrandsComponent, TrendingProductsComponent],
  templateUrl: './landing.component.html',
  styleUrl: './landing.component.css'
})
export class LandingComponent {

}
