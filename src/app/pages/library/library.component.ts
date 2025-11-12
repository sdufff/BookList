import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { NzCardModule } from 'ng-zorro-antd/card';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzEmptyModule } from 'ng-zorro-antd/empty';
import { NzTagModule } from 'ng-zorro-antd/tag';
import { NzSelectModule } from 'ng-zorro-antd/select';
import { FormsModule } from '@angular/forms';
import { IBook, ReadStatus } from '../../shared/interfaces/book.interface';
import {
  selectFilteredBooks,
  selectMyBooksIds,
  selectAllBooks,
} from '../../store/books/selectors/books.selectors';
import {
  addToMyBooks,
  loadBooksSuccess,
  updateBookStatus,
} from '../../store/books/actions/books.actions';
import { addBreadcrumb } from '../../store/breadcrumbs/actions/breadcrumbs.actions';

@Component({
  selector: 'app-library',
  standalone: true,
  imports: [
    CommonModule,
    NzCardModule,
    NzButtonModule,
    NzEmptyModule,
    NzTagModule,
    NzSelectModule,
    FormsModule,
  ],
  templateUrl: './library.component.html',
  styleUrl: './library.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LibraryComponent implements OnInit {
  protected books$!: Observable<IBook[]>;
  protected myBooksIds$!: Observable<string[]>;
  private myBooksIds = new Set<string>();
  protected ReadStatus = ReadStatus;

  protected statusOptions = [
    { label: 'Не прочитано', value: ReadStatus.NotRead },
    { label: 'Читаю', value: ReadStatus.Reading },
    { label: 'Прочитано', value: ReadStatus.Completed },
  ];

  constructor(private store: Store) {}

  public ngOnInit(): void {
    this.store.dispatch(
      addBreadcrumb({
        title: 'core.library',
        url: '/library',
        name: 'Библиотека',
        description: '',
      })
    );

    this.store.select(selectAllBooks).subscribe(books => {
      if (books.length === 0) {
        this.loadMockBooks();
      }
    }).unsubscribe();

    this.books$ = this.store.select(selectFilteredBooks);
    this.myBooksIds$ = this.store.select(selectMyBooksIds);

    this.myBooksIds$.subscribe((ids) => {
      this.myBooksIds = new Set(ids);
    });
  }

  protected addBook(book: IBook): void {
    this.store.dispatch(addToMyBooks({ book }));
  }

  protected isBookInMyList(book: IBook): boolean {
    return this.myBooksIds.has(book.id);
  }

  protected onStatusChange(bookId: string, status: ReadStatus): void {
    this.store.dispatch(updateBookStatus({ bookId, status }));
  }

  protected trackByBookId(_index: number, book: IBook): string {
    return book.id;
  }

  protected getStatusColor(status: ReadStatus): string {
    switch (status) {
      case ReadStatus.Completed:
        return 'green';
      case ReadStatus.Reading:
        return 'blue';
      default:
        return 'default';
    }
  }

  protected getStatusLabel(status: ReadStatus): string {
    switch (status) {
      case ReadStatus.Completed:
        return 'Прочитано';
      case ReadStatus.Reading:
        return 'Читаю';
      default:
        return 'Не прочитано';
    }
  }

  private loadMockBooks(): void {
    const mockBooks: IBook[] = [
      {
        id: '1',
        title: 'Война и мир',
        author: 'Лев Николаевич Толстой',
        year: 1869,
        coverImage: 'assets/images/books/Voina-i-mir.jpg',
        readStatus: ReadStatus.NotRead,
        description: 'Роман-эпопея Льва Толстого',
      },
      {
        id: '2',
        title: 'Преступление и наказание',
        author: 'Федор Михайлович Достоевский',
        year: 1866,
        coverImage: 'assets/images/books/Prestuplenie-i-nakazanie.jpg',
        readStatus: ReadStatus.NotRead,
        description: 'Роман Федора Достоевского',
      },
      {
        id: '3',
        title: 'Мастер и Маргарита',
        author: 'Михаил Афанасьевич Булгаков',
        year: 1967,
        coverImage: 'assets/images/books/Master-i-Margarita.jpg',
        readStatus: ReadStatus.NotRead,
        description: 'Роман Михаила Булгакова',
      },
      {
        id: '4',
        title: '1984',
        author: 'Джордж Оруэлл',
        year: 1949,
        coverImage: 'assets/images/books/1984.jpg',
        readStatus: ReadStatus.NotRead,
        description: 'Антиутопия Джорджа Оруэлла',
      },
      {
        id: '5',
        title: 'Анна Каренина',
        author: 'Лев Николаевич Толстой',
        year: 1877,
        coverImage: 'assets/images/books/Anna-Karenina.jpg',
        readStatus: ReadStatus.NotRead,
        description: 'Роман Льва Толстого',
      },
      {
        id: '6',
        title: 'Евгений Онегин',
        author: 'Александр Сергеевич Пушкин',
        year: 1833,
        coverImage: 'assets/images/books/Evgeni-Onegin.jpg',
        readStatus: ReadStatus.NotRead,
        description: 'Роман в стихах Александра Пушкина',
      },
      {
        id: '7',
        title: 'Таинственный остров',
        author: 'Жюль Верн',
        year: 1875,
        coverImage: 'assets/images/books/Tainstvenni-ostrov.jpg',
        readStatus: ReadStatus.NotRead,
        description: 'Приключенческий роман Жюля Верна',
      },
      {
        id: '8',
        title: 'Капитанская дочка',
        author: 'Александр Сергеевич Пушкин',
        year: 1836,
        coverImage: 'assets/images/books/Kapitanskay-dochka.jpg',
        readStatus: ReadStatus.NotRead,
        description: 'Исторический роман Александра Пушкина',
      },
    ];

    this.store.dispatch(loadBooksSuccess({ books: mockBooks }));
  }
}
