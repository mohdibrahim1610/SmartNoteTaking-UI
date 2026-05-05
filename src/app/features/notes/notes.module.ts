import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { MatTooltipModule } from '@angular/material/tooltip';

import { NotesRoutingModule } from './notes-routing.module';
import { SharedModule } from '../../shared/shared.module';
import { NotesListComponent } from './components/list/notes-list.component';
import { NotesFormComponent } from './components/form/notes-form.component';
import { NotesDetailComponent } from './components/detail/notes-detail.component';

@NgModule({
  declarations: [NotesListComponent, NotesFormComponent, NotesDetailComponent],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    FormsModule,
    NotesRoutingModule,
    SharedModule,
    MatTableModule,
    MatButtonModule,
    MatIconModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatSnackBarModule,
    MatTooltipModule
  ]
})
export class NotesModule {}
