import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { EntityStats } from '../../dashboard/dashboard.module';
import { forkJoin, map, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class DashBoardServiceService {
constructor(private http: HttpClient) {}

  getShopStats(): Observable<EntityStats> {
    return this.http.get<any>('http://localhost:8081/shop/countSummaryOfShop').pipe(
      map(data => ({
        title: 'SHOP',
        icon: 'bi bi-shop',
        // kpiChange: '+5%',
        kpiPositive: true,
        ...data
      }))
    );
  }

  getDeliveryStats(): Observable<EntityStats> {
    return this.http.get<any>('http://localhost:8081/DeliveryPerson/countSummaryOfDeliveryPerson').pipe(
      map(data => ({
        title: 'DELIVERY PERSON',
        icon: 'bi bi-truck',
        // kpiChange: '+8%',
        kpiPositive: true,
        ...data
      }))
    );
  }

  getCategoryStats(): Observable<EntityStats> {
    return this.http.get<any>('http://localhost:8081/shop/countSummaryOfCategory').pipe(
      map(data => ({
        title: 'CATEGORY',
        icon: 'bi bi-tags',
        // kpiChange: '-2%',
        kpiPositive: false,
        ...data
      }))
    );
  }

  getProductStats(): Observable<EntityStats> {
    return this.http.get<any>('http://localhost:8081/shop/countSummaryOfProduct').pipe(
      map(data => ({
        title: 'PRODUCT',
        icon: 'bi bi-box-seam',
        // kpiChange: '+10%',
        kpiPositive: true,
        ...data
      }))
    );
  }

  getOrderStats(): Observable<EntityStats> {
    return this.http.get<any>('http://localhost:8081/shop/countSummaryOfOrder').pipe(
      map(data => ({
        title: 'ORDER',
        icon: 'bi bi-receipt-cutoff',
        // kpiChange: '+15%',
        kpiPositive: true,
        ...data
      }))
    );
  }

  getAllStats(): Observable<{ [key: string]: EntityStats }> {
    return forkJoin({
      shop: this.getShopStats(),
      delivery: this.getDeliveryStats(),
      category: this.getCategoryStats(),
      product: this.getProductStats(),
      order: this.getOrderStats()
    });
  }
getOrderStatusCounts(): Observable<{ [status: string]: number }> {
  console.log("order Status count ..... ")
  return this.http.get<{ message: any; response: { [status: string]: number } }>(
    'http://localhost:8081/shop/countOrderStatus'
  ).pipe(
    map(res => res.response)
  );
}

getMonthlyRevenue(): Observable<any> {
  return this.http.get<any>('http://localhost:8081/shop/monthly-revenue');
}
}
