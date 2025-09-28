import { Basket } from "./basket";
import { TieredDeliveryRule } from "./deliveryRules";
import { BuyOneGetSecondHalf } from "./offers";
import { Product } from "./models";

const catalog: Record<string, Product> = {
  R01: { code: "R01", name: "Red Widget", price: 32.95 },
  G01: { code: "G01", name: "Green Widget", price: 24.95 },
  B01: { code: "B01", name: "Blue Widget", price: 7.95 },
};

const deliveryRule = new TieredDeliveryRule([
  { threshold: 50, cost: 4.95 },
  { threshold: 90, cost: 2.95 },
]);

const offers = [new BuyOneGetSecondHalf("R01")];

const basket = new Basket(catalog, deliveryRule, offers);

// Example tests
basket.add("B01");
basket.add("G01");
console.log(basket.total()); // 37.85

const basket2 = new Basket(catalog, deliveryRule, offers);
basket2.add("R01");
basket2.add("R01");
console.log(basket2.total()); // 54.37
