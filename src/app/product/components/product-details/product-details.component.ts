import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ProductService } from '../../../services/product/product.service';
import { CommonModule, Location } from '@angular/common';

@Component({
  selector: 'app-product-details',
  imports: [CommonModule],
  templateUrl: './product-details.component.html',
  styleUrl: './product-details.component.css'
})
export class ProductDetailsComponent {
  constructor(private route: ActivatedRoute,private location: Location ,private productService: ProductService) { }
  product: any = null;
  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    this.productService.getProductById(id).subscribe(data => {
      this.product = data;
      console.log('Product Data:', this.product);

    });
  }

  imageError: string = '';
  selectedImage: File | null = null;

  onImageSelected(event: Event) {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files[0]) {
      const file = input.files[0];
      const validImageTypes = ['image/jpeg', 'image/png', 'image/webp'];
      const maxSize = 1 * 1024 * 1024; // 1MB

      if (!validImageTypes.includes(file.type)) {
        this.imageError = 'Invalid file type. Please upload a JPG, PNG, or WEBP image.';
        this.selectedImage = null;
      } else if (file.size > maxSize) {
        this.imageError = 'Image size must be less than 1MB.';
        this.selectedImage = null;
      } else {
        this.selectedImage = file;
        this.imageError = '';

        const formData = new FormData();
        formData.append('productImage', file);

        this.productService.updateProductImage(this.product.id, formData).subscribe({
          next: (res) => {
            this.product.productImage = res.updatedImageUrl; // or however backend returns it
            alert('Product image updated successfully.');
          },
          error: (err) => {
            console.error('Image update failed', err);
            alert(err.error.message)
            this.imageError = 'Failed to update product image. Please try again.';
          }
        });
      }
    }
  }
  goBack(): void {
    this.location.back(); // Navigates to the previous page in history
  }

}
