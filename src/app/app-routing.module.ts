import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  { path: '', redirectTo: '/notes', pathMatch: 'full' },
  {
    path: 'categories',
    loadChildren: () =>
      import('./features/categories/categories.module').then(m => m.CategoriesModule)
  },
  {
    path: 'notes',
    loadChildren: () =>
      import('./features/notes/notes.module').then(m => m.NotesModule)
  },
  {
    path: 'userprofiles',
    loadChildren: () =>
      import('./features/userprofiles/userprofiles.module').then(m => m.UserprofilesModule)
  },
  { path: '**', redirectTo: '/notes' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}
