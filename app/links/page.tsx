import type { Metadata } from "next";
import { LinksPage } from "@/components/site/LinksPage";

export const metadata: Metadata = {
  title: "Links",
  alternates: { canonical: "/links" },
  robots: { index: false, follow: false },
};

export default function Page() {
  return <LinksPage />;
}
