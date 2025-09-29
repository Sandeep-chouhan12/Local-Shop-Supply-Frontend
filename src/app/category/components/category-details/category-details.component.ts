import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import {CategoryService } from '../../../services/category/category.service';
import { CommonModule, Location } from '@angular/common';

@Component({
  selector: 'app-category-details',
  imports: [CommonModule],
  templateUrl: './category-details.component.html',
  styleUrl: './category-details.component.css'
})
export class CategoryDetailsComponent {
constructor(private route: ActivatedRoute,private location: Location,private categoryServcie: CategoryService) {}
category: any = null;
ngOnInit() {
  const id = this.route.snapshot.paramMap.get('id');
  this.categoryServcie.getCategoryById(id).subscribe(data => {
    this.category = data;
    console.log('category  Data:', this.category );
  });
  }
   goBack(): void {
    this.location.back(); // Navigates to the previous page in history
  }
}
