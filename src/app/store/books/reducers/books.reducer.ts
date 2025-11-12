import { createReducer, on } from '@ngrx/store';
import {
  loadBooksSuccess,
  addToMyBooks,
  removeFromMyBooks,
  setSearchQuery,
  updateBookStatus,
} from '../actions/books.actions';
import { initialState } from '../state/books.state';

export const booksReducer = createReducer(
  initialState,
  on(loadBooksSuccess, (state, { books }) => ({
    ...state,
    allBooks: books,
  })),
  on(addToMyBooks, (state, { book }) => {
    const isAlreadyAdded = state.myBooksIds.includes(book.id);
    if (isAlreadyAdded) {
      return state;
    }
    return {
      ...state,
      myBooksIds: [...state.myBooksIds, book.id],
    };
  }),
  on(removeFromMyBooks, (state, { bookId }) => ({
    ...state,
    myBooksIds: state.myBooksIds.filter(id => id !== bookId),
  })),
  on(setSearchQuery, (state, { query }) => ({
    ...state,
    searchQuery: query,
  })),
  on(updateBookStatus, (state, { bookId, status }) => ({
    ...state,
    allBooks: state.allBooks.map(book =>
      book.id === bookId ? { ...book, readStatus: status } : book
    ),
  }))
);
