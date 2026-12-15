import {
  isPricingStudyGraphic,
  PRICING_STUDY_GRAPHICS,
  pricingStudyGraphicFilename,
  renderPricingStudyGraphic,
} from "@/lib/research/pricing/graphics";

export const dynamic = "force-static";
export const dynamicParams = false;

type Props = { params: Promise<{ graphic: string }> };

export function generateStaticParams() {
  return PRICING_STUDY_GRAPHICS.map((graphic) => ({ graphic }));
}

export async function GET(_request: Request, { params }: Props) {
  const { graphic } = await params;
  if (!isPricingStudyGraphic(graphic)) {
    return new Response("Not found", { status: 404 });
  }
  const svg = renderPricingStudyGraphic(graphic);
  return new Response(svg, {
    headers: {
      "Content-Type": "image/svg+xml; charset=utf-8",
      "Content-Disposition": `attachment; filename="${pricingStudyGraphicFilename(graphic)}"`,
      "Cache-Control": "public, max-age=3600",
      "X-Robots-Tag": "noindex",
    },
  });
}
