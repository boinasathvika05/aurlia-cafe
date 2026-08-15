import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AURELIA CAFÉ — Specialty Coffee & Artisan Dining",
  description: "Specialty coffee, artisan food and good company in a warm, sophisticated editorial space in Jubilee Hills.",
  openGraph: {
    title: "AURELIA CAFÉ",
    description: "Specialty coffee, artisan food and good company.",
    url: "https://aureliacafe.com",
    siteName: "AURELIA CAFÉ",
    images: [
      {
        url: "https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&w=1200&q=80",
        width: 1200,
        height: 630,
        alt: "Aurelia Cafe Specialty Coffee",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="antialiased bg-espresso text-cream min-h-screen selection:bg-gold selection:text-espresso">
        {children}
      </body>
    </html>
  );
}
