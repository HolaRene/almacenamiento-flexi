import type { Metadata } from "next";
import { Poppins } from 'next/font/google'

import "./globals.css";
import React from "react";

const poppins = Poppins({
  weight: ['100', '200', '400', '500', "600", "800", "900"],
  variable: '--font-poppins',
  subsets: ['latin']
})



export const metadata: Metadata = {
  title: "AlmacenamientoSo",
  description: "Almacenamientososo que tú necesitas",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${poppins.variable} font-poppins antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
