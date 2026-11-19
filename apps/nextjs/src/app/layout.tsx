import type { Metadata } from "next";
import { Geist, Nunito } from "next/font/google";
import "./globals.css";
 
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});
 
const nunito = Nunito({
  variable: "--font-nunito",
  subsets: ["latin"],
  weight: ["700"],
});
 
export const metadata: Metadata = {
  title: "Station Météo",
  description: "Application de suivi météorologique",
};
 
/**
* Root layout component providing font variables and global styles.
*/
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
<html
      lang="fr"
      className={`${geistSans.variable} ${nunito.variable} h-full antialiased`}
>
<body className="min-h-full flex flex-col">{children}</body>
</html>
  );
}