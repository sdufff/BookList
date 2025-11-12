import { ApplicationConfig, provideZoneChangeDetection, importProvidersFrom } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideStore } from '@ngrx/store';
import { provideStoreDevtools } from '@ngrx/store-devtools';
import { provideAnimations } from '@angular/platform-browser/animations';
import { ru_RU, provideNzI18n } from 'ng-zorro-antd/i18n';
import { registerLocaleData } from '@angular/common';
import { provideHttpClient } from '@angular/common/http';
import ru from '@angular/common/locales/ru';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { 
  MenuOutline, 
  MenuFoldOutline, 
  MenuUnfoldOutline,
  ReadOutline,
  BookOutline,
  MessageOutline,
  GlobalOutline,
  UserOutline,
  SearchOutline
} from '@ant-design/icons-angular/icons';

import { routes } from './app.routes';
import { breadcrumbReducer } from './store/breadcrumbs/reducers/breadcrumbs.reducer';
import { booksReducer } from './store/books/reducers/books.reducer';
import { metaReducers } from './store/local-storage.meta-reducer';

registerLocaleData(ru);

const icons = [
  MenuOutline,
  MenuFoldOutline,
  MenuUnfoldOutline,
  ReadOutline,
  BookOutline,
  MessageOutline,
  GlobalOutline,
  UserOutline,
  SearchOutline
];

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes),
    provideAnimations(),
    provideHttpClient(),
    provideNzI18n(ru_RU),
    importProvidersFrom(NzIconModule.forRoot(icons)),
    provideStore(
      {
        breadcrumbs: breadcrumbReducer,
        books: booksReducer,
      },
      { metaReducers }
    ),
    provideStoreDevtools({
      maxAge: 25,
      logOnly: false,
    }),
  ],
};
