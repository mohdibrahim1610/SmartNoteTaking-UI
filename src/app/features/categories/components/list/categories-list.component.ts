import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Category } from '../../../../core/models/category.model';
import { CategoryService } from '../../services/category.service';
import { ConfirmDialogComponent } from '../../../../shared/components/confirm-dialog/confirm-dialog.component';

@Component({
  selector: 'app-categories-list',
  templateUrl: './categories-list.component.html',
  styleUrls: ['./categories-list.component.scss']
})
export class CategoriesListComponent implements OnInit {
  categories: Category[] = [];
  loading = false;
  displayedColumns = ['name', 'userId', 'createdOn', 'actions'];

  constructor(
    private categoryService: CategoryService,
    private router: Router,
    private dialog: MatDialog,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.loading = true;
    this.categoryService.getAll(true).subscribe({
      next: data => { this.categories = data; this.loading = false; },
      error: () => { this.loading = false; }
    });
  }

  navigateToNew(): void {
    this.router.navigate(['/categories/new']);
  }

  navigateToEdit(id: number): void {
    this.router.navigate(['/categories', id, 'edit']);
  }

  navigateToDetail(id: number): void {
    this.router.navigate(['/categories', id]);
  }

  confirmDelete(category: Category): void {
    const ref = this.dialog.open(ConfirmDialogComponent, {
      data: { title: 'Delete Category', message: `Delete "${category.name}"? This cannot be undone.` }
    });
    ref.afterClosed().subscribe(confirmed => {
      if (confirmed) this.delete(category.id);
    });
  }

  private delete(id: number): void {
    this.categoryService.delete(id).subscribe({
      next: () => {
        this.snackBar.open('Category deleted.', 'Close', { duration: 3000 });
        this.load();
      }
    });
  }
}
