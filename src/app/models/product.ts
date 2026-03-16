// ─────────────────────────────────────────────────────────
//  INTERFACE — defines the shape/contract, no logic
// ─────────────────────────────────────────────────────────
export interface IProduct {
  productId: number;
  productName: string;
  productImgUrl: string;
  productQuantity: number;
  productPrice: number;
  categoryId: number;
  productDetails: string;
}

// ─────────────────────────────────────────────────────────
//  CART ITEM — extends product with a cart-specific field
// ─────────────────────────────────────────────────────────
export interface ICartItem {
  product: IProduct;
  quantity: number;
}

// ─────────────────────────────────────────────────────────
//  CLASS — blueprint with logic methods
// ─────────────────────────────────────────────────────────
export class Product implements IProduct {
  productId: number;
  productName: string;
  productImgUrl: string;
  productQuantity: number;
  productPrice: number;
  categoryId: number;
  productDetails: string;

  constructor(data: IProduct) {
    this.productId       = data.productId;
    this.productName     = data.productName;
    this.productImgUrl   = data.productImgUrl;
    this.productQuantity = data.productQuantity;
    this.productPrice    = data.productPrice;
    this.categoryId      = data.categoryId;
    this.productDetails  = data.productDetails;
  }

  isOutOfStock(): boolean { return this.productQuantity === 0; }
  isLowStock():   boolean { return this.productQuantity > 0 && this.productQuantity <= 3; }
}
