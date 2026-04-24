import type { ReactNode } from "react";
import "./globals.css";

// Root layout is intentionally minimal — html/body with lang are rendered
// in [locale]/layout.tsx so that lang={locale} is always correct.
export default function RootLayout({ children }: { children: ReactNode }) {
  return children;
}
