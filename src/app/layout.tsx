import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";

export const metadata: Metadata = {
  title: "Free Unit Converter - Temperature, Length, Weight, Volume",
  description: "Free online unit converter tool. Convert temperature (Celsius, Fahrenheit, Kelvin), length (km, m, cm, mm, miles, feet, inches, yards), weight (kg, g, mg, lb, oz, metric ton), and volume (L, mL, m3, gallons, fl oz, cups) instantly.",
  keywords: "unit converter, temperature converter, length converter, weight converter, volume converter, celsius to fahrenheit, km to miles, kg to pounds, liters to gallons, free online converter",
  openGraph: {
    title: "Free Unit Converter - Temperature, Length, Weight, Volume",
    description: "Convert temperature, length, weight, and volume units instantly. Free online tool with real-time results.",
    url: "https://unit-converter-one.vercel.app",
    siteName: "Unit Converter",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Free Unit Converter - Temperature, Length, Weight, Volume",
    description: "Convert temperature, length, weight, and volume units instantly. Free online tool.",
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
    <html lang="en">
      <head>
        <Script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-5465424458531466"
          crossOrigin="anonymous"
          strategy="afterInteractive"
        />
      </head>
      <body className="bg-gray-50 text-gray-900 antialiased">
        {children}
      </body>
    </html>
  );
}
