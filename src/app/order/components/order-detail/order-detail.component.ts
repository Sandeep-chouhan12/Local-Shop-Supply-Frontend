import { Component } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { OrderService } from '../../../services/order/order.service';
import { FormsModule } from '@angular/forms';
import { CommonModule, Location } from '@angular/common';
import { ComponentRoutes } from '../../../shared/utils/component-routes';
import { PopUpComponent } from '../../../shared/components/pop-up/pop-up.component';
import { jwtDecode } from 'jwt-decode';
interface DecodedToken {
  userRole: string;
  // other fields like email, exp, etc.
}

@Component({
  selector: 'app-order-detail',
  imports: [FormsModule,CommonModule,RouterLink,PopUpComponent],
  templateUrl: './order-detail.component.html',
  styleUrl: './order-detail.component.css'
})
export class OrderDetailComponent {
constructor(private route: ActivatedRoute,private location: Location ,private orderService: OrderService) {}
order: any = null;
currentUserRole: string = '';
  readonly routes = ComponentRoutes;
ngOnInit() {

   const token = localStorage.getItem('accessToken');
            if (token) {
              console.log("jwt decode run ====== > " )
              try {
                const decoded = jwtDecode<DecodedToken>(token);
                this.currentUserRole = decoded.userRole;
                console.log('User Role ===== > :', this.currentUserRole);
              } catch  (error) {
                console.error('Invalid token:', error);
              }
            }
  const id = this.route.snapshot.paramMap.get('id');
  console.log("======= id > "+id)
  this.orderService.getOrderById(id).subscribe(data => {
    this.order = data;
    console.log('Order Detail Data:', this.order );

  });
  }
  parseLocalDateTime(arr: any): Date | null {
  if (!Array.isArray(arr) || arr.length < 6) return null;

  const [year, month, day, hour, minute, second, nano = 0] = arr;

  return new Date(
    year,
    month - 1, // JavaScript Date months are 0-based
    day,
    hour,
    minute,
    second,
    Math.floor(nano / 1_000_000) // nanoseconds → milliseconds
  );
}

errorMessage ='';
showPopup = false;
popMessage = '';

assignDeliveryPerson(): void {
    console.log('Assign Delivery Person clicked' + this.order.orderId);
 
    this.orderService.assignOrderToDeliveryPerson(this.order.orderId).subscribe({
      next: () => {
        this.order.orderStatus = "ASSIGNED";
        this.order.statusFinalized = true;
        this.order = { ...this.order};
        this.popMessage = 'Order assigned Successfully!';
        this.showPopup = true;
      },
      error: (err) => {
        console.error('Error adding category:', err);
        // Optionally handle error state or show an error popup
         if (err.error?.message) {
        this.errorMessage = err.error.message;
        this.showPopup = true;
        this.popMessage = this.errorMessage;
        console.error('Error message from server:', this.showPopup ,this.popMessage);
      } else {
        this.errorMessage = 'An unexpected error occurred. Please try again.';
      }
    }
    });
  }
goBack(): void {
    this.location.back(); // Navigates to the previous page in history
  }
}
