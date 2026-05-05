import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { NotesListComponent } from './components/list/notes-list.component';
import { NotesFormComponent } from './components/form/notes-form.component';
import { NotesDetailComponent } from './components/detail/notes-detail.component';

const routes: Routes = [
  { path: '', component: NotesListComponent },
  { path: 'new', component: NotesFormComponent },
  { path: ':id', component: NotesDetailComponent },
  { path: ':id/edit', component: NotesFormComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class NotesRoutingModule {}
