import { Product, DeliveryRule, Offer } from "./models";

export class Basket {
  private items: Product[] = [];

  constructor(
    private catalog: Record<string, Product>,
    private deliveryRule: DeliveryRule,
    private offers: Offer[] = []
  ) {}

  add(productCode: string): void {
    const product = this.catalog[productCode];
    if (!product) throw new Error(`Unknown product code: ${productCode}`);
    this.items.push(product);
  }

  total(): number {
    const subtotal = this.items.reduce((sum, p) => sum + p.price, 0);
    const discount = this.offers.reduce(
      (sum, offer) => sum + offer.evaluate(this.items),
      0
    );
    const delivery = this.deliveryRule.calculate(subtotal - discount);
    const total = subtotal - discount + delivery;
    // Always floor to 2 decimal places (like financial truncation)
    return Math.floor(total * 100) / 100;
  }
}
