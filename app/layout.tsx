import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "One Percent Club Prototype",
  description: "A deployment-ready Next.js prototype based on the rebrand PDF.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
