import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Lora } from "next/font/google";
import "./globals.css";
import ServiceWorkerRegistrar from "./ServiceWorkerRegistrar";

const lora = Lora({
  subsets: ["latin"],
  variable: "--font-lora"
});

export const metadata: Metadata = {
  title: "The Well",
  description: "A mindful, installable breathing experience.",
  icons: {
    icon: [{ url: "/icons/icon-192.svg" }]
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <body className={`${lora.variable} h-full font-sans antialiased`}>
        <ServiceWorkerRegistrar />
        {children}
      </body>
    </html>
  );
}

