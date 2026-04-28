import type { Metadata } from "next";
import BackgroundCanvas from "@/components/BackgroundCanvas";
import "./globals.css";

export const metadata: Metadata = {
  title: "Glass and Lens | Precision Optical Manufacturing",
  description: "Ultra-premium B2B portal for optical manufacturing in Fes."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <BackgroundCanvas />
        {children}
      </body>
    </html>
  );
}
