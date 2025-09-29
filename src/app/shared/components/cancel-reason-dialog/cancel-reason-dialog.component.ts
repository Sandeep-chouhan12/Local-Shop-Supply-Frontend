import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatDialogModule } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';

@Component({
  selector: 'app-cancel-reason-dialog',
  imports: [MatDialogModule, MatFormFieldModule, MatInputModule, CommonModule,
    FormsModule],
  templateUrl: './cancel-reason-dialog.component.html',
  styleUrl: './cancel-reason-dialog.component.css'
})
export class CancelReasonDialogComponent {
 reason: string = '';
}
