import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "GoLive Local | Cinematic Websites for Local Businesses",
  description:
    "GoLive Local builds premium, high-converting websites for local service businesses. Cinematic design. Real results. Your brand, elevated.",
  keywords: [
    "local business website design",
    "cinematic web design",
    "high-converting websites",
    "local SEO",
    "website redesign",
    "small business web design",
  ],
  openGraph: {
    title: "GoLive Local | Cinematic Websites for Local Businesses",
    description:
      "Premium, high-converting websites for local service businesses. Your brand, elevated.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
