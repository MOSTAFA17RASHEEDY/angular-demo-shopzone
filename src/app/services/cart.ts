import { Injectable, signal, computed } from '@angular/core';
import { IProduct, ICartItem } from '../models/product';

// CartService — single source of truth for cart state
// Uses Angular signals (v17+) so any component reading them auto-updates
@Injectable({ providedIn: 'root' })
export class CartService {

  // signal() = reactive state — like a variable Angular watches
  private cartItems = signal<ICartItem[]>([]);

  // computed() = derived value — recalculates when cartItems changes
  totalCount = computed(() =>
    this.cartItems().reduce((sum, item) => sum + item.quantity, 0)
  );

  totalPrice = computed(() =>
    this.cartItems().reduce((sum, item) => sum + item.product.productPrice * item.quantity, 0)
  );

  getItems() {
    return this.cartItems;   // expose the signal (read-only from outside)
  }

  addToCart(product: IProduct): void {
    const current = this.cartItems();
    const existing = current.find(i => i.product.productId === product.productId);

    if (existing) {
      // Update quantity — signals need full reassignment to trigger change detection
      this.cartItems.set(
        current.map(i =>
          i.product.productId === product.productId
            ? { ...i, quantity: i.quantity + 1 }
            : i
        )
      );
    } else {
      this.cartItems.set([...current, { product, quantity: 1 }]);
    }
  }

  removeFromCart(productId: number): void {
    this.cartItems.set(
      this.cartItems().filter(i => i.product.productId !== productId)
    );
  }

  increaseQty(productId: number): void {
    this.cartItems.set(
      this.cartItems().map(i =>
        i.product.productId === productId
          ? { ...i, quantity: i.quantity + 1 }
          : i
      )
    );
  }

  decreaseQty(productId: number): void {
    const item = this.cartItems().find(i => i.product.productId === productId);
    if (!item) return;
    if (item.quantity === 1) {
      this.removeFromCart(productId);
    } else {
      this.cartItems.set(
        this.cartItems().map(i =>
          i.product.productId === productId
            ? { ...i, quantity: i.quantity - 1 }
            : i
        )
      );
    }
  }

  clearCart(): void {
    this.cartItems.set([]);
  }

  isInCart(productId: number): boolean {
    return this.cartItems().some(i => i.product.productId === productId);
  }
}
