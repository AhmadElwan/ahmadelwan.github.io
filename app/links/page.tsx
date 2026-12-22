import type { Metadata } from "next";
import { LinksPage } from "@/components/site/LinksPage";
import { gaId } from "@/lib/config";

export const metadata: Metadata = {
  title: "Links",
  alternates: { canonical: "/links" },
  robots: { index: false, follow: false },
};

export default function Page() {
  return <LinksPage showPrivacy={gaId !== ""} />;
}
