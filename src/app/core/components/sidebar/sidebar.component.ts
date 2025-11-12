import { ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { NzMenuModule } from 'ng-zorro-antd/menu';
import { NzToolTipModule } from 'ng-zorro-antd/tooltip';
import { LIBRARY_ROUTE, MY_BOOKS_ROUTE } from '../../../shared/constants/routes';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [
    CommonModule,
    NzIconModule,
    NzMenuModule,
    NzToolTipModule,
    RouterLink,
  ],
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SidebarComponent implements OnInit {
  protected libraryRoute = LIBRARY_ROUTE;
  protected myBooks = MY_BOOKS_ROUTE;
  protected isCollapsed = false;

  constructor(private cdr: ChangeDetectorRef) {}

  public ngOnInit(): void {
    const savedIsCollapsed = localStorage.getItem('isCollapsed');
    this.isCollapsed =
      savedIsCollapsed !== null ? JSON.parse(savedIsCollapsed) : false;
  }

  protected toggleCollapsed(): void {
    this.isCollapsed = !this.isCollapsed;
    localStorage.setItem('isCollapsed', JSON.stringify(this.isCollapsed));
    this.cdr.markForCheck();
  }
}
