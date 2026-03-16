import { Injectable } from '@angular/core';
import { IProduct } from '../models/product';

@Injectable({ providedIn: 'root' })
export class ProductService {

  private products: IProduct[] = [
    { productId:1, productName:'Apple iPhone 15',      productImgUrl:'https://f.nooncdn.com/p/pnsku/N53432547A/45/_/1694762192/fd45d583-8af9-4ff3-8032-af4a5a3c553c.jpg?format=avif&width=240', productQuantity:20, productPrice:200, categoryId:1, productDetails:'Experience the latest in Apple innovation. The iPhone 15 features a stunning Super Retina XDR display, the powerful A16 Bionic chip, and an advanced camera system that captures every moment in breathtaking detail.' },
    { productId:2, productName:'Samsung Galaxy S24',   productImgUrl:'https://f.nooncdn.com/p/pnsku/N70030440V/45/_/1702699238/6ae73ece-d29e-4a81-ba41-850055d0937f.jpg?format=avif&width=240', productQuantity:20, productPrice:200, categoryId:2, productDetails:'The Samsung Galaxy S24 redefines Android flagship performance. Powered by the Snapdragon 8 Gen 3, it delivers AI-enhanced photography, a silky-smooth 120Hz display, and all-day battery life.' },
    { productId:3, productName:'Apple iPhone 13',      productImgUrl:'https://f.nooncdn.com/p/v1686205682/N50838986A_1.jpg?format=avif&width=240',                                             productQuantity:0,  productPrice:200, categoryId:1, productDetails:'The iPhone 13 still stands as one of the most capable smartphones available. With its dual-camera system, A15 Bionic chip, and Ceramic Shield front cover, it offers exceptional value.' },
    { productId:4, productName:'Samsung Galaxy A55',   productImgUrl:'https://f.nooncdn.com/p/pnsku/N70035206V/45/_/1712239207/3e7c97e2-cf7d-48ee-b324-a5d4aa30efe8.jpg?format=avif&width=240', productQuantity:1,  productPrice:200, categoryId:2, productDetails:'The Galaxy A55 brings flagship-level features to the mid-range segment. Featuring a 50MP triple camera, 6.6-inch Super AMOLED display, and 5G connectivity for the modern user.' },
    { productId:5, productName:'OPPO Reno 12F 5G',     productImgUrl:'https://f.nooncdn.com/p/pnsku/N70093960V/45/_/1721457134/54d5b998-81c6-4fdd-9b0e-eca01f6979b7.jpg?format=avif&width=240', productQuantity:20, productPrice:200, categoryId:2, productDetails:'The OPPO Reno 12F 5G offers a premium experience with its sleek design, AI-powered camera features, and fast 5G connectivity. Ideal for creators and multitaskers alike.' },
    { productId:6, productName:'iPhone 12 Mini',       productImgUrl:'https://f.nooncdn.com/p/v1640152217/N52217824A_1.jpg?format=avif&width=240',                                              productQuantity:20, productPrice:200, categoryId:2, productDetails:'Big performance in a compact body. The iPhone 12 Mini packs the A14 Bionic chip, 5G capability, and a dual-camera system into the smallest iPhone form factor ever made.' },
    { productId:7, productName:'Wireless Earbuds Pro', productImgUrl:'https://f.nooncdn.com/p/pnsku/N70085224V/45/_/1721894952/91270228-e30b-484e-ae2a-3e746b194bb2.jpg?format=avif&width=240', productQuantity:20, productPrice:200, categoryId:3, productDetails:'Immersive sound meets intelligent noise cancellation. These wireless earbuds deliver rich, balanced audio with up to 30 hours of total battery life and a comfortable all-day fit.' },
    { productId:8, productName:'OPPO Reno 11F',        productImgUrl:'https://f.nooncdn.com/p/pnsku/N70063654V/45/_/1713704986/b06f55f9-03d1-4021-8b06-da23bc27e60d.jpg?format=avif&width=240', productQuantity:20, productPrice:200, categoryId:1, productDetails:'The OPPO Reno 11F combines style and substance with its 64MP triple camera, 6.7-inch FHD+ display, and 67W SUPERVOOC fast charging. A powerhouse for everyday life.' },
    { productId:9, productName:'iPhone SE 2022',       productImgUrl:'https://f.nooncdn.com/p/v1640152217/N52217824A_1.jpg?format=avif&width=240',                                              productQuantity:20, productPrice:200, categoryId:1, productDetails:'The most affordable iPhone with 5G. The iPhone SE 2022 features the A15 Bionic chip, a classic design with a Home button, and impressive battery life in a compact package.' },
  ];

  getAllProducts(): IProduct[] {
    return this.products;
  }

  // Get single product by ID — used by product-details page
  getProductById(id: number): IProduct | undefined {
    return this.products.find(p => p.productId === id);
  }

  getFilteredProducts(searchText: string, categoryId: number): IProduct[] {
    return this.products.filter(p => {
      const matchSearch   = p.productName.toLowerCase().includes(searchText.toLowerCase());
      const matchCategory = categoryId === 0 || p.categoryId === categoryId;
      return matchSearch && matchCategory;
    });
  }
}
