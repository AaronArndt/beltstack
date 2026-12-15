/**
 * Turns a visible starting-price label into an Offer price only when the
 * label is one identifiable USD amount or a genuine free plan.
 * Approximate, quote, trial, and compound prices are omitted.
 */

export type StructuredOffer = {
  /** Numeric Schema.org price. "0" only for a genuine free plan. */
  price: string;
  priceCurrency: "USD";
  /** Billing unit as stated, so per-user and annual billing stay distinct. */
  unitText: string;
  /** Plan name or cap copied from the visible label, when one is stated. */
  description?: string;
};

const FREE_EXACT = /^(free|free tier)$/i;
const FREE_FOR_USERS = /^free for (\d+) users$/i;
const FREE_FOR_LOCATION =
  /^free for 1 location, up to 10 employees$/i;

const FROM_PER_USER = /^From \$(\d+(?:\.\d+)?)\/user\/mo$/;
const FROM_PER_USER_ANNUAL = /^From \$(\d+(?:\.\d+)?)\/user\/mo billed annually$/;
const FROM_PER_USER_ANNUAL_NOTE =
  /^From \$(\d+(?:\.\d+)?)\/user\/mo billed annually \(([^)]+)\)$/;
const FROM_PER_USER_PLAN = /^From \$(\d+(?:\.\d+)?)\/user\/mo \(([^)]+)\)$/;
const PER_USER = /^\$(\d+(?:\.\d+)?)\/user\/mo$/;
const PER_USER_MONTH_WORD = /^\$(\d+(?:\.\d+)?)\/user\/month$/;
const PER_USER_ANNUAL_NOTE =
  /^\$(\d+(?:\.\d+)?)\/user\/mo billed annually \(([^)]+)\)$/;
const PER_USER_TIERED = /^\$(\d+(?:\.\d+)?)\/user\/mo, billed in tiers of five$/;
const MONTH_FOR_ONE = /^\$(\d+(?:\.\d+)?)\/month for one user$/;
const FROM_MONTH = /^From \$(\d+(?:\.\d+)?)\/mo$/;
const MONTH = /^\$(\d+(?:\.\d+)?)\/mo$/;
const MONTH_WORD = /^\$(\d+(?:\.\d+)?)\/month$/;
const MONTH_BILLED_ANNUAL = /^\$(\d+(?:\.\d+)?)\/mo billed annually$/;
const FROM_MONTH_BILLED_ANNUAL = /^From \$(\d+(?:\.\d+)?)\/mo billed annually$/;
const FROM_MONTH_ANNUAL = /^From \$(\d+(?:\.\d+)?)\/mo billed annually \(([^)]+)\)$/;
const FROM_MONTH_PLAN = /^From \$(\d+(?:\.\d+)?)\/mo \(([^)]+)\)$/;

function numeric(price: string): string | null {
  if (!/^(?:0|[1-9]\d*)(?:\.\d+)?$/.test(price)) return null;
  return price;
}

function offer(price: string, unitText: string, label: string): StructuredOffer | null {
  const parsed = numeric(price);
  if (parsed == null) return null;
  return { price: parsed, priceCurrency: "USD", unitText, description: label };
}

/**
 * Returns null when the label is not a single verified price.
 * Does not read the first number out of a longer sentence.
 */
export function structuredOfferFromStartingPrice(label: string): StructuredOffer | null {
  const text = label.trim();
  if (!text) return null;
  if (/~|\+|trial|quote|custom|included|pay-as-you-go|usage|verify|promo|\bor\b/i.test(text)) {
    return null;
  }

  if (FREE_EXACT.test(text) || FREE_FOR_USERS.test(text) || FREE_FOR_LOCATION.test(text)) {
    return { price: "0", priceCurrency: "USD", unitText: "free plan", description: text };
  }

  const patterns: Array<[RegExp, string]> = [
    [FROM_PER_USER_ANNUAL_NOTE, "user per month, billed annually"],
    [FROM_PER_USER_ANNUAL, "user per month, billed annually"],
    [PER_USER_ANNUAL_NOTE, "user per month, billed annually"],
    [FROM_PER_USER_PLAN, "user per month"],
    [FROM_PER_USER, "user per month"],
    [PER_USER_MONTH_WORD, "user per month"],
    [PER_USER, "user per month"],
    [PER_USER_TIERED, "user per month, billed in tiers of five"],
    [MONTH_FOR_ONE, "month for one user"],
    [FROM_MONTH_ANNUAL, "month, billed annually"],
    [FROM_MONTH_BILLED_ANNUAL, "month, billed annually"],
    [MONTH_BILLED_ANNUAL, "month, billed annually"],
    [FROM_MONTH_PLAN, "month"],
    [FROM_MONTH, "month"],
    [MONTH_WORD, "month"],
    [MONTH, "month"],
  ];

  for (const [pattern, unitText] of patterns) {
    const match = pattern.exec(text);
    if (!match) continue;
    return offer(match[1], unitText, text);
  }
  return null;
}
