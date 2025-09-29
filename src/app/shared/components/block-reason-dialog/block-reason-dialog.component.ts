import { Component, Inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialogRef, MatDialogModule } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';

@Component({
  selector: 'app-block-reason-dialog',
  imports: [MatDialogModule, MatFormFieldModule,FormsModule,MatButtonModule],
  templateUrl: './block-reason-dialog.component.html',
  styleUrl: './block-reason-dialog.component.css'
})

export class BlockReasonDialogComponent {
  reason: string = '';

  constructor(
    public dialogRef: MatDialogRef<BlockReasonDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: { isBlocked: boolean }
  ) {}

  submit() {
    this.dialogRef.close(this.reason);
  }
}
