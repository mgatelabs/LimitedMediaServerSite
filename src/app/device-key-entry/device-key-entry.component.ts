import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatToolbarModule } from '@angular/material/toolbar';
import { TranslocoDirective } from '@jsverse/transloco';
import { first } from 'rxjs';
import { LoadingSpinnerComponent } from '../loading-spinner/loading-spinner.component';
import { MediaService, NewDeviceKeyResult } from '../media.service';
import { UserDefinition, UserService } from '../user.service';
import { Utility } from '../utility';

@Component({
  selector: 'app-device-key-entry',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule, MatToolbarModule, MatButtonModule, MatCardModule, MatFormFieldModule, MatIconModule, MatInputModule, MatSelectModule, TranslocoDirective, LoadingSpinnerComponent],
  templateUrl: './device-key-entry.component.html',
  styleUrl: './device-key-entry.component.css'
})
export class DeviceKeyEntryComponent implements OnInit {

  users: UserDefinition[] = [];
  userId: number | null = null;
  name: string = '';

  isLoading: boolean = false;
  isSaving: boolean = false;
  createdKey: NewDeviceKeyResult | null = null;

  get canSave(): boolean {
    return this.userId !== null && Utility.isNotBlank(this.name);
  }

  constructor(private mediaService: MediaService, private userService: UserService, private router: Router, private _snackBar: MatSnackBar) { }

  ngOnInit() {
    this.isLoading = true;
    this.userService.listUsers()
      .pipe(first())
      .subscribe({
        next: data => {
          this.isLoading = false;
          this.users = data || [];
        },
        error: error => {
          this.isLoading = false;
          this._snackBar.open(error.message, undefined, { duration: 3000 });
        }
      });
  }

  save() {
    if (this.isSaving || !this.canSave || this.userId === null) return;
    this.isSaving = true;

    this.mediaService.addDeviceKey(this.userId, this.name.trim())
      .pipe(first())
      .subscribe({
        next: data => {
          this.isSaving = false;
          this.createdKey = data;
        },
        error: error => {
          this.isSaving = false;
          this._snackBar.open(error.message, undefined, { duration: 3000 });
        }
      });
  }

  copyKey() {
    if (this.createdKey) {
      navigator.clipboard.writeText(this.createdKey.key);
      this._snackBar.open('Key copied to clipboard', undefined, { duration: 2000 });
    }
  }

  goToList() {
    this.router.navigate(['/a-device-keys']);
  }

}
