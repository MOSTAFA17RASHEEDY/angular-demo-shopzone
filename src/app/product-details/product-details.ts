import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ProductService } from '../services/product';
import { CartService } from '../services/cart';
import { IProduct, Product } from '../models/product';

@Component({
  selector: 'app-product-details',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './product-details.html',
  styleUrl: './product-details.css'
})
export class ProductDetailsComponent implements OnInit {

  product: IProduct | null = null;
  productModel: Product | null = null;
  relatedProducts: IProduct[] = [];
  toastMessage: string  = '';
  showToast:    boolean = false;

  categories: { [key: number]: string } = {
    1: 'Apple',
    2: 'Samsung / OPPO',
    3: 'Accessories'
  };

  constructor(
    private route: ActivatedRoute,   // reads the :id from the URL
    private router: Router,
    private productService: ProductService,
    public  cartService: CartService
  ) {}

  ngOnInit(): void {
    // ActivatedRoute.params gives us the URL params (e.g. { id: '3' })
    this.route.params.subscribe(params => {
      const id = Number(params['id']);
      this.product = this.productService.getProductById(id) ?? null;

      if (!this.product) {
        this.router.navigate(['/']);   // unknown id → back home
        return;
      }

      this.productModel    = new Product(this.product);
      this.relatedProducts = this.productService
        .getAllProducts()
        .filter(p => p.categoryId === this.product!.categoryId && p.productId !== id)
        .slice(0, 4);
    });
  }

  onAddToCart(): void {
    if (!this.product) return;
    this.cartService.addToCart(this.product);
    this.triggerToast(`"${this.product.productName}" added to cart`);
  }

  goBack(): void { this.router.navigate(['/products']); }

  getCategoryName(): string {
    return this.product ? (this.categories[this.product.categoryId] || 'General') : '';
  }

  private toastTimer: any;
  triggerToast(msg: string): void {
    this.toastMessage = msg;
    this.showToast    = true;
    clearTimeout(this.toastTimer);
    this.toastTimer   = setTimeout(() => { this.showToast = false; }, 2400);
  }
}
