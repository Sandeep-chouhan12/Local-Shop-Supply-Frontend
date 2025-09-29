import {
  AfterViewInit,
  ChangeDetectorRef,
  Component,
  ElementRef,
  Inject,
  OnInit,
  PLATFORM_ID,
  ViewChild,
} from '@angular/core';
import { AddUserComponent } from '../add-user/add-user.component';
import { ActivatedRoute, Data, RouterLink } from '@angular/router';
import { TableConfig } from '../../../shared/components/model/table-config';
import { DynamicTableComponent } from '../../../shared/components/dynamic-table/dynamic-table.component';
import { DeliveryAddress, UserService } from '../../../services/shop/shop.service';
import { DomSanitizer } from '@angular/platform-browser';
import { isPlatformBrowser } from '@angular/common';
import { PopUpComponent } from "../../../shared/components/pop-up/pop-up.component";
import { MatPaginator } from '@angular/material/paginator';
@Component({
  selector: 'app-user-list',
  imports: [DynamicTableComponent, PopUpComponent],
  templateUrl: './user-list.component.html',
  styleUrl: './user-list.component.css'
})
export class UserListComponent implements OnInit, AfterViewInit {
pageSize: number = 10;
totalElements: number = 0;
pageIndex: number = 0;
onPageChange(event:any) {
  this.pageSize = event.pageSize;
  this.pageIndex = event.pageIndex;
  console.log('Page changed:', this.pageIndex, this.pageSize);
  this.loadActiveUsers() ;
}
  constructor(private changeDetection: ChangeDetectorRef,
    private userService: UserService,
    private cd: ChangeDetectorRef,
    private sanitizer: DomSanitizer,
    private route: ActivatedRoute,
    @Inject(PLATFORM_ID) private platformId: any
  ) {

  }

  ngAfterViewInit(): void {
    setTimeout(() => {
      this.changeDetection.detectChanges();

    }, 200);
  }

  agencyTableConfig: TableConfig = {
    columns:[

    ],
    // columns: [
    //    { name: 'profileImage', displayName: 'Profile', type: 'image', sortable: true },
    //   { name: 'shopName', displayName: 'Shop Name', type: 'text', sortable: true },
    //   { name: 'name', displayName: 'Owner Name', type: 'text', sortable: true },
    //   { name: 'mobile', displayName: 'Mobile', type: 'text' },
    //   { name: 'email', displayName: 'Email', type: 'text' },
    //   { name: 'businessLicenseNumber', displayName: 'License No.', type: 'text' },
    //   {
    //     name: 'address',
    //     displayName: 'Delivery Addresses',
    //     type: 'html',
    //     getValue: (row: any) => this.getAddressHtml(row),
    //   },
    //   {
    //     name: 'isVerified',
    //     displayName: 'Status',
    //     type: 'status',
    //     disabled: isDeleted
    //   },
    //   {
    //     name: 'isBlocked',
    //     displayName: 'isActive',
    //     type: 'toggle',
    //   },
       
    //   { name: 'action', displayName: 'Action', type: 'action' }
    // ],
    data: [],
    actions: [ 'delete'],
    tableContext: 'shop'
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
      this.loadDeletedUsers();
    } else {
      this.isDeleted = false;
      this.loadActiveUsers();
    }
  }); 
  }

   loadActiveUsers(): void {
    this.userService.getAllUsers(this.pageIndex, this.pageSize).subscribe(users => {
      this.totalElements = users.response.totalElements;
      console.log('Total Elements:', this.totalElements);
       this.agencyTableConfig = {
      ...this.agencyTableConfig,
      data: users.response.content,
      columns: this.buildColumns(false),
      actions: false ? [] : [/* your normal actions here */]
    };
      // this.setupTable(users.response.content, false);
      console.log('Active Users:', users);
    });
  }

  loadDeletedUsers(): void {
    this.userService.getDeletedShops().subscribe(users => {
      this.setupTable(users, true); // true means deleted
    });
  }

  setupTable(users: any[], isDeleted: boolean): void {
    console.log('Users:', users);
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
    { name: 'profileImage', displayName: 'Profile', type: 'image', sortable: true },
    { name: 'shopName', displayName: 'Shop Name', type: 'text', sortable: true },
    // { name: 'name', displayName: 'Owner Name', type: 'text', sortable: true },
    { name: 'mobile', displayName: 'Mobile', type: 'text' },
    { name: 'email', displayName: 'Email', type: 'text' },
    // { name: 'businessLicenseNumber', displayName: 'License No.', type: 'text' },
    // {
    //   name: 'address',
    //   displayName: 'Delivery Addresses',
    //   type: 'html',
    //   getValue: (row: any) => this.getAddressHtml(row),
    // },
    {
      name: 'isVerified',
      displayName: 'Status',
      type: 'status',
      disabled: isDeleted
    },
    {
      name: 'isBlocked',
      displayName: 'isBlocked',
      type: 'toggle',
      disabled: isDeleted
    },
  
    { name: 'action', displayName: 'Action', type: 'action' , disabled: isDeleted}
    
  ];
}

  getAddressHtml(row: any): any {
    if (!row.showAddresses) {
      return this.sanitizer.bypassSecurityTrustHtml(`
        <button class="btn btn-sm btn-primary toggle-address"  style="background-color: #4B42C6; color: white; border: none;" data-row-id="${row.id}">👁️ View Address</button>
      `);
    }

    if (!row.address || row.address.length === 0) {
      return this.sanitizer.bypassSecurityTrustHtml('N/A');
    }

    const addressList = row.address.map((addr: any, i: number) => `
      <div style="margin-bottom: 10px; line-height: 1.5; border-bottom: 1px solid #ccc; padding-bottom: 10px;">
        <strong>Address ${i + 1}</strong><br>
        <b>Contact:</b> ${addr.contactPerson} (${addr.contactNumber})<br>
        <b>Location:</b> ${addr.address}, ${addr.city}, ${addr.state} - ${addr.postalCode}<br>
        <b>Country:</b> ${addr.country}<br>
        <b>Landmark:</b> ${addr.landmark || 'N/A'}<br>
        <b>Type:</b> ${addr.addressType}<br>
        <b>Default:</b> ${addr.isDefault ? 'Yes' : 'No'}
      </div>
    `).join('');

    const closeBtn = `<button class="btn btn-sm btn-danger close-address" data-row-id="${row.id}">❌ Close</button>`;

    return this.sanitizer.bypassSecurityTrustHtml(addressList + closeBtn);
  }

  ngAfterViewChecked(): void {
    document.querySelectorAll('.toggle-address').forEach((btn) => {
      btn.removeEventListener('click', this.toggleClick);
      btn.addEventListener('click', this.toggleClick.bind(this));
    });

    document.querySelectorAll('.close-address').forEach((btn) => {
      btn.removeEventListener('click', this.closeClick);
      btn.addEventListener('click', this.closeClick.bind(this));
    });
  }

  toggleClick(event: any): void {
    const rowId = event.target.getAttribute('data-row-id');
    const row = this.agencyTableConfig.data.find((r) => r.id == rowId);
    if (row) {
      row.showAddresses = true;
      this.refreshTable();
    }
  }

  closeClick(event: any): void {
    const rowId = event.target.getAttribute('data-row-id');
    const row = this.agencyTableConfig.data.find((r) => r.id == rowId);
    if (row) {
      row.showAddresses = false;
      this.refreshTable();
    }
  }

  refreshTable(): void {
    this.agencyTableConfig = {
      ...this.agencyTableConfig,
      data: [...this.agencyTableConfig.data], // trigger change detection
    };
    this.cd.detectChanges();
  }
  showPop = false;
  popMessage = '';
  updateShopStatus(user: any, status: string) {
    console.log('User status updated 1 === >', user.id);

    this.userService.updateShopStatus(user.id, status).subscribe({
      next: () => {
        user.isVerified = status;
        user.statusFinalized = true;
      
        if (status === 'VERIFIED') {
          this.popMessage = 'User Verified Successfully!';
        } else if (status === 'REJECTED') {
          this.popMessage = 'User Rejected Successfully!';
        }
        this.showPop = true;

        this.agencyTableConfig = {
          ...this.agencyTableConfig,
          data: [...this.agencyTableConfig.data], // trigger change detection
        };
      },
      error: (err: any) => {
        console.error('Error updating shop status:', err)
        alert(err.error.message)
      }
    });
  }
  
  updateShopBlockStatus(userId: number, isBlocked: boolean) {

    console.log('User block status updated 1 === >', userId, isBlocked);
    // Call your service here
    this.userService.updateShopBlockStatus(userId, isBlocked).subscribe({
      next: () => {
        
        if (isBlocked) {
          this.popMessage = 'User Blocked Successfully!';
        } else {
          this.popMessage = 'User unBlocked Successfully!';
        }
        this.showPop = true;
        // Optionally update the UI or show a message
        const user = this.agencyTableConfig.data.find((u: any) => u.id === userId);
        if (user) user.isBlocked = isBlocked; // or whatever your toggle field is
       
        this.refreshTable();
      },
      error: (err :any) => {
        console.error('Toggle update failed', err)
        alert(err.error.message)
      }
    });
  }

getSearchedShops(searchText: string) {
  console.log('Search Text:', searchText , " isDeleted :" ,  this.isDeleted);
  this.userService.getSearchedShops(searchText, this.isDeleted).subscribe({
  next: (data) => {
    console.log('Searched Users:', data);
    this.agencyTableConfig = {
      ...this.agencyTableConfig,
      data: data
    };
    this.cd.detectChanges();
  },
  error: (err) => {
  console.error('Error fetching searched shops:', err);
      // Set data to empty array on error
      this.agencyTableConfig = {
        ...this.agencyTableConfig,
        data: []
      };
      this.cd.detectChanges();
    }
});
}
getFilteredShops(isBlocked: string | null, status: string | null) {
  console.log('Filtered Text:', isBlocked, status ,this.isDeleted);
  this.userService.getFilteredShops(isBlocked, status ,this.isDeleted).subscribe({
  next: (data) => {
    console.log('Searched Users:', data);
    this.agencyTableConfig = {
      ...this.agencyTableConfig,
      data: data
    };
    this.cd.detectChanges();
  },
  error: (err) => {
  console.error('Error fetching searched shops:', err);
      // Set data to empty array on error
      this.agencyTableConfig = {
        ...this.agencyTableConfig,
        data: []
      };
      this.cd.detectChanges();
    }
});
}

deleteUser(userId: number) {
  // Call your service to delete the user
  this.userService.deleteUser(userId).subscribe({
    next: () => {

      // Remove user from table data or refresh the list
      this.popMessage = 'User Deleted Successfully!';
       this.showPop = true;
       console.log('User deleted 1 === >',  this.showPop);
      this.agencyTableConfig.data = this.agencyTableConfig.data.filter((u: any) => u.id !== userId);
      this.refreshTable();
      
    },
    error: (err) =>
      { 
        console.error('Error deleting user:')
        alert(err.error.message)
      }
  });
}
}
// Remove the following unused/erroneous functions
function ngAfterViewInit() {
  throw new Error('Function not implemented.');
}

function updateShopBlockStatus(userId: any, number: any, value: any, string: any) {
  throw new Error('Function not implemented.');
}
