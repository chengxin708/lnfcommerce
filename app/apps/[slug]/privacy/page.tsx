import type { Metadata } from "next";
import type { ComponentType } from "react";
import { notFound } from "next/navigation";
import { LoopWalkerPrivacy } from "@/components/policies/LoopWalkerPrivacy";
import { products } from "@/lib/products";

// Apps whose privacy policy is hosted on this site at /apps/<slug>/privacy.
// Point the product's `privacyUrl` in lib/products.ts at that page.
const policies: Record<string, ComponentType> = {
  "loop-walker": LoopWalkerPrivacy,
};

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(policies).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/apps/[slug]/privacy">): Promise<Metadata> {
  const { slug } = await params;
  const product = products.find((p) => p.kind === "app" && p.slug === slug);
  return product ? { title: `${product.name} Privacy Policy` } : {};
}

export default async function AppPrivacyPage({ params }: PageProps<"/apps/[slug]/privacy">) {
  const Policy = policies[(await params).slug];
  if (!Policy) notFound();
  return <Policy />;
}
