import type { NextRequest } from "next/server";
import { NextResponse, after } from "next/server";
import { products, productPath } from "@/lib/products";
import { site } from "@/lib/site";

// One link (and one QR code) that works for any phone: /get/<slug> sends an iPhone or iPad
// to the App Store, an Android device to Google Play, and everything else to the product page.
// The "Share QR code" button on a listing page encodes this link.
//
// ?s=<source> says where the visitor came from: yt, tt, ig, xhs, x, rd, or a QR code such as
// yt-qr. Google Play keeps it as a UTM campaign (Play Console: Acquisition reports, by UTM
// source). The App Store tracks campaigns only with the team's provider token, so the iPhone
// link stays unchanged until that token is added here.
const SOURCE = /^[a-z0-9][a-z0-9-]{0,31}$/;

// Link-preview crawlers (X, Threads, Facebook, Slack …) and other bots fetch the link too.
// They are still counted, but flagged, so reports can leave them out.
const BOT = /bot|crawl|spider|preview|facebookexternalhit|meta-externalagent|embedly|slack|discord|telegram|whatsapp|curl|wget|python|headless/i;

// Each visit is recorded in the lnf-clicks Cloudflare Worker (D1 database) after the redirect
// has been sent, so logging never slows the visitor down. Without CLICKS_URL / CLICKS_SECRET
// (local dev) nothing is sent.
async function recordClick(click: Record<string, string | boolean | null>) {
  const url = process.env.CLICKS_URL;
  const secret = process.env.CLICKS_SECRET;
  if (!url || !secret) return;
  try {
    await fetch(url, {
      method: "POST",
      headers: { authorization: `Bearer ${secret}`, "content-type": "application/json" },
      body: JSON.stringify(click),
      signal: AbortSignal.timeout(3000),
    });
  } catch {
    // a lost click is better than a failed redirect
  }
}

function withSource(googlePlay: string, source: string): string {
  const url = new URL(googlePlay);
  const medium = source.endsWith("-qr") ? "qr" : "social";
  url.searchParams.set("referrer", `utm_source=${source}&utm_medium=${medium}&utm_campaign=get-link`);
  return url.toString();
}

export async function GET(request: NextRequest, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = products.find((p) => p.slug === slug);
  if (!product) return NextResponse.redirect(new URL("/", site.url), 302);

  const ua = request.headers.get("user-agent") ?? "";
  // iPadOS reports itself as a Mac; only touch Macs ("Mobile" in the UA) are iPads.
  const apple = /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && /Mobile/.test(ua));
  const android = /Android/i.test(ua);
  const page = new URL(productPath(product), site.url).toString();
  const s = request.nextUrl.searchParams.get("s")?.toLowerCase() ?? "";
  const source = SOURCE.test(s) ? s : null;
  const googlePlay = product.links.googlePlay && source ? withSource(product.links.googlePlay, source) : product.links.googlePlay;
  const target = (apple && product.links.appStore) || (android && googlePlay) || page;

  let referer: string | null = null;
  try {
    referer = new URL(request.headers.get("referer") ?? "").host || null;
  } catch {}
  after(() =>
    recordClick({
      slug: product.slug,
      source,
      device: apple ? "ios" : android ? "android" : "desktop",
      target: target === page ? "page" : apple ? "appstore" : "play",
      country: request.headers.get("x-vercel-ip-country"),
      bot: BOT.test(ua),
      referer,
      ua: ua.slice(0, 200),
    }),
  );

  const res = NextResponse.redirect(target, 302);
  res.headers.set("Cache-Control", "no-store"); // the answer depends on the device
  res.headers.set("Vary", "User-Agent");
  return res;
}
