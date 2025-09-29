import { Component } from '@angular/core';
import { PopUpComponent } from "../../../shared/components/pop-up/pop-up.component";
import { CommonModule, Location } from '@angular/common';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { CategoryService } from '../../../services/category/category.service';
import { ActivatedRoute, Router } from '@angular/router';
import { ComponentRoutes } from '../../../shared/utils/component-routes';
@Component({
  selector: 'app-add-category',
  imports: [PopUpComponent,CommonModule,ReactiveFormsModule],
  templateUrl: './add-category.component.html',
  styleUrl: './add-category.component.css'
})
export class AddCategoryComponent {


categoryForm: FormGroup;
isSubmitted = false;
showPopup = false;
popMessage ='';
errorMessage ='';
mode: 'add' | 'edit' = 'add';
categoryId: string | null = null;
popupType: 'success' | 'error' | null = null;
  constructor(private fb: FormBuilder,private location: Location,private categoryService: CategoryService, private route: ActivatedRoute,private router: Router) {
    this.categoryForm = this.fb.group({
      categoryName: ['', [Validators.required, Validators.minLength(3)]],
      categoryDescription: ['', [Validators.required, Validators.minLength(10)]],
    });
  }

  ngOnInit(): void {
  this.categoryId = this.route.snapshot.paramMap.get('id');
  if (this.categoryId) {
    this.mode = 'edit';
    this.loadCategory(this.categoryId);
  }
}

selectedImageFile: File | null = null;
selectedImageName: string = '';
imageError: string = '';

onImageSelected(event: Event): void {
  this.imageError = '';
  const input = event.target as HTMLInputElement;

  if (input.files && input.files.length > 0) {
    const file = input.files[0];
    const fileSizeMB = file.size / (1024 * 1024);
    const allowedTypes = ['image/jpeg', 'image/png', 'application/pdf'];

    // Validate file size
    if (fileSizeMB > 2) {
      this.imageError = 'File size should not exceed 2MB.';
      this.selectedImageFile = null;
      this.selectedImageName = '';
      return;
    }

    // Validate file type
    if (!allowedTypes.includes(file.type)) {
      this.imageError = 'Only JPG, PNG,avif and PDF files are allowed.';
      this.selectedImageFile = null;
      this.selectedImageName = '';
      return;
    }

    // Valid file
    this.selectedImageFile = file;
    this.selectedImageName = file.name;
  }
}

loadCategory(id: string): void {
  this.categoryService.getCategoryById(id).subscribe({
    next: (category) => {
      this.categoryForm.patchValue(category);
    },
    error: () => {
      this.popMessage = 'Failed to load category details';
      this.popupType = 'error';
      this.showPopup = true;
    }
  });
}

  onSubmit(): void {
    this.isSubmitted = true;
    // this.errorMessage = null;


    if (this.categoryForm.invalid) return;

    // const categoryData = this.categoryForm.value;

  const formData = new FormData();
  formData.append('categoryName', this.categoryForm.value.categoryName);
  formData.append('categoryDescription', this.categoryForm.value.categoryDescription);
  formData.append('id' , this.categoryId!);

  console.log("categoryDescription -====== > " +this.categoryForm.value.categoryDescription)
  if (this.selectedImageFile) {
    formData.append('image', this.selectedImageFile);
  }
    // ✅ Call the service
    if (this.mode === 'add') {
    this.categoryService.addCategory(formData).subscribe({
      next: (response) => {
        console.log('Category successfully added:', response);
        this.showPopup = true;
        this.popMessage = 'Category added successfully';
        this.popupType = 'success'; // set success type
        // this.router.navigate([ComponentRoutes.CATEGORIES_LIST_BASE_ROUTES,'active']);
        // Optionally reset the form or redirect
      },
      error: (err) => {
        console.error('Error adding category:', err);
        // Optionally handle error state or show an error popup
         if (err.error?.message) {
        this.errorMessage = err.error.message;
        this.showPopup = true;
        this.popMessage = this.errorMessage;
         this.popupType = 'error';
        console.error('Error message from server:', this.showPopup);
      } else {
        this.errorMessage = 'An unexpected error occurred. Please try again.';
      }
      },
    });
  }else {
    this.categoryService.updateCategory(formData).subscribe({
      next: (response) => {
        this.popMessage = 'Category updated successfully';
        this.popupType = 'success';
        this.showPopup = true;
      },
      error: (err) => {
        console.error('Error adding category:', err);
        // Optionally handle error state or show an error popup
         if (err.error?.message) {
        this.errorMessage = err.error.message;
        this.showPopup = true;
        this.popMessage = this.errorMessage;
         this.popupType = 'error';
        console.error('Error message from server:', this.showPopup);
      } else {
        this.errorMessage = 'An unexpected error occurred. Please try again.';
      }
    }
    });
  }
  }

  get f() {
    return this.categoryForm.controls;
  }

  onPopupClose() {
      console.log('Popup closed '+this.popupType); 
  this.showPopup = false;
  console.log('Popup closed '+this.popupType); 
   if (this.popupType === 'success') {
    this.router.navigate([ComponentRoutes.CATEGORIES_LIST_BASE_ROUTES, 'active']);
  }

  this.popupType = null;
}

goBack(): void {
    this.location.back(); // Navigates to the previous page in history
  }

}
