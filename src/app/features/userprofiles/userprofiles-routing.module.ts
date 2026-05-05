import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { UserprofilesListComponent } from './components/list/userprofiles-list.component';
import { UserprofilesFormComponent } from './components/form/userprofiles-form.component';
import { UserprofilesDetailComponent } from './components/detail/userprofiles-detail.component';

const routes: Routes = [
  { path: '', component: UserprofilesListComponent },
  { path: 'new', component: UserprofilesFormComponent },
  { path: ':id', component: UserprofilesDetailComponent },
  { path: ':id/edit', component: UserprofilesFormComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class UserprofilesRoutingModule {}
