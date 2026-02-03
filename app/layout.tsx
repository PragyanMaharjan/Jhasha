import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/app/context/CartContext";
<<<<<<< HEAD
import AuthGuard from "@/app/components/AuthGuard";
=======
>>>>>>> 704b3c221c69096f2ce18d74490131a98002e8ab

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Jhasha Restaurant",
  description: "Order your favorite dishes online",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
<<<<<<< HEAD
    <html lang="en" suppressHydrationWarning>
=======
    <html lang="en">
>>>>>>> 704b3c221c69096f2ce18d74490131a98002e8ab
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <CartProvider>
<<<<<<< HEAD
          <AuthGuard>
            {children}
          </AuthGuard>
=======
          {children}
>>>>>>> 704b3c221c69096f2ce18d74490131a98002e8ab
        </CartProvider>
      </body>
    </html>
  );
}
