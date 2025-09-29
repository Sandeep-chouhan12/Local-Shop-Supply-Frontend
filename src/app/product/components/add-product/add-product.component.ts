import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ProductService } from '../../../services/product/product.service';
import { PopUpComponent } from '../../../shared/components/pop-up/pop-up.component';
import { ComponentRoutes } from '../../../shared/utils/component-routes';
import { ActivatedRoute, Router } from '@angular/router';
import { CategoryService } from '../../../services/category/category.service';


@Component({
  selector: 'app-add-product',
  imports: [CommonModule, ReactiveFormsModule,PopUpComponent],
  templateUrl: './add-product.component.html',
  styleUrl: './add-product.component.css'
})
export class AddProductComponent {

  productForm: FormGroup;
  selectedImage: File | null = null;
  imageError: string = '';

  isSubmitted = false;
  showPopup = false;
  popMessage = '';
  errorMessage = '';
  mode: 'add' | 'edit' = 'add';
  productId : string | null = null;
  popupType: 'success' | 'error' | null = null;

  constructor(private fb: FormBuilder, 
    private productService: ProductService,
    private router: Router,
    private categoryService :CategoryService,
     private route: ActivatedRoute
  ) {
    this.productForm = this.fb.group({
      productName: ['', [Validators.required]],
      description: ['', [Validators.required]],
      price: [null, [Validators.required, Validators.min(0.01)]],
      stockQuantity: [null, [Validators.required, Validators.min(0)]],
      brand: ['', [Validators.required]],
      discount: [0, [Validators.required, Validators.min(0), Validators.max(100)]],
      categoryName: ['', [Validators.required]],
    });
  }
categories: string[] = [];
  ngOnInit() {
  this.categoryService.getAllCategories().subscribe((categories: any[]) => {
    // Adjust this according to your API response structure
    this.categories = categories.map(cat => cat.categoryName); // or cat.categoryName
  console.log("Category name = > "+ this.categories)
  });

  this.productId = this.route.snapshot.paramMap.get('id');
  if (this.productId) {
    this.mode = 'edit';
    this.loadProduct(this.productId);
  }
  
}


loadProduct(id: string): void {
  this.productService.getProductById(id).subscribe({
    next: (product) => {
      this.productForm.patchValue(product);
      console.log('=========== >Product loaded:',  this.productForm.value
      );
    },
    error: (err) => {
      this.popMessage = 'Failed to load product details :' +err.error.message;
      this.popupType = 'error';
      this.showPopup = true;
    }
  });
}

  // onFileChange(event: Event): void {
  //   const input = event.target as HTMLInputElement;
  //   if (input?.files?.length) {
  //     const file = input.files[0];
  //     const validImageTypes = ['image/jpeg', 'image/png', 'image/webp'];
  //     if (validImageTypes.includes(file.type)) {
  //       this.selectedImage = file;
  //       this.imageError = '';
  //     } else {
  //       this.imageError = 'Invalid file type. Please upload a JPG, PNG, or WEBP image.';
  //       this.selectedImage = null;
  //     }
  //   }
  // }
  onFileChange(event: Event): void {
  const input = event.target as HTMLInputElement;
  console.log('File input changed:', input ,input?.files?.length);
  if (input?.files?.length) {
    const file = input.files[0];
    const validImageTypes = ['image/jpeg', 'image/png', 'image/webp'];
    const maxSize = 1 * 1024 * 1024; // 2MB

    if (!validImageTypes.includes(file.type)) {
      this.imageError = 'Invalid file type. Please upload a JPG, PNG, or WEBP image.';
      this.selectedImage = null;
    } else if (file.size > maxSize) {
      this.imageError = 'Image size must be less than 1MB.';
      this.selectedImage = null;
    } else {
      this.selectedImage = file;
      this.imageError = '';
    }
  }
}

  onSubmit(): void {
    console.log('Form submitted ============== > ' + this.productForm.value ,this.mode);
   if (this.mode === 'add') {
    if (this.productForm.invalid || !this.selectedImage) {
      this.imageError = !this.selectedImage ? 'Please upload a product image.' : '';
      return;
    }
  }

    const formData = new FormData
    formData.append('productName', this.productForm.get('productName')?.value);
    formData.append('description', this.productForm.get('description')?.value);
    formData.append('price', this.productForm.get('price')?.value);
    formData.append('stockQuantity', this.productForm.get('stockQuantity')?.value);
    formData.append('brand', this.productForm.get('brand')?.value);
    formData.append('discount', this.productForm.get('discount')?.value);
    formData.append('categoryName', this.productForm.get('categoryName')?.value);
    formData.append('productImage', this.selectedImage!);


    // Submit to backend via service
    console.log('Form submitted');
    for (const pair of formData.entries()) {
      console.log(pair[0] + ':', pair[1]);
      }

       if (this.mode === 'add') {
      this.productService.addProduct(formData).subscribe({
        next: (response) => {
          console.log('Product successfully added:', response);
          this.showPopup = true;
          this.popMessage = 'Product added successfully';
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
      const productDate = this.productForm.value;
      console.log('Updating product with ID:', this.productId);
      this.productService.updateProduct(this.productId!, productDate).subscribe({
      next: (response) => {
        this.popMessage = 'product updated successfully';
        this.popupType = 'success';
        this.showPopup = true;
      },
      error: (err) => {
        console.error('Error adding product:', err);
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
  onPopupClose() {
        console.log('Popup closed '+this.popupType); 
    this.showPopup = false;
    console.log('Popup closed '+this.popupType); 
     if (this.popupType === 'success') {
      this.router.navigate([ComponentRoutes.PRODUCT_LIST_BASE_ROUTES, 'active']);
    }
      this.popupType = null;
}
}
