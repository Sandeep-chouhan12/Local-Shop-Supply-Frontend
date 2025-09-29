import { ChangeDetectorRef, Component } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { TableConfig } from '../../../shared/components/model/table-config';
import { DeliveryPersonService } from '../../../services/deliveryPerson/delivery-person.service';
import { DynamicTableComponent } from '../../../shared/components/dynamic-table/dynamic-table.component';
import { PopUpComponent } from '../../../shared/components/pop-up/pop-up.component';

@Component({
  selector: 'app-delivery-person',
  imports: [RouterLink,DynamicTableComponent,PopUpComponent],
  templateUrl: './delivery-person.component.html',
  styleUrl: './delivery-person.component.css'
})
export class DeliveryPersonComponent {
    constructor(private changeDetection: ChangeDetectorRef,
      private route: ActivatedRoute,
      private cd: ChangeDetectorRef,
      private deliveryPersonService : DeliveryPersonService){}
 
 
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
      tableContext: 'deliveryPerson'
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
      this.loadDeletedDeliveryPerson();
    } else {
      this.isDeleted = false;
      this.loadActiveDeliveryPerson();
    }
  }); 
  }

    loadActiveDeliveryPerson(): void {
    this.deliveryPersonService.getAllDeliveryPersons().subscribe(delivryPersons => {
      this.setupTable(delivryPersons, false); // false means not deleted
    });
  }

  loadDeletedDeliveryPerson(): void {
    this.deliveryPersonService.getDeletedDeliveryPersons().subscribe(delivryPersons => {
      this.setupTable(delivryPersons, true); // true means deleted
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
  { name: 'profileImage', displayName: 'Profile', type: 'image', sortable: true },
  { name: 'name', displayName: 'Name', type: 'text', sortable: true },
  { name: 'mobile', displayName: 'Mobile', type: 'text' },
  { name: 'email', displayName: 'Email', type: 'text' },
  { name: 'isAvailable', displayName: 'Availability', type: 'availability', sortable: true },
  {
    name: 'status',
    displayName: 'Verification Status',
    type: 'status',
    disabled: isDeleted
  },
  {
    name: 'isBlock',
    displayName: 'Blocked',
    type: 'toggle',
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
  onUpdateDeliveryPersonStatus(user: any, status: string) {
    console.log('Delivery Person status updated 1 === >', user.id);

    this.deliveryPersonService.updateDeliveryPersonStatus(user.id, status).subscribe({
      next: () => {
        user.status = status;
        user.statusFinalized = true;
      
        if (status === 'VERIFIED') {
          this.popMessage = 'DeliveryPerson Verified Successfully!';
        } else if (status === 'REJECTED') {
          this.popMessage = 'DeliveryPerson Rejected Successfully!';
        }
        this.showPop = true;

        this.agencyTableConfig = {
          ...this.agencyTableConfig,
          data: [...this.agencyTableConfig.data], // trigger change detection
        };
        console.log('Delivery Person status updated 2 === >', this.agencyTableConfig.data[0]);
      },
      error: (err: any) =>{
         console.error('Error updating shop status:', err)
         alert("Error updating shop status : " +err.error.message)
      }
    });
  }

  
  onUpdateDeliveryPersonBlockStatus(userId: number, isBlocked: boolean) {
    console.log('Delivery block status updated 1 === >', userId, isBlocked);
    // Call your service here
    this.deliveryPersonService.updateDeliveryPersonBlockStatus(userId, isBlocked).subscribe({
      next: () => {
        
        if (isBlocked) {
          this.popMessage = 'DeliveryPerson Blocked Successfully!';
        } else {
          this.popMessage = 'DeliveryPerson unBlocked Successfully!';
        }
        this.showPop = true;
        // Optionally update the UI or show a message
        const user = this.agencyTableConfig.data.find((u: any) => u.id === userId);
        if (user) user.isBlock = isBlocked; // or whatever your toggle field is
       
        this.refreshTable();
      },
      error: (err :any) => {
                console.error('Toggle update failed', err)
               alert(err.error.message)
      }
    });
  }
  
  onDeleteDeliveryPerson(id: number) {
  // Call your service to delete the user
  this.deliveryPersonService.deleteDeliveryPerson(id).subscribe({
    next: () => {

      // Remove user from table data or refresh the list
      this.popMessage = 'DeliveryPerson Deleted Successfully!';
       this.showPop = true;
       console.log('DeliveryPerson deleted 1 === >',  this.showPop);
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
onSearchDeliveryPersons(searchText: string ) {
  console.log('Search Text:', searchText , " isDeleted :" , this.isDeleted);
  this.deliveryPersonService.getSearchedDeliveryPersons(searchText,this.isDeleted).subscribe({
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
onFilterDeliveryPersons(isBlocked: string | null, status: string | null,isAvailable:string | null) {
  console.log('Filtered Text:', isBlocked, status ,isAvailable ,this.isDeleted);
  this.deliveryPersonService.getFilteredDeliveryPerson(isBlocked, status , isAvailable ,this.isDeleted).subscribe({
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