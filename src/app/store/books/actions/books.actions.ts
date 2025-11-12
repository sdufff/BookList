import { createAction, props } from '@ngrx/store';
import { IBook, ReadStatus } from '../../../shared/interfaces/book.interface';

export const loadBooks = createAction('[Books] Load Books');

export const loadBooksSuccess = createAction(
  '[Books] Load Books Success',
  props<{ books: IBook[] }>()
);

export const addToMyBooks = createAction(
  '[Books] Add To My Books',
  props<{ book: IBook }>()
);

export const removeFromMyBooks = createAction(
  '[Books] Remove From My Books',
  props<{ bookId: string }>()
);

export const setSearchQuery = createAction(
  '[Books] Set Search Query',
  props<{ query: string }>()
);

export const updateBookStatus = createAction(
  '[Books] Update Book Status',
  props<{ bookId: string; status: ReadStatus }>()
);
