import { IBook } from "./book.interface";

export interface IBooksState {
  allBooks: IBook[];
  myBooksIds: string[];
  searchQuery: string;
}