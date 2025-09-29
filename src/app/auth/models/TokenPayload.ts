import { jwtDecode } from 'jwt-decode';

interface TokenPayload  {
  sub: string;
  iss: string;
  userRole: string;
  tokenType: string;
  exp: number;
  otpType: string;
  iat: number;
}
export function getEmailFromToken(): string | null {
    const token = localStorage.getItem('authToken'); // or whatever key you're using
  
    if (!token) {
      return null;
    }
  
    try {
      const decoded: TokenPayload = jwtDecode(token);
      return decoded.sub || null;
    } catch (error) {
      console.error('Invalid token', error);
      return null;
    }
  }

  
  export function getOtpTypeFromToken(): string | null {
    const token = localStorage.getItem('authToken'); // or whatever key you're using
  
    if (!token) {
      return null;
    }
  
    try {
      const decoded: TokenPayload = jwtDecode(token);
      return decoded.otpType || null;
    } catch (error) {
      console.error('Invalid token', error);
      return null;
    }
  }

  export function getUserTypeFromToken(): string | null {
    const token = localStorage.getItem('authToken'); // or whatever key you're using
  
    if (!token) {
      return null;
    }
  
    try {
      const decoded: TokenPayload = jwtDecode(token);
      return decoded.userRole || null;
    } catch (error) {
      console.error('Invalid token', error);
      return null;
    }
  }

  
  

