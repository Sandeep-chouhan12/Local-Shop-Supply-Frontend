import { ChangeDetectorRef, Component } from '@angular/core';
import { TableConfig } from '../../../shared/components/model/table-config';
import { ProductService } from '../../../services/product/product.service';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { DynamicTableComponent } from '../../../shared/components/dynamic-table/dynamic-table.component';
import { PopUpComponent } from '../../../shared/components/pop-up/pop-up.component';
import { ComponentRoutes } from '../../../shared/utils/component-routes';
@Component({
  selector: 'app-product-list',
  imports: [DynamicTableComponent,PopUpComponent,RouterLink],
  templateUrl: './product-list.component.html',
  styleUrl: './product-list.component.css'
})
export class ProductListComponent {
 constructor(private changeDetection: ChangeDetectorRef,
      private route: ActivatedRoute,
      private cd: ChangeDetectorRef,
      private productService : ProductService){}
 
 readonly routes = ComponentRoutes;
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
      tableContext: 'product'
    };

isDeletedView: boolean = false;
isDeleted: boolean = false;
  ngOnInit(): void {

    this.route.paramMap.subscribe(params => {
    const status = params.get('status');
    this.isDeletedView = status === 'deleted';
    console.log('ProductListComponent - isDeletedView:', this.isDeletedView);

    if (this.isDeletedView) {
      this.isDeleted = true;
      this.loadDeletedProducts();
    } else {
      this.isDeleted = false;
      this.loadActiveProducts();
    }
  }); 
  }

    loadActiveProducts(): void {
    this.productService.getAllProducts().subscribe(products => {
      this.setupTable(products, false); // false means not deleted
    });
  }

  loadDeletedProducts(): void {
    this.productService.getDeletedProducts().subscribe(products => {
      this.setupTable(products, true); // true means deleted
    });
  }

 setupTable(products: any[], isDeleted: boolean): void {
    this.agencyTableConfig = {
      ...this.agencyTableConfig,
      data: products,
      columns: this.buildColumns(isDeleted),
      actions: isDeleted ? [] : [/* your normal actions here */]
    };
    console.log(" ==== > " +JSON.stringify( this.agencyTableConfig.data[0]));
    this.cd.detectChanges();
  }

   
buildColumns(isDeleted: boolean): TableConfig['columns'] {
 return [
  { name: 'productImage', displayName: 'Image', type: 'image', sortable: false },
  { name: 'productName', displayName: 'Name', type: 'text', sortable: true },
  { name: 'price', displayName: 'Price', type: 'text', sortable: true },
  { name: 'stockQuantity', displayName: 'Stock', type: 'text', sortable: true },
  { name: 'status', displayName: 'Status', type: 'status', sortable: true },
  {
    name: 'update',
    displayName: 'Edit',
    type: 'update',
    disabled: isDeleted
  },
  {
    name: 'action',
    displayName: 'Action',
    type: 'action',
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

 showPop = false;
  popMessage = '';
  onDeleteProduct(id: number) {
    console.log('Delete product with ID:', id);
  // Call your service to delete the user
  this.productService.deleteProduct(id).subscribe({
    next: () => {

      // Remove user from table data or refresh the list
      this.popMessage = 'Product Deleted Successfully!';
       this.showPop = true;
       console.log('Product deleted 1 === >',  this.showPop);
      this.agencyTableConfig.data = this.agencyTableConfig.data.filter((u: any) => u.id !== id);
      this.refreshTable();
      
    },
    error: (err) =>
      { 
        console.error('Error deleting user:')
        alert(err.error.message)
      }
  });
  }

  onSearchProduct(searchText: string ) {
  console.log('Search Text:', searchText , " isDeleted :" , this.isDeleted);
  this.productService.getSearchedProducts(searchText,this.isDeleted).subscribe({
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

onFilterProducts(filterRequest: {
  search?: string | null;
  Discount?: boolean | null;
  brand?: string | null;
  minPrice?: number | null;
  maxPrice?: number | null;
  minStock?: number | null;
  maxStock?: number | null;
  availability?: string | null;
})  {
  console.log('Filtered Text 1234 = > :', filterRequest , this.isDeleted);
  this.productService.getFilteredProducts(filterRequest,this.isDeleted).subscribe({
  next: (data) => {
    console.log('filtered DeliveryPersons:', data);
    this.agencyTableConfig = {
      ...this.agencyTableConfig,
      data: data
    };
    this.cd.detectChanges();
  },
  error: (err) => {
  console.error('Error fetching filtered DeliveryPersons:', err);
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
