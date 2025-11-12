import { IBreadCrumb } from '../../../shared/interfaces/breadcrumb.interface';

export interface IBreadcrumbState {
  breadcrumbs: IBreadCrumb[];
}

export const initialState: IBreadcrumbState = {
  breadcrumbs: [
    { title: 'core.home', url: '/', name: 'Главная', description: '' },
  ],
};
