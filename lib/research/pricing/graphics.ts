/**
 * Publication SVGs for the 2026 pricing study.
 * Labels and figures are read from the public study object. This file does not
 * store a second set of research results.
 */

import { SITE_URL } from "@/lib/site";
import {
  formatUsd,
  getPricingStudyPublication,
  PRICING_STUDY_PATH,
  type PricingStudyPublication,
} from "@/lib/research/pricing/publication";

export const PRICING_STUDY_GRAPHICS = [
  "key-findings",
  "field-service-visibility",
  "category-snapshots",
] as const;

export type PricingStudyGraphic = (typeof PRICING_STUDY_GRAPHICS)[number];

const NAVY = "#1A2D48";
const EMERALD = "#10B981";
const SLATE = "#57534E";
const LINE = "#E7E5E4";
const CANVAS = "#F5F5F4";
const WIDTH = 1200;

export function pricingStudyGraphicFilename(graphic: PricingStudyGraphic): string {
  return `beltstack-${graphic}-2026.svg`;
}

export function isPricingStudyGraphic(value: string): value is PricingStudyGraphic {
  return (PRICING_STUDY_GRAPHICS as readonly string[]).includes(value);
}

export function renderPricingStudyGraphic(graphic: PricingStudyGraphic): string {
  const study = getPricingStudyPublication();
  if (graphic === "key-findings") return keyFindingsSvg(study);
  if (graphic === "field-service-visibility") return fieldServiceSvg(study);
  return categorySnapshotsSvg(study);
}

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function money(amount: number | null): string {
  return amount == null ? "n/a" : formatUsd(amount);
}

function sourceLines(study: PricingStudyPublication): string[] {
  return [
    `Source: BeltStack 2026 Advertised vs. Usable Pricing Study. Prices verified ${study.verifiedDisplay}.`,
    `${SITE_URL}${PRICING_STUDY_PATH}`,
  ];
}

function svgDocument(height: number, body: string): string {
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${WIDTH}" height="${height}" viewBox="0 0 ${WIDTH} ${height}" role="img">
  <rect width="${WIDTH}" height="${height}" fill="#FFFFFF"/>
  ${body}
</svg>
`;
}

function text(
  x: number,
  y: number,
  value: string,
  options: { size?: number; fill?: string; weight?: number } = {},
): string {
  const size = options.size ?? 16;
  const fill = options.fill ?? NAVY;
  const weight = options.weight ?? 400;
  return `<text x="${x}" y="${y}" fill="${fill}" font-family="Arial, Helvetica, sans-serif" font-size="${size}" font-weight="${weight}">${escapeXml(value)}</text>`;
}

function keyFindingsSvg(study: PricingStudyPublication): string {
  const cards = [
    {
      value: `${study.comparable.numerator} of ${study.comparable.denominator}`,
      label: "Advertised plan is not the usable plan",
      note: "Products with both a public advertised price and a public usable price that needed a different named plan for the smaller scenario.",
    },
    {
      value: `${study.fsmQuote.numerator} of ${study.fsmQuote.denominator}`,
      label: "Field-service usable price is a quote",
      note: `Only ${study.fsmVisibility.public} of ${study.fsmQuote.denominator} had a public usable dollar value. Dollar medians from that subset are not a typical industry cost.`,
    },
    {
      value: `${study.schedulingFree.survivors.length} of ${study.schedulingFree.advertised}`,
      label: "Free scheduling plan still usable at 5 staff",
      note:
        study.schedulingFree.survivors.length > 0
          ? `Among scheduling products advertising an ongoing free plan: ${study.schedulingFree.survivors.join(", ")}.`
          : "Among scheduling products advertising an ongoing free plan.",
    },
  ];
  const cardWidth = 352;
  const cardsSvg = cards
    .map((card, index) => {
      const x = 48 + index * (cardWidth + 24);
      return `
        <rect x="${x}" y="168" width="${cardWidth}" height="250" rx="8" fill="${CANVAS}" stroke="${LINE}"/>
        ${text(x + 20, 214, card.value, { size: 36, weight: 700 })}
        ${text(x + 20, 252, card.label, { size: 16, weight: 700 })}
        ${wrapText(card.note, x + 20, 284, 28, { size: 14, fill: SLATE, maxChars: 38 })}
      `;
    })
    .join("");
  const height = 560;
  return svgDocument(
    height,
    `
    ${text(48, 56, "Advertised vs. usable software pricing", { size: 32, weight: 700 })}
    ${text(48, 92, `${study.products} products BeltStack reviews · ${study.categories} categories · Not a market census`, { size: 16, fill: SLATE })}
    ${text(48, 120, `Prices verified ${study.verifiedDisplay}. US public list prices. Scenarios differ by category.`, { size: 16, fill: SLATE })}
    ${cardsSvg}
    ${text(48, 460, "Do not rank software categories by median cost. The scenarios are not economically equivalent.", { size: 15, fill: SLATE })}
    ${text(48, 496, sourceLines(study)[0], { size: 14, fill: NAVY, weight: 700 })}
    ${text(48, 522, sourceLines(study)[1], { size: 14, fill: EMERALD })}
    `,
  );
}

function fieldServiceSvg(study: PricingStudyPublication): string {
  const buckets = [
    { label: "Public usable price", n: study.fsmVisibility.public, names: namesFor(study, "public"), fill: EMERALD },
    { label: "Quote required", n: study.fsmVisibility.quote, names: namesFor(study, "quote"), fill: NAVY },
    { label: "Price unavailable or not disclosed", n: study.fsmVisibility.unavailable, names: namesFor(study, "unavailable"), fill: "#A8A29E" },
    { label: "Doesn't meet this workflow", n: study.fsmVisibility.doesntMeet, names: namesFor(study, "doesnt-meet"), fill: "#D6D3D1" },
  ];
  const total = buckets.reduce((sum, bucket) => sum + bucket.n, 0);
  const barX = 48;
  const barY = 168;
  const barW = 1104;
  const barH = 48;
  let cursor = barX;
  const segments = buckets
    .filter((bucket) => bucket.n > 0 && total > 0)
    .map((bucket) => {
      const width = (bucket.n / total) * barW;
      const segment = `<rect x="${cursor}" y="${barY}" width="${width}" height="${barH}" fill="${bucket.fill}"/>`;
      const label =
        width > 36
          ? text(cursor + 12, barY + 30, String(bucket.n), {
              size: 16,
              weight: 700,
              fill: bucket.fill === "#D6D3D1" || bucket.fill === "#A8A29E" ? NAVY : "#FFFFFF",
            })
          : "";
      cursor += width;
      return segment + label;
    })
    .join("");
  const rows = buckets
    .map((bucket, index) => {
      const y = 256 + index * 56;
      const names = bucket.names.length > 0 ? bucket.names.join(", ") : "None";
      return `
        ${text(48, y, `${bucket.label}: ${bucket.n} of ${total}`, { size: 16, weight: 700 })}
        ${text(48, y + 22, names, { size: 15, fill: SLATE })}
      `;
    })
    .join("");
  const smaller = money(study.fsmMedians.smaller.median);
  const larger = money(study.fsmMedians.larger.median);
  const limitation = `Public-price medians of ${smaller} (1 office + 4 field) and ${larger} (2 office + 8 field) use ${study.fsmMedians.smaller.numericN} of ${study.fsmMedians.smaller.n} products. They are not a typical cost of field-service software.`;
  const height = 668;
  return svgDocument(
    height,
    `
    ${text(48, 52, "Field-service pricing visibility", { size: 32, weight: 700 })}
    ${text(48, 90, `${total} BeltStack-reviewed field-service products · Prices verified ${study.verifiedDisplay}`, { size: 16, fill: SLATE })}
    ${text(48, 118, "Counts show whether a usable workflow price is public. This is not a market census.", { size: 16, fill: SLATE })}
    <rect x="${barX}" y="${barY}" width="${barW}" height="${barH}" fill="${LINE}"/>
    ${segments}
    ${rows}
    <rect x="48" y="488" width="1104" height="88" rx="8" fill="#FFF7ED" stroke="#FDBA74"/>
    ${wrapText(limitation, 68, 520, 24, { size: 16, weight: 700, maxChars: 96 })}
    ${text(48, 608, sourceLines(study)[0], { size: 14, weight: 700 })}
    ${text(48, 632, sourceLines(study)[1], { size: 14, fill: EMERALD })}
    `,
  );
}

function categorySnapshotsSvg(study: PricingStudyPublication): string {
  const rows = [
    `CRM, 5 seats: usable median ${money(study.crm.five.median)}. 10 seats: ${money(study.crm.ten.median)}. Numeric N=${study.crm.numericN}.`,
    `Full-service payroll, 5 employees: usable median ${money(study.payroll.five.median)}. 10 employees: ${money(study.payroll.ten.median)}. Numeric N=${study.payroll.numericN} of ${study.payroll.fullServiceN}.`,
    `Invoicing: ${study.invoicing.sameNamedPlan} of ${study.invoicing.comparableN} used the advertised named plan. Median ${money(study.invoicing.median.median)}. Numeric N=${study.invoicing.numericN}.`,
    `Scheduling: ${study.schedulingFree.survivors.length} of ${study.schedulingFree.advertised} advertised free plans stayed free and usable at five staff calendars.`,
  ];
  const body = rows
    .map((row, index) => {
      const y = 188 + index * 72;
      return `
        <rect x="48" y="${y - 28}" width="1104" height="60" rx="8" fill="${CANVAS}"/>
        ${text(68, y + 8, row, { size: 16 })}
      `;
    })
    .join("");
  const height = 560;
  return svgDocument(
    height,
    `
    ${text(48, 52, "Selected category snapshots", { size: 32, weight: 700 })}
    ${text(48, 90, `${study.products} products · ${study.categories} categories · Prices verified ${study.verifiedDisplay}`, { size: 16, fill: SLATE })}
    ${text(48, 122, "Each line is one category scenario. These medians cannot be compared with each other.", { size: 16, fill: SLATE })}
    ${body}
    ${text(48, 480, "Quote, missing, and conflicting prices are excluded from medians and are not recorded as $0.", { size: 15, fill: SLATE })}
    ${text(48, 514, sourceLines(study)[0], { size: 14, weight: 700 })}
    ${text(48, 538, sourceLines(study)[1], { size: 14, fill: EMERALD })}
    `,
  );
}

function namesFor(
  study: PricingStudyPublication,
  bucket: "public" | "quote" | "unavailable" | "doesnt-meet",
): string[] {
  return study.fsmVisibility.members.filter((member) => member.bucket === bucket).map((member) => member.productName);
}

function wrapText(
  value: string,
  x: number,
  y: number,
  lineHeight: number,
  options: { size?: number; fill?: string; weight?: number; maxChars: number },
): string {
  const words = value.split(" ");
  const lines: string[] = [];
  let current = "";
  for (const word of words) {
    const next = current ? `${current} ${word}` : word;
    if (next.length > options.maxChars && current) {
      lines.push(current);
      current = word;
    } else {
      current = next;
    }
  }
  if (current) lines.push(current);
  return lines
    .map((line, index) => text(x, y + index * lineHeight, line, options))
    .join("");
}
