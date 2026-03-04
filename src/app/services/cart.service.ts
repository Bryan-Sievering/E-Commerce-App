import { Injectable } from '@angular/core';
import { Product } from '../models/models';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class CartService {
  private items: Product[] = [];

  private cartSubject = new BehaviorSubject<Product[]>([]);
  cart$ = this.cartSubject.asObservable();

  addToCart(product: Product){
    this.items = [...this.items, product];
    this.cartSubject.next(this.items);
  }

  getCartTotal(): number{
    return this.items.reduce((sum, item) => sum + item.price, 0);
  }

  clearCart(){
    this.items = [];
    this.cartSubject.next([]);
  }
}
