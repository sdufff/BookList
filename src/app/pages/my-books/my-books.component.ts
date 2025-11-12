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
import { selectMyBooks } from '../../store/books/selectors/books.selectors';
import { removeFromMyBooks, updateBookStatus } from '../../store/books/actions/books.actions';
import { addBreadcrumb } from '../../store/breadcrumbs/actions/breadcrumbs.actions';

@Component({
  selector: 'app-my-books',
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
  templateUrl: './my-books.component.html',
  styleUrl: './my-books.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MyBooksComponent implements OnInit {
  protected myBooks$!: Observable<IBook[]>;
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
        title: 'core.mybooks',
        url: '/my-books',
        name: 'Мои книги',
        description: '',
      })
    );

    this.myBooks$ = this.store.select(selectMyBooks);
  }

  protected removeBook(bookId: string): void {
    this.store.dispatch(removeFromMyBooks({ bookId }));
  }

  protected onStatusChange(bookId: string, status: ReadStatus): void {
    this.store.dispatch(updateBookStatus({ bookId, status }));
  }

  protected trackByBookId(index: number, book: IBook): string {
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
}
