import type { Metadata } from "next";
import { Barlow, Barlow_Condensed } from "next/font/google";
import { AppThemeProvider } from "@/components/theme/app-theme-provider";
import "./globals.css";

const barlow = Barlow({
  subsets: ["latin", "latin-ext"],
  weight: ["300", "400", "500"],
  variable: "--font-barlow",
});

const barlowCondensed = Barlow_Condensed({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "600", "700", "900"],
  variable: "--font-barlow-condensed",
});

export const metadata: Metadata = {
  title: "RiderTag — profil de urgență pentru motocicliști",
  description:
    "Înregistrează-te, completează date medicale și contact ICE, printează QR pe cască. În caz de accident, cineva poate scana și suna rapid.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ro"
      suppressHydrationWarning
      className={`${barlow.variable} ${barlowCondensed.variable} h-full`}
    >
      <body className="min-h-full bg-[var(--rt-canvas)] font-[family-name:var(--font-barlow)] font-light text-[var(--rt-text)] antialiased transition-colors duration-200">
        <AppThemeProvider>{children}</AppThemeProvider>
      </body>
    </html>
  );
}
