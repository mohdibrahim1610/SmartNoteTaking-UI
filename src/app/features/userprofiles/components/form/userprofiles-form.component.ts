import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Observable } from 'rxjs';
import { MatSnackBar } from '@angular/material/snack-bar';
import { UserprofileService } from '../../services/userprofile.service';

@Component({
  selector: 'app-userprofiles-form',
  templateUrl: './userprofiles-form.component.html',
  styleUrls: ['./userprofiles-form.component.scss']
})
export class UserprofilesFormComponent implements OnInit {
  form!: FormGroup;
  isEditMode = false;
  profileId?: number;
  loading = false;
  submitting = false;

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private userprofileService: UserprofileService,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.form = this.fb.group({
      displayName: ['', Validators.required],
      firstName: ['', Validators.maxLength(50)],
      lastName: ['', Validators.maxLength(50)],
      email: ['', [Validators.required, Validators.email]],
      adObjId: [''],
      profileImageUrl: ['']
    });

    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isEditMode = true;
      this.profileId = +id;
      this.loading = true;
      this.userprofileService.getById(this.profileId).subscribe({
        next: profile => { this.form.patchValue(profile); this.loading = false; },
        error: () => { this.loading = false; }
      });
    }
  }

  submit(): void {
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }
    this.submitting = true;
    const dto = this.form.getRawValue();

    const request$: Observable<unknown> = this.isEditMode
      ? this.userprofileService.update(this.profileId!, dto)
      : this.userprofileService.create(dto);

    request$.subscribe({
      next: () => {
        this.snackBar.open(`Profile ${this.isEditMode ? 'updated' : 'created'}.`, 'Close', { duration: 3000 });
        this.router.navigate(['/userprofiles']);
      },
      error: () => { this.submitting = false; }
    });
  }

  cancel(): void { this.router.navigate(['/userprofiles']); }

  get displayNameCtrl() { return this.form.get('displayName'); }
  get emailCtrl() { return this.form.get('email'); }
  get firstNameCtrl() { return this.form.get('firstName'); }
  get lastNameCtrl() { return this.form.get('lastName'); }
}
