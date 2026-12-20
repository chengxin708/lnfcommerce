import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";

// Little Field Guide app links: lnfcommerce.com/a/<id> opens one subject (yak, t-rex …) or one
// section (dogs, vehicles …) in the app; the app works out which page to show. With the app installed, iOS (apple-app-site-association)
// and Android (assetlinks.json) open the app straight away and this route never runs. Without it,
// the visitor goes on to /get/little-field-guide, which picks the right store for the device.
export async function GET(request: NextRequest) {
  const to = new URL("/get/little-field-guide", request.nextUrl.origin);
  to.searchParams.set("s", "applink");
  const res = NextResponse.redirect(to, 302);
  res.headers.set("Cache-Control", "no-store");
  return res;
}
