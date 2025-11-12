import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { NzBreadCrumbModule } from 'ng-zorro-antd/breadcrumb';
import { IBreadCrumb } from '../../../shared/interfaces/breadcrumb.interface';
import { getBreadcrumbs } from '../../../store/breadcrumbs/selectors/breadcrumbs.selectors';
import { updateBreadcrumbs } from '../../../store/breadcrumbs/actions/breadcrumbs.actions';

@Component({
  selector: 'app-breadcrumbs',
  standalone: true,
  imports: [CommonModule, NzBreadCrumbModule, RouterLink],
  templateUrl: './breadcrumbs.component.html',
  styleUrl: './breadcrumbs.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BreadcrumbsComponent implements OnInit {
  protected breadcrumbs$!: Observable<IBreadCrumb[]>;

  constructor(private store: Store, private router: Router) {}

  public ngOnInit(): void {
    this.breadcrumbs$ = this.store.select(getBreadcrumbs);
  }

  protected onBreadcrumbClick(index: number): void {
    this.store.dispatch(updateBreadcrumbs({ index }));
  }
}
