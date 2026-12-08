import type { Metadata } from "next";
import { Instrument_Serif, Inter, Space_Mono } from "next/font/google";
import "./globals.css";

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-serif",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
});

const spaceMono = Space_Mono({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: "Lorraine Nguyen — Celestial Field Notes",
  description:
    "Computer Science & Statistics student at Bryn Mawr College exploring creative coding, generative systems, and UI/UX.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${instrumentSerif.variable} ${inter.variable} ${spaceMono.variable}`}
    >
      <body className="bg-[#0B1021] text-[#F1EDE4] font-sans antialiased selection:bg-[#E8D5B5]/20 selection:text-[#E8D5B5]">
        {children}
      </body>
    </html>
  );
}