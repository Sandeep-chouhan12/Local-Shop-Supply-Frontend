import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Notification } from '../../Notifications/notification/notification.module';

@Injectable({
  providedIn: 'root'
})
export class ServiceNotificationService {

  private apiUrl = 'http://localhost:8081/notification'; // Update with your actual backend URL

  constructor(private http: HttpClient) {}

  getUserNotifications(): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/getUserNotifications`);
  
  }
  clearAll(): Observable<any> {
    console.log("clearAll called");
    return this.http.delete(`${this.apiUrl}/clear`);
  }

  markAllAsSeen(): Observable<any> {
  return this.http.put(`${this.apiUrl}/markNotificationSeen`, {}); // Assuming PUT or POST
}
}
