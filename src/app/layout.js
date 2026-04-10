import { Abril_Fatface, Outfit } from "next/font/google";
import "./globals.css";

const abrilFatface = Abril_Fatface({
  variable: "--font-abril",
  subsets: ["latin"],
  weight: "400",
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["300", "400", "500"],
});

export const metadata = {
  title: "Pulpo Studio — Motion & Branding Studio",
  description: "We make brands come alive. Animated identities and motion graphics.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${abrilFatface.variable} ${outfit.variable} h-full`}>
      <body className="min-h-full flex flex-col bg-[#f0ede8]">{children}</body>
    </html>
  );
}export const metadata = {
  // lo que ya tengas...
  icons: {
    icon: "/favicon.svg",
  },
}