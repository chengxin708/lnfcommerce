import type { Metadata } from "next";
import { Moderate } from "./Moderate";

export const metadata: Metadata = {
  title: "Review a report",
  robots: { index: false, follow: false },
};

// Loop Walker community moderation (D119 in the app repo). Opened from the report email; the
// signed link in the URL fragment decides one case and never reaches this site's server.
export default function ModeratePage() {
  return (
    <article className="wrap prose py-12">
      <h1>Review a report</h1>
      <Moderate />
    </article>
  );
}
