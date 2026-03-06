import type { Metadata } from "next";
import { Inter } from "next/font/google";
import localFont from "next/font/local"
import "./globals.css";
import Providers from "@/components/Providers";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const ceraPro = localFont({
  src: [
    { path: "../../public/fonts/cera-pro-regular.ttf", weight: "400", style: "normal" },
    { path: "../../public/fonts/Cera Pro Medium.otf", weight: "500", style: "normal" },
    { path: "../../public/fonts/Cera Pro Bold.otf", weight: "700", style: "normal" },
  ],
  variable: "--font-cera-pro",
})


export const metadata: Metadata = {
  title: "Eduhive",
  description: "Collect knowledge, build success",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${ceraPro.variable} antialiased`}
      >
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
