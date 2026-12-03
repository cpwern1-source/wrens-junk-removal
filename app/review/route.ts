import { NextResponse } from "next/server";
import { business } from "@/lib/brand";

/**
 * Short, shareable review link. Point QR codes, text messages, truck magnets,
 * and email signatures at /review — it jumps straight to the Google review
 * form. Falls back to the Maps listing, then the homepage, if no review URL is
 * configured yet. Review *velocity* is the top local-ranking signal, so make
 * this link easy to hand out.
 */
export function GET() {
  const target = business.reviewUrl || business.googleBusinessUrl || business.url;
  return NextResponse.redirect(target, 302);
}
