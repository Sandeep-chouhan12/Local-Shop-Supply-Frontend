import {
  AfterViewInit,
  ChangeDetectorRef,
  Component,
  inject,
  Input,
  ViewChild,
} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import { SortDirection} from '@angular/material/sort';
import {merge, Observable, of as observableOf} from 'rxjs';
import {catchError, map, startWith, switchMap} from 'rxjs/operators';
import {MatTableModule} from '@angular/material/table';
import {MatProgressSpinnerModule} from '@angular/material/progress-spinner';
import {DatePipe, NgClass} from '@angular/common';
import {MatInputModule} from '@angular/material/input';
import { MatTableDataSource, } from '@angular/material/table';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { SelectionModel } from '@angular/cdk/collections';
import { TableConfig } from '../model/table-config';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
// import { AnyCnameRecord } from 'dns';
import {MatMenuModule} from '@angular/material/menu';
import { RoleListComponent } from '../../../manage-roles/components/role-list/role-list.component';
// import { log } from 'console';
import { RouterLink } from '@angular/router';
import { ComponentRoutes } from '../../utils/component-routes';
import {
  MatSlideToggleModule,
} from '@angular/material/slide-toggle';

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
  ],
  templateUrl: './dynamic-table.component.html',
  styleUrls: ['./dynamic-table.component.scss'],
})
export class DynamicTableComponent implements AfterViewInit {
  componentRoutes=ComponentRoutes;
toggleDropdown() {
throw new Error('Method not implemented.');
}
  @Input() config!: TableConfig; // Configuration object
  @Input() isRoleTable!: RoleListComponent;
  dataSource!: MatTableDataSource<any>;
  selection = new SelectionModel<any>(true, []);

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort; // Add MatSort ViewChild

  displayedColumns: string[] = [];

  ngOnInit(): void {
    this.dataSource = new MatTableDataSource(this.config.data);
    this.displayedColumns = this.config.columns.map((col) => col.name);
  }

  ngAfterViewInit() {
    console.log(this.isRoleTable);
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort; // Assign MatSort to the dataSource
  }

  onAction(action: string, element: any): void {
    console.log(`${action} clicked for`, element);
  }

  checkboxLabel(row?: any): string {
    return `${this.selection.isSelected(row) ? 'deselect' : 'select'} row`;
  }

  trackByFn(index: number, item: any): any {
    return item.name || index;
  }
  selectedValue: string='';
  selectedCar: string='';

 foods: any[] = [
    {value: 'steak-0', viewValue: 'Steak'},
    {value: 'pizza-1', viewValue: 'Pizza'},
    {value: 'tacos-2', viewValue: 'Tacos'},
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

  alertFormValues(formGroup: FormGroup) {
    alert(JSON.stringify(formGroup.value, null, 2));
  }
}
