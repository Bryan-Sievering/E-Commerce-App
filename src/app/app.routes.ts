import { Routes } from '@angular/router';
import { ProductList } from './product-list/product-list';
import { CartView } from './cart-view/cart-view';

export const routes: Routes = [
    { path: 'products', component: ProductList },
    { path: 'cart', component: CartView},
    { path: '', redirectTo: 'products', pathMatch: 'full'}
];
