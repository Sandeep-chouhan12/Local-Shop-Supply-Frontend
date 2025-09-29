import { CommonModule } from '@angular/common';
import { AfterViewInit, Component, ElementRef, EventEmitter, OnInit, Output, ViewChild } from '@angular/core';
import { After } from 'v8';
import { Category, CategoryService } from '../../../services/category/category.service';


@Component({
  selector: 'app-category-strip',
  imports: [CommonModule],
  templateUrl: './category-strip.component.html',
  styleUrl: './category-strip.component.css'
})
export class CategoryStripComponent  implements OnInit {
 @ViewChild('scrollContainer', { static: true }) scrollContainer!: ElementRef;
 @Output() categorySelected = new EventEmitter<Category>();

 categories: Category[] = [];
  private scrollIntervalId: any;

  constructor(private categoryService: CategoryService) {}

  onCategoryClick(category: any) {
    console.log('Clicked:', category.name);
    // Navigate or filter products here
  }
 ngOnInit(): void {
    this.loadCategories();
  }

   loadCategories(): void {
    this.categoryService.getAllCategories().subscribe({
      next: (data) => {
        this.categories = data;
        console.log("all categories  ==== > " +JSON.stringify(this.categories) )
      },
      error: (err) => {
        console.error('Failed to load categories:', err.error.message);
        alert(err.error.message);
      }
    });
  }

  onCategorySelect(category: Category) {
    this.categorySelected.emit(category);
  }
}
