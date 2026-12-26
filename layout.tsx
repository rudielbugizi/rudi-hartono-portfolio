import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Rudi Hartono — Education, Technology & Leadership",
  description: "Portofolio pribadi Rudi Hartono: pendidikan, teknologi, kepemimpinan, dan perkoperasian.",
  metadataBase: new URL("https://rudielbugizi.my.id"),
  openGraph: {
    title: "Rudi Hartono — Personal Portfolio",
    description: "Membangun gagasan, menggerakkan perubahan, dan menghadirkan dampak.",
    type: "website"
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="id"><body>{children}</body></html>;
}
