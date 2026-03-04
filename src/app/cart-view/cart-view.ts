import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CartService } from '../services/cart.service';

@Component({
  selector: 'app-cart-view',
  imports: [CommonModule, RouterModule],
  templateUrl: './cart-view.html',
  styleUrl: './cart-view.css',
})
export class CartView {
  public cartService = inject(CartService);

  checkout(){
    alert('Thank you for your purchase');
    this.cartService.clearCart();
  }
}
