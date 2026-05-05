import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Note } from '../../../../core/models/note.model';
import { NoteService } from '../../services/note.service';
import { ConfirmDialogComponent } from '../../../../shared/components/confirm-dialog/confirm-dialog.component';

@Component({
  selector: 'app-notes-list',
  templateUrl: './notes-list.component.html',
  styleUrls: ['./notes-list.component.scss']
})
export class NotesListComponent implements OnInit {
  notes: Note[] = [];
  filtered: Note[] = [];
  loading = false;
  searchTerm = '';
  displayedColumns = ['title', 'categoryId', 'userId', 'createdOn', 'updatedOn', 'actions'];

  constructor(
    private noteService: NoteService,
    private router: Router,
    private dialog: MatDialog,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.loading = true;
    this.noteService.getAll(true).subscribe({
      next: data => {
        this.notes = data;
        this.applyFilter();
        this.loading = false;
      },
      error: () => { this.loading = false; }
    });
  }

  applyFilter(): void {
    const term = this.searchTerm.toLowerCase();
    this.filtered = term
      ? this.notes.filter(n => n.title.toLowerCase().includes(term))
      : [...this.notes];
  }

  navigateToNew(): void { this.router.navigate(['/notes/new']); }
  navigateToEdit(id: number): void { this.router.navigate(['/notes', id, 'edit']); }
  navigateToDetail(id: number): void { this.router.navigate(['/notes', id]); }

  confirmDelete(note: Note): void {
    const ref = this.dialog.open(ConfirmDialogComponent, {
      data: { title: 'Delete Note', message: `Delete "${note.title}"? This cannot be undone.` }
    });
    ref.afterClosed().subscribe(confirmed => {
      if (confirmed) this.delete(note.id);
    });
  }

  private delete(id: number): void {
    this.noteService.delete(id).subscribe({
      next: () => {
        this.snackBar.open('Note deleted.', 'Close', { duration: 3000 });
        this.load();
      }
    });
  }
}
