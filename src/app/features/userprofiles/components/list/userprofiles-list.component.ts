import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { UserProfile } from '../../../../core/models/userprofile.model';
import { UserprofileService } from '../../services/userprofile.service';
import { ConfirmDialogComponent } from '../../../../shared/components/confirm-dialog/confirm-dialog.component';

@Component({
  selector: 'app-userprofiles-list',
  templateUrl: './userprofiles-list.component.html',
  styleUrls: ['./userprofiles-list.component.scss']
})
export class UserprofilesListComponent implements OnInit {
  profiles: UserProfile[] = [];
  loading = false;
  displayedColumns = ['displayName', 'email', 'createdOn', 'actions'];

  constructor(
    private userprofileService: UserprofileService,
    private router: Router,
    private dialog: MatDialog,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void { this.load(); }

  load(): void {
    this.loading = true;
    this.userprofileService.getAll(true).subscribe({
      next: data => { this.profiles = data; this.loading = false; },
      error: () => { this.loading = false; }
    });
  }

  navigateToNew(): void { this.router.navigate(['/userprofiles/new']); }
  navigateToEdit(id: number): void { this.router.navigate(['/userprofiles', id, 'edit']); }
  navigateToDetail(id: number): void { this.router.navigate(['/userprofiles', id]); }

  confirmDelete(profile: UserProfile): void {
    const ref = this.dialog.open(ConfirmDialogComponent, {
      data: { title: 'Delete Profile', message: `Delete "${profile.displayName}"? This cannot be undone.` }
    });
    ref.afterClosed().subscribe(confirmed => {
      if (confirmed) this.delete(profile.userId);
    });
  }

  private delete(id: number): void {
    this.userprofileService.delete(id).subscribe({
      next: () => {
        this.snackBar.open('Profile deleted.', 'Close', { duration: 3000 });
        this.load();
      }
    });
  }
}
