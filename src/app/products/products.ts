import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ProductCardComponent } from '../product-card/product-card';
import { ProductService } from '../services/product';
import { CartService } from '../services/cart';
import { IProduct } from '../models/product';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule, FormsModule, ProductCardComponent],
  templateUrl: './products.html',
  styleUrl: './products.css'
})
export class ProductsComponent implements OnInit {

  allProducts:      IProduct[] = [];
  filteredProducts: IProduct[] = [];
  searchText:       string  = '';
  activeCategoryId: number  = 0;
  toastMessage:     string  = '';
  showToast:        boolean = false;

  categories = [
    { id: 0, label: 'All' },
    { id: 1, label: 'Apple' },
    { id: 2, label: 'Samsung / OPPO' },
    { id: 3, label: 'Accessories' },
  ];

  constructor(
    private productService: ProductService,
    private cartService: CartService,
    private router: Router        // Router lets us navigate programmatically
  ) {}

  ngOnInit(): void {
    this.allProducts      = this.productService.getAllProducts();
    this.filteredProducts = [...this.allProducts];
  }

  onSearchChange(): void { this.applyFilters(); }

  setCategory(id: number): void {
    this.activeCategoryId = id;
    this.applyFilters();
  }

  applyFilters(): void {
    this.filteredProducts = this.productService.getFilteredProducts(
      this.searchText, this.activeCategoryId
    );
  }

  // Navigate to /products/:id
  goToDetails(product: IProduct): void {
    this.router.navigate(['/products', product.productId]);
  }

  onAddToCart(product: IProduct): void {
    this.cartService.addToCart(product);
    this.triggerToast(`"${product.productName}" added to cart`);
  }

  isInCart(productId: number): boolean {
    return this.cartService.isInCart(productId);
  }

  private toastTimer: any;
  triggerToast(msg: string): void {
    this.toastMessage = msg;
    this.showToast    = true;
    clearTimeout(this.toastTimer);
    this.toastTimer   = setTimeout(() => { this.showToast = false; }, 2400);
  }
}
