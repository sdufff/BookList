import { createFeatureSelector, createSelector } from '@ngrx/store';
import { IBooksState } from '../../../shared/interfaces/books-state.interface';

export const selectBooksState = createFeatureSelector<IBooksState>('books');

export const selectAllBooks = createSelector(
  selectBooksState,
  (state) => state.allBooks
);

export const selectMyBooksIds = createSelector(
  selectBooksState,
  (state) => state.myBooksIds
);

export const selectMyBooks = createSelector(
  selectAllBooks,
  selectMyBooksIds,
  (allBooks, myBooksIds) => allBooks.filter(book => myBooksIds.includes(book.id))
);

export const selectSearchQuery = createSelector(
  selectBooksState,
  (state) => state.searchQuery
);

export const selectFilteredBooks = createSelector(
  selectAllBooks,
  selectSearchQuery,
  (books, query) => {
    if (!query.trim()) {
      return books;
    }
    const lowerQuery = query.toLowerCase();
    return books.filter(
      book =>
        book.title.toLowerCase().includes(lowerQuery) ||
        book.author.toLowerCase().includes(lowerQuery)
    );
  }
);
