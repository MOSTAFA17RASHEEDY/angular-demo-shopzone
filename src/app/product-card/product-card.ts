import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IProduct, Product } from '../models/product';

@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './product-card.html',
  styleUrl: './product-card.css'
})
export class ProductCardComponent {
  @Input() product!: IProduct;
  @Input() inCart: boolean = false;          // shows green indicator if already in cart

  @Output() addToCart   = new EventEmitter<IProduct>();
  @Output() viewDetails = new EventEmitter<IProduct>();  // new — navigate to details

  categories: { [key: number]: string } = {
    1: 'Apple',
    2: 'Samsung / OPPO',
    3: 'Accessories'
  };

  get productModel(): Product { return new Product(this.product); }

  getCategoryName(): string {
    return this.categories[this.product.categoryId] || 'General';
  }

  onAddToCart(): void    { this.addToCart.emit(this.product); }
  onViewDetails(): void  { this.viewDetails.emit(this.product); }
}
