import { Routes } from '@angular/router';
import { LibraryComponent } from './pages/library/library.component';
import { MyBooksComponent } from './pages/my-books/my-books.component';

export const routes: Routes = [
  { path: '', redirectTo: '/library', pathMatch: 'full' },
  { path: 'library', component: LibraryComponent },
  { path: 'my-books', component: MyBooksComponent },
];
