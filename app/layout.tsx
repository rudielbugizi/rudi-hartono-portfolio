
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Rudi Hartono — Personal Portfolio",
  description:
    "Portofolio pribadi Rudi Hartono: pendidikan, teknologi, kepemimpinan, dan entrepreneurship.",
  metadataBase: new URL("https://rudielbugizi.vercel.app"),
  icons: {
    icon: "/logo-RH.png",
    apple: "/logo-RH.png"
  },
  openGraph: {
    title: "Rudi Hartono — Personal Portfolio",
    description:
      "Membangun gagasan, menggerakkan perubahan, dan menghadirkan dampak.",
    type: "website"
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
