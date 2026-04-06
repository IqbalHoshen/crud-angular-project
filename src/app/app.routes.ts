import { Routes } from '@angular/router';
import { ProductList } from './features/products/components/product-list/product-list';

export const routes: Routes = [
  {
    path: '',
    component: ProductList,
  },
  {
    path: 'form',
    loadComponent: () =>
      import('./features/products/components/product-form/product-form').then(
        (m) => m.ProductForm,
      ),
  },
  {
    path: 'form/:id',
    loadComponent: () =>
      import('./features/products/components/product-form/product-form').then(
        (m) => m.ProductForm,
      ),
  },

];
