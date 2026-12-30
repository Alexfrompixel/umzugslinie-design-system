// ESTIMATE. How long a move takes, for the calculator. Change the numbers here.
// They are rules of thumb from public moving guides (read in December 2026), not our own records.
// Replace them with real job times as soon as there are some.
import { priceForHours, rates } from './prices';

export const estimate = {
  /**
   * Hours for loading, driving in town and unloading, ground floor or lift: [from, to] by number of rooms.
   * Guides give 2 to 3 hours for one room, about 4 for two, 4 to 6 for two to three, 6 to 8 for four
   * and 8 to 12 for a large flat or a house. Whole hours only. 5 stands for "5 and more".
   */
  hoursByRooms: {
    1: [2, 3],
    2: [3, 4],
    3: [4, 6],
    4: [6, 8],
    5: [8, 12],
  } as Record<number, [number, number]>,
  /**
   * Extra time for each floor without a lift, both addresses added up: [from, to] as a share of the hours.
   * Price comparison sites add 5 to 10 % per floor. No guide gives minutes per floor.
   */
  perFloorWithoutLift: [0.05, 0.1] as [number, number],
};

export interface MoveInput {
  /** Number of rooms. More than the table knows counts as the largest size. */
  rooms: number;
  /** Floors without a lift, at the old and the new address together. */
  floorsWithoutLift?: number;
}

/** A range of whole hours and the price for it. An estimate, never an offer. */
export function estimateMove({ rooms, floorsWithoutLift = 0 }: MoveInput) {
  const sizes = Object.keys(estimate.hoursByRooms).map(Number);
  const size = Math.min(Math.max(Math.round(rooms) || 0, Math.min(...sizes)), Math.max(...sizes));
  const floors = Math.max(0, floorsWithoutLift || 0);
  const [from, to] = estimate.hoursByRooms[size];
  const [slow, slower] = estimate.perFloorWithoutLift;

  const hoursFrom = Math.max(rates.baseHours, Math.round(from * (1 + slow * floors)));
  const hoursTo = Math.max(hoursFrom + 1, Math.round(to * (1 + slower * floors)));

  return {
    hours: { from: hoursFrom, to: hoursTo },
    price: { from: priceForHours(hoursFrom), to: priceForHours(hoursTo) },
  };
}
