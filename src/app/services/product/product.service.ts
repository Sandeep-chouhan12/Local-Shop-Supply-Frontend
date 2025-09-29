import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BehaviorSubject, map, Observable, tap } from 'rxjs';
import { Product } from '../category/category.service';

export interface Products {
  id: string;
  productName: string;
  productImage: string;
  description: string;
  price: number;
  stockQuantity: number;
  discount: number;
  brand: string;
  createdAt: number;
  updatedAt: number;
  status: ProductStatus;
  review: ReviewResponse[];
  avgRating?: number;
}
export interface ReviewResponse {
  id: string;
  comment: string;
  rating: number;
  shopName: string;
  reviewDate: Date;
}

export enum ProductStatus {
  AVAILABLE = 'AVAILABLE',
  OUT_OF_STOCK = 'OUT_OF_STOCK',
  INACTIVE = 'INACTIVE' // Adjust based on your backend enum
  // Add others as per your backend enum
}
interface ApiResponse {
  message: string;
  response: {
    content: Products[];
    // pagination fields like totalPages, totalElements can go here too
  };
}
interface Response {
  message: string;
  response: Products;
}

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  private apiUrl = 'http://localhost:8081/shop'; // Adjust URL as needed
  private _topProducts$ = new BehaviorSubject<Product[]>([]);
  private _newProducts$ = new BehaviorSubject<Product[]>([]);

  constructor(private http: HttpClient) { }



  getAllProducts(): Observable<Products[]> {

    return this.http.get<ApiResponse>(`${this.apiUrl}/getAllProducts`).pipe(
      tap(response => console.log('Backend Response:', response)),
      map(response => response.response.content as Products[]) // 🔁 extract and cast
    );

  }
  getDeletedProducts(): Observable<Products[]> {

    return this.http.get<ApiResponse>(`${this.apiUrl}/getAllDeletedProducts`).pipe(
      tap(response => console.log('Backend Response:', response)),
      map(response => response.response.content as Products[]) // 🔁 extract and cast
    );
  }
  deleteProduct(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/deleteProductById?id=${id}`);
  }

  getSearchedProducts(searchText: string, isDeleted: boolean) {
    return this.http.get<ApiResponse>(`${this.apiUrl}/searchProducts?value=${searchText}&&isDeleted=${isDeleted}`).pipe(
      tap(response => console.log('Backend Response:', response)),
      map(response => response.response.content as Products[])
    );// 🔁 extract and cast;
  }

  getFilteredProducts(filterRequest: {
    Discount?: boolean | null;
    brand?: string | null;
    search?: string | null;
    minPrice?: number | null;
    maxPrice?: number | null;
    minStock?: number | null;
    maxStock?: number | null;
    availability?: string | null;
  }, isDeleted: Boolean) {
    console.log('Filter Request:', filterRequest, isDeleted);

    return this.http.get<ApiResponse>(`${this.apiUrl}/filterProducts?discount=${filterRequest.Discount}
    &brand=${filterRequest.brand}&minPrice=${filterRequest.minPrice}
    &maxPrice=${filterRequest.maxPrice}&minStock=${filterRequest.minStock}
    &maxStocks=${filterRequest.maxStock}&availability=${filterRequest.availability}
    &isDeleted=${isDeleted}&search=${filterRequest.search}`).pipe(
      tap(response => console.log('Backend Response:', response)),
      map(response => response.response.content as Products[])
    );
  }


  getProductById(id: string | null) {
    console.log("id== >" + id);
    return this.http.get<Response>(`${this.apiUrl}/getProductById?id=${id}`).pipe(
      tap(response => console.log('Backend Response:', response)),
      map(response => response.response as Products)
    );
  }

  addProduct(product: any): Observable<any> {
    console.log("====== > " + JSON.stringify(product));
    return this.http.post(`${this.apiUrl}/addProduct`, product);
  }

  updateProduct(id: string, product: any): Observable<any> {
    const body = {
      ...product,
      id: id // explicitly include the ID in the body
    };
    console.log("Update Product Request Body: ", body);
    return this.http.put(`${this.apiUrl}/updateProduct`, body);
  }

  updateProductImage(id: string, formData: FormData): Observable<any> {
    console.log("Updating product image for ID:", id);
    console.log("Form Data:", formData);
    return this.http.put(`${this.apiUrl}/updateProductImage?id=${id}`, formData);
  }

  //   getTopDiscountedProducts(): Observable<Products[]> {
  //   return this.http.get<Products[]>(`${this.apiUrl}/top-discounted`);
  // }
  getTopDiscountedProducts(): Observable<Product[]> {
    console.log("Fetching top discounted products");

    if (!this._topProducts$.value || this._topProducts$.value.length === 0) {
      console.log("No cached products found, fetching from backend");

      this.http.get<{ message: any, response: Product[] }>(`${this.apiUrl}/top-discounted`).subscribe({
        next: (res) => {
          console.log('API Response:', res);
          this._topProducts$.next(res.response); // ✅ Only push actual array
        },
        error: (err) => {
          console.error('Failed to fetch products', err);
          this._topProducts$.next([]); // fallback to empty array
        }
      });
    }

    return this._topProducts$.asObservable();
  }

   getNewlyArrivedProducts(): Observable<Product[]> {
    console.log("Fetching top discounted products");

    if (!this._newProducts$.value || this._newProducts$ .value.length === 0) {
      console.log("No cached products found, fetching from backend");

      this.http.get<{ message: any, response: Product[] }>(`${this.apiUrl}/newlyArrivedProduct`).subscribe({
        next: (res) => {
          console.log('API Response:', res);
          this._newProducts$ .next(res.response); // ✅ Only push actual array
        },
        error: (err) => {
          console.error('Failed to fetch products', err);
          this._newProducts$ .next([]); // fallback to empty array
        }
      });
    }

    return this._newProducts$ .asObservable();
  }
}
