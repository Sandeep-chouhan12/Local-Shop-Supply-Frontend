export class TokenUtils {
}
export function isTokenExpired(token: string): boolean {
  if (!token) return true;

  try {
    const payload = JSON.parse(atob(token.split('.')[1]));
    const expiry = payload.exp;
    const now = Math.floor(Date.now() / 1000); // Current time in seconds
    return expiry < now;
  } catch (e) {
    console.error('Error decoding token', e);
    return true; // Consider it expired if it can't be decoded
  }
}
