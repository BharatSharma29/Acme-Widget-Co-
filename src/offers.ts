import { Offer, Product } from "./models";

export class BuyOneGetSecondHalf implements Offer {
  constructor(private productCode: string) {}

  evaluate(products: Product[]): number {
    const matching = products.filter(p => p.code === this.productCode);
    const pairs = Math.floor(matching.length / 2);
    const discount = (matching[0]?.price || 0) * 0.5 * pairs;
    return discount;
  }
}
