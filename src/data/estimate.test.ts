import { expect, test } from 'bun:test';
import { estimate, estimateMove } from './estimate';
import { priceForHours, rates } from './prices';

// These tests read the numbers from `estimate` and `rates`, so a new table never needs a test change.

test('ground floor or lift: the hours are the ones in the table', () => {
  const [from, to] = estimate.hoursByRooms[2];
  const result = estimateMove({ rooms: 2 });
  expect(result.hours).toEqual({ from, to });
  expect(result.price).toEqual({ from: priceForHours(from), to: priceForHours(to) });
});

test('floors without a lift make the move longer, never shorter', () => {
  const flat = estimateMove({ rooms: 3 });
  const stairs = estimateMove({ rooms: 3, floorsWithoutLift: 6 });
  expect(stairs.hours.from).toBeGreaterThanOrEqual(flat.hours.from);
  expect(stairs.hours.to).toBeGreaterThan(flat.hours.to);
  expect(stairs.price.to).toBeGreaterThan(flat.price.to);
});

test('the answer is always a range of whole hours, and never below the first price', () => {
  for (const rooms of [1, 2, 3, 4, 5]) {
    for (const floorsWithoutLift of [0, 2, 5, 10]) {
      const { hours, price } = estimateMove({ rooms, floorsWithoutLift });
      expect(Number.isInteger(hours.from) && Number.isInteger(hours.to)).toBe(true);
      expect(hours.to).toBeGreaterThan(hours.from);
      expect(hours.from).toBeGreaterThanOrEqual(rates.baseHours);
      expect(price.from).toBeGreaterThanOrEqual(rates.basePrice);
    }
  }
});

test('more rooms than the table knows use the largest size; nonsense input uses the smallest', () => {
  expect(estimateMove({ rooms: 9 })).toEqual(estimateMove({ rooms: 5 }));
  expect(estimateMove({ rooms: 0 })).toEqual(estimateMove({ rooms: 1 }));
  expect(estimateMove({ rooms: 2, floorsWithoutLift: -3 })).toEqual(estimateMove({ rooms: 2 }));
});
