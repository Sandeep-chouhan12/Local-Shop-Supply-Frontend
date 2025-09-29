import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';
import { isTokenExpired } from '../shared/utils/token-utils.ts';
export const authGuard: CanActivateFn = (route, state) => {
 const router = inject(Router);

  const publicUrls = [
    '',
    '/auth/login',
    '/auth/registration',
    '/auth/DeliveryPartnerRegistration',
    '/auth/verify-email'
  ];
  const authTokenUrls = ['/auth/verify-otp','/auth/forgot-password'];
  const currentUrl = state.url;
  console.log("currentUrl === > . > "+ currentUrl )
  // ✅ Public URLs allowed
  if (publicUrls.includes(currentUrl)) {
    console.log("=============== > public url in guard -=== > ")
    return true;
  }

  console.log("========================= > "+authTokenUrls.includes(currentUrl))
  // ✅ Allow authToken-specific URLs
  if (authTokenUrls.includes(currentUrl)) {
    const authToken = localStorage.getItem('authToken');
    console.log("=============== > auth token guard  == >" , authToken)
    if (authToken) return true;
    router.navigate(['/auth/login']);
    return false;
  }

  // ✅ All other routes require accessToken
  const accessToken = localStorage.getItem('accessToken');
  console.log("=============== > access token guard === >" , accessToken)
  if (accessToken && !isTokenExpired(accessToken)) return true;

  // ❌ No valid token → redirect
  router.navigate(['/auth/login']);
  return false;
};
