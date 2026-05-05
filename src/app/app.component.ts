import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  navLinks = [
    { path: '/notes', label: 'Notes', icon: 'notes' },
    { path: '/categories', label: 'Categories', icon: 'category' },
    { path: '/userprofiles', label: 'Profiles', icon: 'person' }
  ];
}
