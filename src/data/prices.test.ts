import { expect, test } from 'bun:test';
import { euro, priceForHours, prices, rates } from './prices';

// These tests read the numbers from `rates`, so a price change never needs a test change.

test('a job within the first hours costs the first price', () => {
  expect(priceForHours(1)).toBe(rates.basePrice);
  expect(priceForHours(rates.baseHours)).toBe(rates.basePrice);
});

test('each further hour adds the hourly price', () => {
  expect(priceForHours(rates.baseHours + 3)).toBe(rates.basePrice + 3 * rates.hourPrice);
});

test('amounts are written the German way, with a space before the sign', () => {
  expect(euro(129)).toBe('129 €');
  expect(euro(1250)).toBe('1.250 €');
});

test('the printed price lines come from the rates', () => {
  expect(prices.first.amount).toBe(euro(rates.basePrice));
  expect(prices.first.unit).toContain(String(rates.baseHours));
  expect(prices.then.amount).toBe(euro(rates.hourPrice));
});
