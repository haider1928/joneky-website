import type { Metadata } from "next";
import "@fontsource/cormorant-garamond/500.css";
import "@fontsource/jost/400.css";
import "@fontsource/jost/500.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "JONEKEY: perfumes made in Lahore",
  description: "Noir and Elixir perfumes in glass bottles, with testers so you can try before you buy.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>{children}</body></html>;
}
