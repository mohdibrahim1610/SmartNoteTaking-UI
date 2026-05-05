import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Observable } from 'rxjs';
import { MatSnackBar } from '@angular/material/snack-bar';
import { NoteService } from '../../services/note.service';
import { CategoryService } from '../../../categories/services/category.service';
import { Category } from '../../../../core/models/category.model';

@Component({
  selector: 'app-notes-form',
  templateUrl: './notes-form.component.html',
  styleUrls: ['./notes-form.component.scss']
})
export class NotesFormComponent implements OnInit {
  form!: FormGroup;
  isEditMode = false;
  noteId?: number;
  loading = false;
  submitting = false;
  categories: Category[] = [];

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private noteService: NoteService,
    private categoryService: CategoryService,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.form = this.fb.group({
      title: ['', [Validators.required, Validators.maxLength(100)]],
      content: [''],
      categoryId: [null, Validators.required],
      userId: [null, [Validators.required, Validators.min(1)]]
    });

    this.categoryService.getAll().subscribe({
      next: cats => { this.categories = cats; }
    });

    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isEditMode = true;
      this.noteId = +id;
      this.loading = true;
      this.noteService.getById(this.noteId).subscribe({
        next: note => { this.form.patchValue(note); this.loading = false; },
        error: () => { this.loading = false; }
      });
    }
  }

  submit(): void {
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }
    this.submitting = true;
    const dto = this.form.getRawValue();

    const request$: Observable<unknown> = this.isEditMode
      ? this.noteService.update(this.noteId!, dto)
      : this.noteService.create(dto);

    request$.subscribe({
      next: () => {
        this.snackBar.open(`Note ${this.isEditMode ? 'updated' : 'created'}.`, 'Close', { duration: 3000 });
        this.router.navigate(['/notes']);
      },
      error: () => { this.submitting = false; }
    });
  }

  cancel(): void { this.router.navigate(['/notes']); }

  get titleCtrl() { return this.form.get('title'); }
  get categoryIdCtrl() { return this.form.get('categoryId'); }
  get userIdCtrl() { return this.form.get('userId'); }
}
