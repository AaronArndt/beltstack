import type { StructuredOffer } from "@/lib/editorial/structuredOffer";

/**
 * SoftwareApplication JSON-LD without AggregateRating.
 * BeltStack scores are a single editorial evaluation, not an aggregated
 * user-review average — those belong on Review + Rating in ReviewTemplate.
 * Offer.price is included only when it is already a numeric amount.
 */
export function softwareApplicationJsonLd(input: {
  name: string;
  url: string;
  description?: string;
  applicationCategory?: string;
  offers?: StructuredOffer;
  id?: string;
}): Record<string, unknown> {
  const schema: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: input.name,
    applicationCategory: input.applicationCategory ?? "BusinessApplication",
    operatingSystem: "Web",
    url: input.url,
  };
  if (input.id) schema["@id"] = input.id;
  if (input.description) schema.description = input.description;
  const price = input.offers?.price;
  if (input.offers && /^(?:0|[1-9]\d*)(?:\.\d+)?$/.test(price ?? "")) {
    const offer: Record<string, unknown> = {
      "@type": "Offer",
      price: input.offers.price,
      priceCurrency: input.offers.priceCurrency,
      url: input.url,
    };
    const specification: Record<string, unknown> = {
      "@type": "UnitPriceSpecification",
      price: input.offers.price,
      priceCurrency: input.offers.priceCurrency,
      unitText: input.offers.unitText,
    };
    offer.priceSpecification = specification;
    if (input.offers.description) offer.description = input.offers.description;
    schema.offers = offer;
  }
  return schema;
}
