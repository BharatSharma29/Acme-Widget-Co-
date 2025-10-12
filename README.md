# 🛒 Basket Kata (Node.js + TypeScript)

This project is a coding exercise that models a shopping basket with products, delivery rules, and promotional offers.  
The goal is to demonstrate **clean architecture**, **encapsulation of concerns**, and **test-driven development** in TypeScript.

---

## ✨ Features

- Products with unique codes, names, and prices
- Tiered delivery pricing rules
- Special offers (Buy-One-Get-Second-Half-Price)
- Extensible design using interfaces and strategy pattern
- Fully tested with [Vitest](https://vitest.dev/)

---

## 🛠️ Tech Stack

- **Node.js**
- **TypeScript**
- **Vitest** (unit testing)

---

## 📂 Project Structure

basket-kata/
├── src/
│ ├── basket.ts # Basket implementation
│ ├── deliveryRules.ts # Delivery strategy
│ ├── offers.ts # Offer strategy
│ ├── models.ts # Shared interfaces and types
│ └── index.ts # Example usage
├── tests/
│ └── basket.test.ts # Unit tests (Vitest)
├── tsconfig.json # TypeScript config
├── package.json # Project dependencies & scripts
└── .gitignore # Ignored files/folders


---

## 🚀 Getting Started

### 1. Clone the repository
```bash
git clone https://github.com/BharatSharma29>/basket-kata.git
cd basket-kata

### Install dependencies

npm install

### Run example

npm run start

### Run tests

npm run test

### ✅ Example Usage

const basket = new Basket(catalog, deliveryRule, offers);
basket.add("B01");
basket.add("G01");
console.log(basket.total()); // 37.85

### 📖 Notes

This is a data modeling exercise — no UI or framework required.

The focus is on clarity, maintainability, and extensibility.
