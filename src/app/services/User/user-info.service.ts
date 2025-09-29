import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map, Observable, tap } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class UserInfoService {
 private apiUrl = 'http://localhost:8081/user'; // Adjust URL as needed

  constructor(private http: HttpClient) {}

 getUser() {
  return this.http.get<any>(`${this.apiUrl}/getUser`).pipe(
    tap(response => console.log('Backend Response:', response)),
    map(response => response.response) // assuming response is { response: {...} }
  );
}

updateFile(formData: FormData): Observable<any> {
  return this.http.put<any>(`${this.apiUrl}/updateFile`, formData);
}


updateAdminInfo(data: any) {
  console.log("data of updated Admin " +JSON.stringify(data))
  return this.http.put(`${this.apiUrl}/updateAdminDetails`, data); // Update with correct endpoint
}
resetPassword(data: any)
{
  return this.http.put(`${this.apiUrl}/resetPassword`, data); // Update with correct endpoint
}

}
