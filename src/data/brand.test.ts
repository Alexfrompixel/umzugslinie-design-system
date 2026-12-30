import { expect, test } from 'bun:test';
import { brand, districts, prices, umland } from './brand';

test('the printed QR code points to our own domain, so it survives a new phone number', () => {
  expect(new URL(brand.whatsappUrl).hostname).toBe(brand.domain);
});

test('all 12 Berlin districts and the 5 Umland towns from the launch plan are listed once', () => {
  expect(new Set(districts).size).toBe(12);
  expect(new Set(umland).size).toBe(5);
});

test('prices are the agreed ones', () => {
  expect(prices.first.amount).toBe('135 €');
  expect(prices.then.amount).toBe('65 €');
});
