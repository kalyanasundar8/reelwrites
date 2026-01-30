import Navbar from "@/shared/components/Navbar";
import { Metadata } from "next";
import { Nunito_Sans } from "next/font/google";
import React from "react";

const nunitoSans= Nunito_Sans({
  variable: "--font-nunito-sans",
  subsets: ["latin"],
  weight: ["400", "900"],
});

export const metadata: Metadata = {
  title: "Blog Site",
  description: "Blog site for everyone",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
      <div className={`${nunitoSans.variable} antialiased`}>
        <Navbar />
        {children}
      </div>
  );
}
