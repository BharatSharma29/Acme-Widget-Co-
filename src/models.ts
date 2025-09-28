export interface Product {
  code: string;
  name: string;
  price: number;
}

export interface DeliveryRule {
  calculate(subtotal: number): number;
}

export interface Offer {
  evaluate(products: Product[]): number;
}
