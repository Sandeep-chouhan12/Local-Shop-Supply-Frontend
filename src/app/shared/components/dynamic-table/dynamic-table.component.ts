import {
  AfterViewInit,
  ChangeDetectorRef,
  Component,
  ElementRef,
  EventEmitter,
  HostListener,
  inject,
  Input,
  OnChanges,
  OnInit,
  Output,
  SimpleChanges,
  ViewChild,
} from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { SortDirection } from '@angular/material/sort';
import { merge, Observable, of as observableOf } from 'rxjs';
import { catchError, map, startWith, switchMap } from 'rxjs/operators';
import { MatTableModule } from '@angular/material/table';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { CommonModule, DatePipe, Location, NgClass } from '@angular/common';
import { MatInputModule } from '@angular/material/input';
import { MatTableDataSource, } from '@angular/material/table';
import { MatPaginator, MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { SelectionModel } from '@angular/cdk/collections';
import { TableConfig } from '../model/table-config';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
// import { AnyCnameRecord } from 'dns';
import { MatMenuModule } from '@angular/material/menu';
import { RoleListComponent } from '../../../manage-roles/components/role-list/role-list.component';
// import { log } from 'console';
import { ActivatedRoute, Route, Router, RouterLink } from '@angular/router';
import { ComponentRoutes } from '../../utils/component-routes';
import {
  MatSlideToggleModule,
} from '@angular/material/slide-toggle';
import { UserListComponent } from '../../../user/components/user-list/user-list.component';
import { BlockReasonDialogComponent } from '../block-reason-dialog/block-reason-dialog.component';
import { MatDialog } from '@angular/material/dialog';
import { CancelReasonDialogComponent } from '../cancel-reason-dialog/cancel-reason-dialog.component';
import { jwtDecode } from 'jwt-decode';

interface DecodedToken {
  userRole: string;
  // other fields like email, exp, etc.
}

@Component({
  selector: 'app-dynamic-table',
  standalone: true,
  imports: [
    MatTableModule,
    MatPaginatorModule,
    MatSortModule,
    MatFormFieldModule,
    MatSelectModule,
    MatInputModule,
    RouterLink,
    // MatCheckboxModule,
    MatButtonModule,
    FormsModule,
    MatMenuModule,
    NgClass,
    MatSlideToggleModule,
    ReactiveFormsModule,
    CommonModule,

  ],
  templateUrl: './dynamic-table.component.html',
  styleUrls: ['./dynamic-table.component.scss'],
})
export class DynamicTableComponent implements AfterViewInit, OnChanges, OnInit {
  @Output() pageEvent = new EventEmitter<{ pageSize: number; pageIndex: number }>();
 

  componentRoutes = ComponentRoutes;
  showFilters: boolean = false;
  currentUserRole: string = '';

  @Input() pageSize: number = 10;
   @Input() totalElements: number = 0;
  @Input() pageIndex: number = 0;
  constructor(private dialog: MatDialog, private location: Location, private router: Router) { }

  toggleDropdown() {
    throw new Error('Method not implemented.');
  }
  // @Input() userListComponent!: UserListComponent;
  @Input() config!: TableConfig; // Configuration object
  @Input() isRoleTable!: RoleListComponent;

  @Input() onUpdateShopStatus?: (row: any, newStatus: string) => void;
  @Input() onDeleteShop?: (userId: number) => void;
  @Input() onUpdateShopBlockStatus?: (userId: number, value: boolean) => void;
  @Input() onSearchShops?: (searchText: string) => void;
  @Input() onFilterShops?: (isBlocked: string | null, status: string | null) => void;


  @Input() onUpdateDeliveryPersonStatus?: (row: any, newStatus: string) => void;
  @Input() onDeleteDeliveryPerson?: (userId: number) => void;
  @Input() onUpdateDeliveryPersonBlockStatus?: (userId: number, value: boolean) => void;
  @Input() onSearchDeliveryPersons?: (searchText: string) => void;
  @Input() onFilterDeliveryPersons?: (
    isBlocked: string | null,
    isVerified: string | null,
    isAvailable: string | null,

  ) => void;

  @Input() onDeleteCategory?: (id: number) => void;
  @Input() onSearchCategory?: (searchText: string) => void;

  @Input() onDeleteProduct?: (id: number) => void;
  @Input() onSearchProduct?: (searchText: string) => void;
  @Input() onFilterProducts?: (
    filterRequest: {
      search?: string | null;
      Discount?: boolean | null;
      brand?: string | null;
      minPrice?: number | null;
      maxPrice?: number | null;
      minStock?: number | null;
      maxStock?: number | null;
      availability?: string | null;
    }
  ) => void;

  @Input() onUpdateOrderStatus?: (row: any, newStatus: string, reason: string | null) => void;

  @Input() onFilterOrders?: (

    orderStatus: string | null,
    paymentStatus: string | null,
    deliveryStatus: string | null,

  ) => void;

  dataSource!: MatTableDataSource<any>;
  selection = new SelectionModel<any>(true, []);

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort; // Add MatSort ViewChild
  @ViewChild('filterDropdown', { static: false }) filterDropdownRef!: ElementRef;
  @ViewChild('filterButton', { static: false }) filterButtonRef!: ElementRef;

  displayedColumns: string[] = [];

  ngOnInit(): void {
    const token = localStorage.getItem('accessToken');
    if (token) {
      console.log("jwt decode run ====== > ")
      try {
        const decoded = jwtDecode<DecodedToken>(token);
        this.currentUserRole = decoded.userRole;
        console.log('User Role ===== > :', this.currentUserRole);
      } catch (error) {
        console.error('Invalid token:', error);
      }
    }
    this.dataSource = new MatTableDataSource(this.config.data);
    this.displayedColumns = this.config.columns.map((col) => col.name);
    console.log(' ---------------->>> ', this.dataSource.data)
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['config'] && changes['config'].currentValue) {
      this.dataSource = new MatTableDataSource(this.config.data);
      this.displayedColumns = this.config.columns.map((col) => col.name);
      if (this.paginator) this.dataSource.paginator = this.paginator;
      if (this.sort) this.dataSource.sort = this.sort;

      console.log('Data loaded in ngOnChanges:', this.dataSource.data);
    }
  }

  ngAfterViewInit() {
    console.log(this.isRoleTable);
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort; // Assign MatSort to the dataSource
  }

  onAction(action: string, element: any): void {
    console.log(`${action} clicked for`, element);
  }

  onStatusChange(row: any, newStatus: string) {
    // You can use row.id or whatever unique identifier you have
    console.log(`Updating ${this.config.tableContext} record ID ${row.id} to status: ${newStatus}`);
    const confirmed = window.confirm("Are you sure you want to " + newStatus + " this user?");// Are you sure you want to " ${row.id}  this user?);
    if (!confirmed) {
      return; // Do nothing if user cancels
    }
    switch (this.config.tableContext) {
      case 'shop':
        if (this.onUpdateShopStatus) {
          this.onUpdateShopStatus(row, newStatus);
        }
        // this.userListComponent.updateShopStatus(row, newStatus);
        break;
      case 'deliveryPerson':
        console.log('Delivery person status updated:', row.id, newStatus);
        if (this.onUpdateDeliveryPersonStatus) {
          this.onUpdateDeliveryPersonStatus(row, newStatus);
        }
        break;
      default:
        console.warn('Unknown context:', this.config.tableContext);
    }
  }

  onToggleChange(userId: number, value: boolean, field: string) {
    //  const dialogRef = this.dialog.open(BlockReasonDialogComponent, {
    //     data: { isBlocked: value }
    //   });
    console.log('feild === >', field);
    switch (this.config.tableContext) {
      case 'shop':
        console.log('User block status updated 1 === >', userId, value, field);
        if (this.onUpdateShopBlockStatus) {
          this.onUpdateShopBlockStatus(userId, value);
        }

        // this.userListComponent.updateShopBlockStatus(userId, value);
        break;
      case 'deliveryPerson':
        console.log('feild deliveryPerson === >', field);
        if (this.onUpdateDeliveryPersonBlockStatus) {
          this.onUpdateDeliveryPersonBlockStatus(userId, value);
        }
        break;
      default:
        console.warn('Unknown context:', this.config.tableContext);
    }
  }

  onDeleteUser(id: number) {
    const confirmed = window.confirm('Are you sure you want to delete this user?');
    if (!confirmed) {
      return; // Do nothing if user cancels
    }
    switch (this.config.tableContext) {
      case 'shop':
        console.log('User delete status updated 1 === >', id);
        if (this.onDeleteShop) {
          this.onDeleteShop(id);
        }
        // this.userListComponent.deleteUser(userId);
        break;
      case 'deliveryPerson':
        console.log('User delete status updated 1 === >', id);
        if (this.onDeleteDeliveryPerson) {
          this.onDeleteDeliveryPerson(id);
        }
        break;
      case 'category':
        console.log('category delete status updated 1 === >', id);
        if (this.onDeleteCategory) {
          this.onDeleteCategory(id);
        }
        break;
      case 'product':
        console.log('product delete status updated 1 === >', id);
        if (this.onDeleteProduct) {
          this.onDeleteProduct(id);
        }
        break;
      default:
        console.warn('Unknown context:', this.config.tableContext);
    }
  }

  searchText: string = '';
  selectedStatus: string = '';

  applySearch() {
    console.log('Search Text 12:', this.searchText, "+++ ", this.config.tableContext);

    switch (this.config.tableContext) {

      case 'shop':
        if (this.onSearchShops) {
          this.onSearchShops(this.searchText);
        }
        // this.userListComponent.getSearchedShops(this.searchText);
        break;
      case 'deliveryPerson':
        if (this.onSearchDeliveryPersons) {
          this.onSearchDeliveryPersons(this.searchText);
        }
        break;
      case 'category':
        if (this.onSearchCategory) {
          this.onSearchCategory(this.searchText);
        }
        break;
      case 'product':
        if (this.onSearchProduct) {
          this.onSearchProduct(this.searchText);
        }
        break;

      default:
        console.warn('Unknown context:', this.config.tableContext);
    }
  }

  showFilterDropdown = false;

  filters = {
    search: null,
    status: null,
    isActive: null,
    isAvailable: null,
    Discount: null,
    brand: '',
    minPrice: null,
    maxPrice: null,
    minStock: null,
    maxStock: null,
    availability: null,
    orderStatus: null,
    paymentStatus: null,
    deliveryStatus: null
  };


  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent): void {
    const clickedInsideDropdown = this.filterDropdownRef?.nativeElement.contains(event.target);
    const clickedFilterButton = this.filterButtonRef?.nativeElement.contains(event.target);
    if (!clickedInsideDropdown && !clickedFilterButton) {
      this.showFilterDropdown = false;
    }
  }

  toggleFilterDropdown() {
    setTimeout(() => {
      this.showFilterDropdown = !this.showFilterDropdown;
    });
  }

  clearFilters() {
    this.filters = {
      search: null,
      status: null,
      isActive: null,
      isAvailable: null,
      Discount: null,
      brand: '',
      minPrice: null,
      maxPrice: null,
      minStock: null,
      maxStock: null,
      availability: null,
      orderStatus: null,
      paymentStatus: null,
      deliveryStatus: null
    };
    this.applyFilters();
  }

  applyFilters() {
    console.log('Filters Called :', this.filters);
    const filterRequest = {
      status: this.filters.status || null,
      isBlocked: this.filters.isActive === null ? null : this.filters.isActive,
      isAvailable: this.filters.isAvailable === null ? null : this.filters.isAvailable

    };
    console.log('Filters Called :', filterRequest);

    switch (this.config.tableContext) {

      case 'shop':
        if (this.onFilterShops) {

          this.onFilterShops(filterRequest.isBlocked, filterRequest.status);
        }
        // this.userListComponent.getFilteredShops(filterRequest.isBlocked, filterRequest.status);
        break;
      case 'deliveryPerson':
        if (this.onFilterDeliveryPersons) {
          this.onFilterDeliveryPersons(filterRequest.isBlocked, filterRequest.status, filterRequest.isAvailable);
        }
        break;

      case 'order':
        const filterRequestForOrder = {
          orderStatus: this.filters.orderStatus || null,
          paymentStatus: this.filters.paymentStatus || null,
          deliveryStatus: this.filters.deliveryStatus || null,

        };
        if (this.onFilterOrders) {
          this.onFilterOrders(filterRequestForOrder.orderStatus, filterRequestForOrder.paymentStatus, filterRequestForOrder.deliveryStatus);
        }
        break;

      case 'product':
        const filterRequestForProduct = {
          Discount: this.filters.Discount,
          search: this.searchText,
          brand: this.filters.brand,
          minPrice: this.filters.minPrice,
          maxPrice: this.filters.maxPrice,
          minStock: this.filters.minStock,
          maxStock: this.filters.maxStock,
          availability: this.filters.availability
        };
        if (this.onFilterProducts) {
          this.onFilterProducts(filterRequestForProduct);
        }
        break;


      default:
        console.warn('Unknown context:', this.config.tableContext);
    }
  }

  onViewOrder(order: any) {
    console.log(order.orderId)
    this.router.navigate([ComponentRoutes.ORDER_DETAIL_BASE_ROUTES, order.orderId]);
  }
  onViewUser(user: any) {
    switch (this.config.tableContext) {

      case 'shop':
        this.router.navigate([ComponentRoutes.USER_DETAILS_BASE_ROUTES, user.id]);
        break;
      case 'deliveryPerson':
        this.router.navigate([ComponentRoutes.DELIVERYPERSONDETAILS_BASE_ROUTES, user.id]);
        break;

      case 'category':
        this.router.navigate([ComponentRoutes.CATEGORIES_DETAIL_BASE_ROUTES, user.id]);
        break;

      case 'product':
        this.router.navigate([ComponentRoutes.PRODUCT_DETAIL_BASE_ROUTES, user.id]);
        break;
      default:
        console.warn('Unknown context:', this.config.tableContext);
    }
  }
  onUpdateUser(user: any) {
    switch (this.config.tableContext) {

      case 'shop':

        break;
      case 'deliveryPerson':
        break;

      case 'category':
        console.log('category update  updated 1 === >', user.id);
        this.router.navigate([ComponentRoutes.UPDATE_CATEGORY_BASE_ROUTES, user.id]);
        break

      case 'product':
        console.log('product update  updated 1 === >', user.id);
        this.router.navigate([ComponentRoutes.UPDATE_PRODUCT_BASE_ROUTES, user.id]);
        break

      default:
        console.warn('Unknown context:', this.config.tableContext);
    }
  }

  checkboxLabel(row?: any): string {
    return `${this.selection.isSelected(row) ? 'deselect' : 'select'} row`;
  }

  getNestedValue(obj: any, path: string): any {
    return path.split('.').reduce((acc, part) => acc && acc[part], obj);
  }

  // getStatusClass(value: string): string {
  //   return 'status-badge status-' + value.toLowerCase().replace(/\s+/g, '_');
  // } 

  getStatusClass(value: string | undefined | null): string {
    if (!value) return 'status-badge status-unknown';
    return 'status-badge status-' + value.toLowerCase().replace(/\s+/g, '_');
  }
  getAllowedOrderStatusOptions(currentStatus: string): string[] {
    let options: string[] = [];
    switch (currentStatus) {
      case 'PLACED':
        options = ['VERIFIED', 'CANCELLED'];
        break;
      case 'VERIFIED':
        options = ['CANCELLED'];
        break;
      case 'ASSIGNED': // Even though you're removing it, we guard against future use
        options = ['CANCELLED'];
        break;
      case 'PICHED_UP':
        options = ['CANCELLED'];
        break;
      case 'CANCELLED':
        options = [];
        break;
      default:
        options = [];
    }



    // Remove the current status if it's accidentally included
    return options.filter(status => status !== currentStatus);
  }

  getDeliveryPersonStatusOptions(currentStatus: string): string[] {
    if (currentStatus === 'ASSIGNED') {
      return ['PICKED_UP'];
    }
    if (currentStatus === 'PICKED_UP') {
      return ['DELIVERED'];
    }
    return [];
  }
  onOrderStatusChange(element: any, newStatus: string, reason: string | null = null): void {
    console.log(`Updating order ID ${element.orderId} to status: ${newStatus}`);
    element.orderStatus = newStatus;
    console.log('Order status updated:', element.orderId, newStatus, reason);
    if (this.onUpdateOrderStatus) {
      this.onUpdateOrderStatus(element, newStatus, reason);
    }
    // Optionally, trigger a backend update
  }

  openCancelReasonDialog(element: any): void {
    const dialogRef = this.dialog.open(CancelReasonDialogComponent, {
      width: '400px',
      disableClose: true
    });

    dialogRef.afterClosed().subscribe(reason => {
      if (reason) {
        // Send cancel status with reason
        this.onOrderStatusChange(element, 'CANCELLED', reason);
      }
    });
  }


  goBack(): void {
    this.location.back(); // Navigates to the previous page in history
  }

  trackByFn(index: number, item: any): any {
    return item.name || index;
  }
  selectedValue: string = '';
  selectedCar: string = '';

  foods: any[] = [
    { value: 'steak-0', viewValue: 'Steak' },
    { value: 'pizza-1', viewValue: 'Pizza' },
    { value: 'tacos-2', viewValue: 'Tacos' },
  ];

  cars: any[] = [
    { value: 'volvo', viewValue: 'Volvo' },
    { value: 'saab', viewValue: 'Saab' },
    { value: 'mercedes', viewValue: 'Mercedes' },
  ];


  private _formBuilder = inject(FormBuilder);

  isChecked = true;
  formGroup = this._formBuilder.group({
    enableWifi: '',
    acceptTerms: ['', Validators.requiredTrue],
  });
 onPageChange(event: PageEvent) {
  console.log('Page changed:', event);
    this.pageEvent.emit({ pageSize: event.pageSize, pageIndex: event.pageIndex })
  }


  alertFormValues(formGroup: FormGroup) {
    alert(JSON.stringify(formGroup.value, null, 2));
  }
}
