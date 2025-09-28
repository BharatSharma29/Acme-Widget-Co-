import { describe, it, expect } from "vitest";
import { Basket } from "../basket";
import { TieredDeliveryRule } from "../deliveryRules";
import { BuyOneGetSecondHalf } from "../offers";
import { Product } from "../models";

// Shared catalog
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

function createBasket() {
  return new Basket(catalog, deliveryRule, offers);
}

describe("Basket totals - official examples", () => {
  it("B01, G01 => 37.85", () => {
    const basket = createBasket();
    basket.add("B01");
    basket.add("G01");
    expect(basket.total()).toBeCloseTo(37.85, 2);
  });

  it("R01, R01 => 54.37", () => {
    const basket = createBasket();
    basket.add("R01");
    basket.add("R01");
    expect(basket.total()).toBeCloseTo(54.37, 2);
  });

  it("R01, G01 => 60.85", () => {
    const basket = createBasket();
    basket.add("R01");
    basket.add("G01");
    expect(basket.total()).toBeCloseTo(60.85, 2);
  });

  it("B01, B01, R01, R01, R01 => 98.27", () => {
    const basket = createBasket();
    basket.add("B01");
    basket.add("B01");
    basket.add("R01");
    basket.add("R01");
    basket.add("R01");
    expect(basket.total()).toBeCloseTo(98.27, 2);
  });
});