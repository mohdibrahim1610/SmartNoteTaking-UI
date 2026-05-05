import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Observable } from 'rxjs';
import { MatSnackBar } from '@angular/material/snack-bar';
import { CategoryService } from '../../services/category.service';

@Component({
  selector: 'app-categories-form',
  templateUrl: './categories-form.component.html',
  styleUrls: ['./categories-form.component.scss']
})
export class CategoriesFormComponent implements OnInit {
  form!: FormGroup;
  isEditMode = false;
  categoryId?: number;
  loading = false;
  submitting = false;

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private categoryService: CategoryService,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.form = this.fb.group({
      name: ['', [Validators.required, Validators.maxLength(50)]],
      userId: [null, [Validators.required, Validators.min(1)]]
    });

    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isEditMode = true;
      this.categoryId = +id;
      this.loading = true;
      this.categoryService.getById(this.categoryId).subscribe({
        next: cat => { this.form.patchValue(cat); this.loading = false; },
        error: () => { this.loading = false; }
      });
    }
  }

  submit(): void {
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }
    this.submitting = true;
    const dto = this.form.getRawValue();

    const request$: Observable<unknown> = this.isEditMode
      ? this.categoryService.update(this.categoryId!, dto)
      : this.categoryService.create(dto);

    request$.subscribe({
      next: (response: any) => {
        this.snackBar.open(`Category ${this.isEditMode ? 'updated' : 'created'}.`, 'Close', { duration: 3000 });
        this.router.navigate(['/categories']);
        this.submitting = false;
      },
      error: () => { this.submitting = false; }
    });
  }

  cancel(): void {
    this.router.navigate(['/categories']);
  }

  get nameCtrl() { return this.form.get('name'); }
  get userIdCtrl() { return this.form.get('userId'); }
}
