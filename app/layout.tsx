import type { Metadata } from "next";
// Import font Outfit dari Google Fonts
import { Outfit } from "next/font/google"; 
import "./globals.css";

// Setup font
const outfit = Outfit({
  subsets: ["latin"],
  display: "swap",
  // Kita buat variable CSS agar bisa dibaca oleh globals.css tadi
  variable: "--font-outfit", 
});

export const metadata: Metadata = {
  title: "AURA | Pure Motion",
  description: "Minimalist Footwear Engineering",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      {/* Terapkan variable font ke body */}
      <body className={`${outfit.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}