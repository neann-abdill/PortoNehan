import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, IBM_Plex_Mono, Instrument_Serif } from "next/font/google";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  variable: "--font-plex",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "NEHAN — Creative Developer",
  description:
    "Nehan Abdillah is a student developer in Indonesia exploring frontend development, UI/UX, and thoughtful digital experiences.",
  metadataBase: new URL("https://nehan.dev"),
  openGraph: {
    title: "NEHAN — Creative Developer",
    description:
      "A developer who enjoys turning ideas into thoughtful digital experiences.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#f1ede4",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${bricolage.variable} ${instrumentSerif.variable} ${ibmPlexMono.variable}`}
    >
      <body className="bg-paper font-body text-ink antialiased">{children}</body>
    </html>
  );
}
