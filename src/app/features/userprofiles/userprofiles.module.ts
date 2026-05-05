import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { MatTooltipModule } from '@angular/material/tooltip';

import { UserprofilesRoutingModule } from './userprofiles-routing.module';
import { SharedModule } from '../../shared/shared.module';
import { UserprofilesListComponent } from './components/list/userprofiles-list.component';
import { UserprofilesFormComponent } from './components/form/userprofiles-form.component';
import { UserprofilesDetailComponent } from './components/detail/userprofiles-detail.component';

@NgModule({
  declarations: [UserprofilesListComponent, UserprofilesFormComponent, UserprofilesDetailComponent],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    UserprofilesRoutingModule,
    SharedModule,
    MatTableModule,
    MatButtonModule,
    MatIconModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatSnackBarModule,
    MatTooltipModule
  ]
})
export class UserprofilesModule {}
