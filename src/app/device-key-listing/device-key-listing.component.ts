import { Component, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatDividerModule } from '@angular/material/divider';
import { MatIconModule } from '@angular/material/icon';
import { MatListModule } from '@angular/material/list';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatToolbarModule } from '@angular/material/toolbar';
import { TranslocoDirective } from '@jsverse/transloco';
import { first, Subject } from 'rxjs';
import { LoadingSpinnerComponent } from '../loading-spinner/loading-spinner.component';
import { DeviceKeyDefinition, MediaService } from '../media.service';
import { NoticeService } from '../notice.service';

@Component({
  selector: 'app-device-key-listing',
  standalone: true,
  imports: [CommonModule, RouterModule, MatToolbarModule, MatButtonModule, MatCardModule, MatDividerModule, MatIconModule, MatListModule, TranslocoDirective, LoadingSpinnerComponent],
  templateUrl: './device-key-listing.component.html',
  styleUrl: './device-key-listing.component.css'
})
export class DeviceKeyListingComponent implements OnInit, OnDestroy {

  keys: DeviceKeyDefinition[] = [];
  isLoading: boolean = false;

  private destroy$ = new Subject<void>();

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }

  constructor(private mediaService: MediaService, private noticeService: NoticeService, private router: Router, private _snackBar: MatSnackBar) { }

  ngOnInit() {
    this.refreshData();
  }

  refreshData() {
    this.isLoading = true;
    this.mediaService.listDeviceKeys()
      .pipe(first())
      .subscribe({
        next: data => {
          this.isLoading = false;
          this.keys = data || [];
        },
        error: error => {
          this.isLoading = false;
          this._snackBar.open(error.message, undefined, { duration: 3000 });
        }
      });
  }

  addKey() {
    this.router.navigate(['/a-device-key/new']);
  }

  removeKey(item: DeviceKeyDefinition) {
    if (!confirm(this.noticeService.getMessage('msgs.are_sure_delete_device_key', { 'name': item.name }))) {
      return;
    }

    this.mediaService.removeDeviceKey(item.id)
      .pipe(first())
      .subscribe({
        next: data => {
          if (data && data.message) {
            this._snackBar.open(data.message, undefined, { duration: 3000 });
          }
          this.refreshData();
        },
        error: error => {
          this._snackBar.open(error.message, undefined, { duration: 3000 });
        }
      });
  }

}
