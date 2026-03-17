import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Happy Birthday Kunja 🎂💖",
  description: "A special birthday celebration made with love, just for you, my darling Kunja. Wishing you the most magical birthday ever! 💕",
  keywords: ["birthday", "love", "celebration", "special", "happy birthday"],
  openGraph: {
    title: "Happy Birthday Kunja 🎂💖",
    description: "A special birthday celebration made with love, just for you! 💕",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Dancing+Script:wght@400;500;600;700&family=Playfair+Display:ital,wght@0,400;0,500;0,700;1,400;1,500&family=Inter:wght@300;400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased w-full min-h-screen">
        {children}
      </body>
    </html>
  );
}
