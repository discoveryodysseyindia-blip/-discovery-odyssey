import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Discovery Odyssey Travel Group",
    template: "%s | Discovery Odyssey Travel Group",
  },
  description:
    "Tour packages and vehicle rental across South India and beyond. Choose from private cars to 49-seater coaches and send your enquiry on WhatsApp.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}