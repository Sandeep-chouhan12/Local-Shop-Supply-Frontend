import { Injectable } from '@angular/core';
import { HttpEvent, HttpHandler, HttpInterceptor, HttpRequest } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class AuthInterceptor implements HttpInterceptor {
  
  // Public URLs (no tokens should be sent)
  private publicUrls: string[] = [
    '/auth/user/userLogin',
    '/user/verifyEmail',
    '/auth/user/registerShop',
    'auth/user/registerDeliveryPartner',
    'auth/user/verifyEmailForRegistration',
    '/shop/top-discounted',
    '/shop/getAllCategories',
    '/shop/newlyArrivedProduct'
  ];

   // URLs requiring authToken
  private authTokenUrls: string[] = [
    'auth/user/verifyOtp',
     'auth/user/changePassword'
  ];

  
  
intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
  
    console.log("Auth Interceptor called 00 11" ,req);
    const url = req.url;

    if (this.publicUrls.some(publicUrl => url.includes(publicUrl))) {
      return next.handle(req);
    }


    console.log("Auth Interceptor called",req);
    // Retrieve tokens from localStorage
    const authToken = localStorage.getItem('authToken');
    const accessToken = localStorage.getItem('accessToken');

    // Clone the request and add the tokens to the headers
    let modifiedReq = req;
 // Add authToken if needed
    if (authToken && this.authTokenUrls.some(authUrl => url.includes(authUrl))) {
    console.log("Auth Token In Interseptor" ,authToken);
     modifiedReq = modifiedReq.clone({
     setHeaders: {
      Authorization: `Bearer ${authToken}`
    }
    });
    return next.handle(modifiedReq);
   }

    if (accessToken) {
      console.log("Access Token In Interseptor" ,accessToken);
      modifiedReq = modifiedReq.clone({
        setHeaders: {
          Authorization: `Bearer ${accessToken}`
        }
      });
      return next.handle(modifiedReq);
    }

    // Pass the modified request to the next handler
    return next.handle(modifiedReq);
  }
}