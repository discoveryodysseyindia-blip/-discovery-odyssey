
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Car Rental Services | Discovery Odyssey Travel Group",
  description:
    "Book cars, SUVs, Innova Crysta, Tempo Travellers, Luxury Urbania, Mini Coaches and Volvo luxury coaches with Discovery Odyssey Travel Group.",
};

export default function CarRentalLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
