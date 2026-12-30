// PRICES. This is the only place where a price is changed.
// The style guide, the print templates, the FAQ text and the calculator all read these numbers.
// After a change run `bun test` and `bun run build` here, then `bun run sync` for the website.

export const rates = {
  /** Hours that the first price covers. */
  baseHours: 2,
  /** Euros for the first `baseHours` hours. Also the minimum: a shorter job costs the same (owner, 30 Dec 2026). */
  basePrice: 129,
  /** Euros for each further hour. */
  hourPrice: 55,
};

/** 129 becomes "129 €", 1250 becomes "1.250 €". Always with a space (see BRAND.md). */
export const euro = (amount: number) => `${amount.toLocaleString('de-DE')} €`;

/** Price in euros for a job that takes `hours` hours. */
export function priceForHours(hours: number) {
  return rates.basePrice + Math.max(0, hours - rates.baseHours) * rates.hourPrice;
}

// The two price lines as they are shown and printed.
export const prices = {
  first: { amount: euro(rates.basePrice), unit: `für die ersten ${rates.baseHours} Stunden` },
  then: { amount: euro(rates.hourPrice), unit: 'für jede weitere Stunde' },
};
