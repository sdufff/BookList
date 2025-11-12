import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Store } from '@ngrx/store';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { NzInputModule } from 'ng-zorro-antd/input';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { setSearchQuery } from '../../../store/books/actions/books.actions';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [
    NzIconModule,
    NzInputModule,
    NzButtonModule,
    FormsModule,
  ],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HeaderComponent {
  protected searchQuery = '';

  constructor(private store: Store) {}

  protected onSearchChange(query: string): void {
    this.store.dispatch(setSearchQuery({ query }));
  }

}
