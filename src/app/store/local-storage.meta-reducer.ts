import { ActionReducer, MetaReducer } from '@ngrx/store';

const BOOKS_STORAGE_KEY = 'books_state';

function setSavedState(state: any, localStorageKey: string) {
  localStorage.setItem(localStorageKey, JSON.stringify(state));
}

function getSavedState(localStorageKey: string): any {
  const savedState = localStorage.getItem(localStorageKey);
  return savedState ? JSON.parse(savedState) : undefined;
}

export function localStorageSyncReducer(reducer: ActionReducer<any>): ActionReducer<any> {
  return (state, action) => {
    if (action.type === '@ngrx/store/init' || action.type === '@ngrx/effects/init') {
      const savedBooksState = getSavedState(BOOKS_STORAGE_KEY);
      if (savedBooksState) {
        state = {
          ...state,
          books: savedBooksState
        };
      }
    }

    const nextState = reducer(state, action);

    if (nextState && nextState.books) {
      setSavedState(nextState.books, BOOKS_STORAGE_KEY);
    }

    return nextState;
  };
}

export const metaReducers: MetaReducer<any>[] = [localStorageSyncReducer];
