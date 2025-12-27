// test-base.js
import { test as base } from '@playwright/test';

export const customTest = base.extend({
  testDataForOrder: {
    username: "anishka@gmail.cm",
    password: "Iamking@000",
    productName: "ZARA COAT 3"
  }
});
