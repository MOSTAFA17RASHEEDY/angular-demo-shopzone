import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { CartService } from '../services/cart';
import { ICartItem } from '../models/product';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './cart.html',
  styleUrl: './cart.css'
})
export class CartComponent {

  // Inject CartService — no ngOnInit needed, signals are reactive
  constructor(public cartService: CartService) {}

  // Expose items signal as getter for clean template access
  get items() { return this.cartService.getItems()(); }

  increase(item: ICartItem): void {
    this.cartService.increaseQty(item.product.productId);
  }

  decrease(item: ICartItem): void {
    this.cartService.decreaseQty(item.product.productId);
  }

  remove(item: ICartItem): void {
    this.cartService.removeFromCart(item.product.productId);
  }

  clearAll(): void {
    this.cartService.clearCart();
  }

  getItemTotal(item: ICartItem): number {
    return item.product.productPrice * item.quantity;
  }
}
