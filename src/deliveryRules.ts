import { DeliveryRule } from "./models";

export class TieredDeliveryRule implements DeliveryRule {
  constructor(
    private tiers: { threshold: number; cost: number }[]
  ) {}

  calculate(subtotal: number): number {
    for (const tier of this.tiers) {
      if (subtotal < tier.threshold) {
        return tier.cost;
      }
    }
    return 0; // free if above highest tier
  }
}
