import type { Metadata } from "next";
import "./globals.css";
import { Header } from "./components/Header";
import { Inter, Playfair_Display } from "next/font/google";

export const metadata: Metadata = {
  title: "The Zoo",
  description: "Created by Medieinstitutet",
};

const inter = Inter({
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  style: ["normal"],
  variable: "--font-playfair",
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfair.variable} h-full antialiased`}>
      <body className="font-sans min-h-full flex flex-col text-white bg-teal-900">
        <Header />
        <main className="flex-grow flex flex-col">{children}</main>
      </body>
    </html>
  );
}
