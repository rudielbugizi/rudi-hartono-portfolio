import type { Metadata } from "next";
import "./globals.css";
import SiteShell from "./components/site-shell";
export const metadata: Metadata = {
 title: "Rudi Hartono — Personal Website",
 description: "Pendidikan, teknologi, kepemimpinan, dan entrepreneurship.",
 metadataBase: new URL("https://rudielbugizi.vercel.app"),
 icons: { icon: "/logo-RH.png", apple: "/logo-RH.png" }
};
export default function RootLayout({children}:{children:React.ReactNode}) {
 return <html lang="id"><body><SiteShell>{children}</SiteShell></body></html>;
}
