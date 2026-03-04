import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { CartService } from '../services/cart.service';

@Component({
  selector: 'app-product-list',
  imports: [CommonModule],
  templateUrl: './product-list.html',
  styleUrl: './product-list.css',
})
export class ProductList {
  private cartService = inject(CartService);
  products = [
    { id: 1, name: 'Scooby Mug', price: 15 },
    { id: 2, name: 'Slinky', price: 5 },
    { id: 3, name: 'Sailor Lamp', price: 250}
  ];
  add(p: any){
    this.cartService.addToCart(p);
  }

  
}
