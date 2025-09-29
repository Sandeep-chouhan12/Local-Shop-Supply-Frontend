import { ChangeDetectorRef, Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { OrderService } from '../../../services/order/order.service';
import { TableConfig } from '../../../shared/components/model/table-config';
import { DynamicTableComponent } from '../../../shared/components/dynamic-table/dynamic-table.component';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-delivery-partner-orders',
  imports: [DynamicTableComponent,CommonModule,FormsModule],
  templateUrl: './delivery-partner-orders.component.html',
  styleUrl: './delivery-partner-orders.component.css'
})
export class DeliveryPartnerOrdersComponent {
showOtpModal: boolean = false;
enteredOtp: string = '';
selectedOrderForOtp: any = null;

  constructor(private changeDetection: ChangeDetectorRef,
      private route: ActivatedRoute,
      private cd: ChangeDetectorRef,
      private orderService : OrderService){}
 

  ngAfterViewInit(): void {
    setTimeout(() => {
      this.changeDetection.detectChanges();

    }, 200);
  }

  agencyTableConfig: TableConfig = {
        columns:[
    
        ],
     
        data: [],
        actions: [ 'delete'],
        tableContext: 'order'
      };

      
 isDeletedView: boolean = false;
 isDeleted: boolean = false;
  ngOnInit(): void {

    this.route.paramMap.subscribe(params => {
    const status = params.get('status');
    this.isDeletedView = status === 'deleted';
    console.log('UserListComponent - isDeletedView:', this.isDeletedView);

    if (this.isDeletedView) {
      this.isDeleted = true;
      // this.loadDeletedOrders();
    } else {
      this.isDeleted = false;
      this.loadActiveOrders();
    }
  }); 
  }

   loadActiveOrders(): void {
    console.log('Loading active orders for delivery person');
    this.orderService.getAllOrdersOfDeliveryPerson().subscribe(orders => {
      this.setupTable(orders, false); // false means not deleted
    });
  }


  setupTable(users: any[], isDeleted: boolean): void {
    this.agencyTableConfig = {
      ...this.agencyTableConfig,
      data: users,
      columns: this.buildColumns(isDeleted),
      actions: isDeleted ? [] : [/* your normal actions here */]
    };
    console.log(" ==== > " +JSON.stringify( this.agencyTableConfig.data[0]));
    this.cd.detectChanges();
  }


  
buildColumns(isDeleted: boolean): TableConfig['columns'] {
  return [
  { name: 'shop.shopName', displayName: 'Shop', type: 'text', sortable: true },
  { name: 'totalAmount', displayName: 'Total Amount', type: 'text', sortable: true },
  // { name: 'deliverySlot', displayName: 'Slot', type: 'text' },
  // { name: 'deliveryDate', displayName: 'Date Of Delivery', type: 'date' },
  {
    name: 'orderStatus',
    displayName: 'Status',
    type: 'orderStatus',
    disabled: isDeleted
  },
  {
    name: 'paymentStatus',
    displayName: 'PaymentStatus',
    type: 'paymentStatus',
    disabled: isDeleted
  },
  {
    name: 'deliveryStatus',
    displayName: 'DeliveryStatus',
    type: 'paymentStatus',
    disabled: isDeleted
  },
   {
    name: 'viewOrder',
    displayName: 'Action',
    type: 'viewOrder',
    disabled: isDeleted
  }
];
}

refreshTable(): void {
    this.agencyTableConfig = {
      ...this.agencyTableConfig,
      data: [...this.agencyTableConfig.data], // trigger change detection
    };
    this.cd.detectChanges();
  }

errorMessage ='';
showPopup = false;
popMessage = '';
popupType: 'success' | 'error' | null = null;


onUpdateOrderStatus(order: any, status: string, reason: string | null): void {
 console.log('order status updated 0 === >', order.orderId, status, reason);
  if (status === 'DELIVERED') {
    console.log('order status Delivered 1 === >', order.orderId, status, reason);
    this.sendOtpForDelivery(order);
    return;
  }

  this.performStatusUpdate(order, status, reason);
}

sendOtpForDelivery(order: any): void {
  console.log("send otp called  ====== >  ")
  const otpTyp = "DELIVERY_PROOF";
  const emailDto = { orderId : order.shop.email,otpTyp};
  this.orderService.sendOtpToUser(emailDto).subscribe({
    next: (res) => {
      alert('OTP sent to customer successfully.' + res.response.otp);
      this.selectedOrderForOtp = order;
      this.showOtpModal = true; // Show OTP input modal
    },
    error: (err) => {
      console.error('Failed to send OTP:', err);
      this.popMessage = 'Failed to send OTP to customer.';
      this.popupType = 'error';
      this.showPopup = true;
    }
  });
}

verifyOtpAndDeliver(enteredOtp: string): void {
  if (!this.selectedOrderForOtp) return;

  this.orderService.verifyDeliveryOtp(enteredOtp).subscribe({
    next: () => {
      this.performStatusUpdate(this.selectedOrderForOtp, 'DELIVERED', null);
      this.showOtpModal = false;
      this.selectedOrderForOtp = null;
    },
    error: (err) => {
      this.popMessage = err.error?.message || 'OTP verification failed.';
      this.popupType = 'error';
      this.showPopup = true;
    }
  });
}

  performStatusUpdate(order: any, status: string ,reason: string |null): void {
    console.log(' ============================================================= > order status updated 1 === >', order.orderId,reason);

    this.orderService.updateOrderStatus(order.orderId, status ,reason).subscribe({
      next: () => {
        order.orderStatus = status;
        order.statusFinalized = true;
      
        if (status === 'VERIFIED') {
          this.popMessage = 'Order Verified Successfully!';
        } else if (status === 'CANCELLED') {
          this.popMessage = 'Order cancelled Successfully!';
        }else if (status === 'ASSIGNED') {
          this.popMessage = 'Order assigned Successfully!';
        }else if(status === 'DELIVERED'){
          this.popMessage = 'Order delivered Successfully';
        }else if(status === 'PICKED_UP'){
          this.popMessage = 'Order pickedUp Successfully';
        }
        this.showPopup = true;
        this.agencyTableConfig = {
          ...this.agencyTableConfig,
          data: [...this.agencyTableConfig.data], // trigger change detection
        };
        console.log('order status updated 2 === >', this.agencyTableConfig.data[0]);
      },
      error: (err) => {
        console.error('Error adding category:', err);
        // Optionally handle error state or show an error popup
         if (err.error?.message) {
        this.errorMessage = err.error.message;
        this.showPopup = true;
        this.popMessage = this.errorMessage;
         this.popupType = 'error';
        console.error('Error message from server:', this.showPopup);
      } else {
        this.errorMessage = 'An unexpected error occurred. Please try again.';
      }
    }
    });
  }


onFilterOrders(orderStatus: string | null, paymentStatus: string | null,deliveryStatus:string | null) {
  console.log('Filtered Text Delivery Person   --> :', orderStatus, paymentStatus ,deliveryStatus);
  this.orderService.getFilteredOrders(orderStatus, paymentStatus , deliveryStatus).subscribe({
  next: (data) => {
    console.log('filtered orders:', data);
    this.agencyTableConfig = {
      ...this.agencyTableConfig,
      data: data
    };
    this.cd.detectChanges();
  },
  error: (err) => {
  console.error('Error fetching filtered orders:', err);
  alert(err.error.message)
      // Set data to empty array on error
      this.agencyTableConfig = {
        ...this.agencyTableConfig,
        data: []
      };
      this.cd.detectChanges();
    }
});
}
}
