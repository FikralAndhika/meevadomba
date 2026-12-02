import type { Metadata } from "next";
import { AdminProvider } from "@/lib/admin-context";
import "@/lib/suppress-hydration-warning"; // Suppress hydration warnings from browser extensions
import "./globals.css";

export const metadata: Metadata = {
  title: "Meeva Jaya Qurban - Domba Qurban Berkualitas & Terpercaya",
  description: "Penyedia domba qurban terpercaya dengan jaminan sehat, sudah poel, dan sesuai syariat. Melayani pengiriman ke seluruh Jabodetabek.",
  keywords: "domba qurban, jual domba qurban, domba garut, domba merino, qurban 2027, hewan qurban",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" suppressHydrationWarning>
      <body suppressHydrationWarning>
        <AdminProvider>
          {children}
        </AdminProvider>
      </body>
    </html>
  );
}
