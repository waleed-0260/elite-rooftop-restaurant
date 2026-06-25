import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Elite Rooftop Restaurant — Dining Above the City | Multan",
  description:
    "Multan's premium rooftop dining experience at Mall of Cantt. Enjoy authentic Pakistani cuisine, BBQ, and fine dining with breathtaking city views. Open 12 PM – 1 AM.",
  keywords: "rooftop restaurant Multan, Elite Rooftop, Mall of Cantt dining, fine dining Multan, Pakistani BBQ",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,600;0,700;1,400&family=DM+Sans:wght@300;400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-full flex flex-col bg-elite-dark text-elite-cream font-sans">
        {children}
      </body>
    </html>
  );
}
