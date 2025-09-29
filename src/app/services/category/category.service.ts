import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BehaviorSubject, map, Observable, tap } from 'rxjs';

export interface Category {
  id: string;
  image:string;
  categoryName: string;
  categoryDescription: string;
  createdAt: number;
  products: Product[];
} 

export interface Product {
  productId: string;
  productName: string;
  productImage: string;
  description: string;
  price: number;
  stockQuantity: number;
  discount: number;
  brand: string;
  status: ProductStatus;
  createdAt: number;
  updatedAt: number;
  review: Review[];
   avgRating?: number;
}
export interface Review {
  // Define according to your backend Review structure
  reviewId?: string;
  rating: number;
  comment: string;
  reviewerName?: string;
  reviewDate?: string;
  
}

export type ProductStatus = 'ACTIVE' | 'INACTIVE' | 'OUT_OF_STOCK'; 

interface ApiResponse {
  message: string;
  response: {
    content: Category[];
    // pagination fields like totalPages, totalElements can go here too
  };
}

interface Response {
  message: string;
  response: Category; 
}

@Injectable({
  providedIn: 'root'
})
export class CategoryService {

   private apiUrl = 'http://localhost:8081/shop'; // Adjust URL as needed
   private _categories$ = new BehaviorSubject<Category[]>([]);
  constructor(private http: HttpClient) { }



 fetchAllCategories(): Observable<Category[]> {
    if (!this._categories$.value || this._categories$.value.length === 0) {
      this.http.get<{ message: string, response: Category[] }>(`${this.apiUrl}/getAllCategories`).subscribe({
        next: (res) => {
          this._categories$.next(res.response); // cache result
        },
        error: (err) => {
          console.error('Failed to load categories:', err);
          this._categories$.next([]);
        }
      });
    }
    return this._categories$.asObservable();
  }

  getAllCategories(): Observable<Category[]> {
  
      return this.http.get<ApiResponse>(`${this.apiUrl}/getAllCategories`).pipe(
        tap(response => console.log('Backend Response:', response)),
        map(response => response.response.content as Category[]) // 🔁 extract and cast
      );
  
    }
  getAllDeletedCategory(): Observable<Category[]> {
  
      return this.http.get<ApiResponse>(`${this.apiUrl}/getAllDeletedCategories`).pipe(
        tap(response => console.log('Backend Response:', response)),
        map(response => response.response.content as Category[]) // 🔁 extract and cast
      );
    }
    
    deleteCategory(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/deleteCategoryById?id=${id}`);
  }
  getCategoryById(id: string | null) {
    console.log(id);
    return this.http.get<Response>(`${this.apiUrl}/getCategoryById?id=${id}`).pipe(
      tap(response => console.log('Backend Response:', response)),
      map(response => response.response as Category)
    );
  }

  addCategory(category: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/createCategory`, category);
  }
  updateCategory( category: any): Observable<any> {
  
    return this.http.put(`${this.apiUrl}/updateCategory`, category);
  }

  
  getSearchedCategory(searchText: string, isDeleted: boolean) {
      return this.http.get<ApiResponse>(`${this.apiUrl}/searchCategory?value=${searchText}&&isDeleted=${isDeleted}`).pipe(
        tap(response => console.log('Backend Response:', response)),
        map(response => response.response.content as Category[])
      );// 🔁 extract and cast;
    }
}
