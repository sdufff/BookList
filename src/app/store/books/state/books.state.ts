import { IBooksState } from '../../../shared/interfaces/books-state.interface';

export const initialState: IBooksState = {
  allBooks: [],
  myBooksIds: [],
  searchQuery: '',
};
