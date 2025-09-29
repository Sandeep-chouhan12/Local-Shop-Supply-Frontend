import { Component, OnInit } from '@angular/core';
import { OrderResponse, OrderService } from '../../../services/order/order.service';
import { CommonModule, Location } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-my-orders',
  imports: [CommonModule, FormsModule],
  templateUrl: './my-orders.component.html',
  styleUrl: './my-orders.component.css'
})
export class MyOrdersComponent implements OnInit {
  orders: OrderResponse[] = [];
  loading = true;
  showReviewModal = false;
  selectedProduct: any = null;

  review = {
    rating: '',
    comment: ''
  };

  constructor(private orderService: OrderService, private location: Location) { }

  ngOnInit(): void {
    this.fetchOrders();
  }

  fetchOrders(): void {
    this.orderService.getMyOrders().subscribe({
      next: (res) => {
        this.orders = res;
        this.loading = false;
        console.log('Fetched orders:', this.orders);
      },
      error: (err) => {
        console.error('Error fetching orders:', err.error.message);
        this.loading = false;
      }
    });
  }

  formatDate(dateStr: string): string {
    return new Date(dateStr).toLocaleDateString();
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

  cancelReason: string = '';
  selectedOrderId: number | null = null;
  showCancelModal: boolean = false;
  status: string = 'CANCELLED';

  openCancelModal(order: any) {
    console.log('Opening cancel modal for order:', order.orderId);
    this.selectedOrderId = order.orderId;
    this.cancelReason = '';
    this.showCancelModal = true;
  }

  closeCancelModal() {
    this.showCancelModal = false;
    this.selectedOrderId = null;
  }

  confirmCancel() {
    if (!this.cancelReason.trim()) {
      alert("Please enter a cancellation reason.");
      return;
    }
    console.log('Cancelling order ID:', this.selectedOrderId, 'with reason:', this.cancelReason, "status : ", this.status);
    // Call backend API to cancel
    this.orderService.updateOrderStatus(this.selectedOrderId!, this.status, this.cancelReason).subscribe({
      next: (data) => {
        alert("Order cancelled successfully.");
        this.fetchOrders(); // refresh list
        this.closeCancelModal();
      },
      error: (err) => {
        alert("Failed to cancel order. : " + err.error.message);
      }
    });
  }


  canCancelOrder(status: string): boolean {
    return ['PLACED', 'VERIFIED'].includes(status);
  }

  openReviewModal(product: any) {
  console.log('Opening review modal for product:', product);
  this.selectedProduct = product;
  this.review = { rating: '', comment: '' };
  this.showReviewModal = true;
}

closeReviewModal() {
  this.showReviewModal = false;
  this.selectedProduct = null;
}

submitReview() {
  if (!this.review.rating || !this.review.comment.trim()) {
    alert("Please provide both rating and comment.");
    return;
  }

  const reviewPayload = {
    productId: this.selectedProduct.productId, // use correct ID property
    rating: Number(this.review.rating),
    comment: this.review.comment.trim()
  };
  // Call API to create review
  this.orderService.createReview(reviewPayload).subscribe({
    next: (res) => {
      this.selectedProduct.reviewSubmitted = true;
      alert("Review submitted successfully!");
      this.closeReviewModal();
      this.review = { rating: '', comment: '' };
    },
    error: (err) => {
      console.error("Error submitting review", err);
      alert("Failed to submit review.");
    }
  });
}

  goBack(): void {
    this.location.back(); // Navigates to the previous page in history
  }

}
