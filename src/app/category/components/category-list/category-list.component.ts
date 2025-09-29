import { ChangeDetectorRef, Component } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CategoryService } from '../../../services/category/category.service';
import { TableConfig } from '../../../shared/components/model/table-config';
import { DynamicTableComponent } from '../../../shared/components/dynamic-table/dynamic-table.component';
import { PopUpComponent } from '../../../shared/components/pop-up/pop-up.component';
import { ComponentRoutes } from '../../../shared/utils/component-routes';

@Component({
  selector: 'app-category-list',
  imports: [DynamicTableComponent,RouterLink ,PopUpComponent],
  templateUrl: './category-list.component.html',
  styleUrl: './category-list.component.css'
})
export class CategoryListComponent {
  constructor(private changeDetection: ChangeDetectorRef,
      private route: ActivatedRoute,
      private cd: ChangeDetectorRef,
      private categoryService : CategoryService,
      ){}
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
         tableContext: 'category'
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
      this.loadDeletedCategory();
    } else {
      this.isDeleted = false;
      this.loadActiveCategory();
    }
  }); 
  }

    loadDeletedCategory(): void {
    this.categoryService.getAllDeletedCategory().subscribe(categories => {
      this.setupTable(categories, true);// true means deleted 
    });
    }

  loadActiveCategory(): void {
    this.categoryService.getAllCategories().subscribe(categories => {
      this.setupTable(categories, false); // false means not deleted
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
    { name: 'image', displayName: 'Image', type: 'image', sortable: false },
    { name: 'categoryName', displayName: 'Name', type: 'text', sortable: true },
    { name: 'categoryDescription', displayName: 'Description', type: 'text' },
  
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
  onDeleteCategory(id: number) {
    console.log('Delete user with ID:', id);
  // Call your service to delete the user
  this.categoryService.deleteCategory(id).subscribe({
    next: () => {

      // Remove user from table data or refresh the list
      this.popMessage = 'Category Deleted Successfully!';
       this.showPop = true;
       console.log('Category deleted 1 === >',  this.showPop);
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

  onSearchCategory(searchText: string ) {
  console.log('Search Text:', searchText , " isDeleted :" , this.isDeleted);
  this.categoryService.getSearchedCategory(searchText,this.isDeleted).subscribe({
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
}
