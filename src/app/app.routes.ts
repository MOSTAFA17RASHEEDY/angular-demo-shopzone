import { Routes } from '@angular/router';
import { ProductsComponent }       from './products/products';
import { ProductDetailsComponent } from './product-details/product-details';
import { CartComponent }           from './cart/cart';

// ── Route table ────────────────────────────────────────────
// Angular reads this top-to-bottom and stops at the first match
export const routes: Routes = [
  { path: '',                  component: ProductsComponent       },   // /
  { path: 'products',          component: ProductsComponent       },   // /products
  { path: 'products/:id',      component: ProductDetailsComponent },   // /products/3
  { path: 'cart',              component: CartComponent           },   // /cart
  { path: '**',                redirectTo: ''                     },   // unknown → home
];
