import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CategoriesListComponent } from './components/list/categories-list.component';
import { CategoriesFormComponent } from './components/form/categories-form.component';
import { CategoriesDetailComponent } from './components/detail/categories-detail.component';

const routes: Routes = [
  { path: '', component: CategoriesListComponent },
  { path: 'new', component: CategoriesFormComponent },
  { path: ':id', component: CategoriesDetailComponent },
  { path: ':id/edit', component: CategoriesFormComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class CategoriesRoutingModule {}
