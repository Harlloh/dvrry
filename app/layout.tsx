import type { Metadata, Viewport } from "next";
import "@fontsource-variable/anybody/wdth.css";
import "@fontsource-variable/newsreader/opsz.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Dvrry",
  description: "Portfolio of the artist Dvrry, and details of Exhibition I.",
  openGraph: { title: "Dvrry", description: "Portfolio of the artist Dvrry.", type: "website" },
};

export const viewport: Viewport = {
  themeColor: "#fbfaf7",
  colorScheme: "light",
  viewportFit: "cover",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
