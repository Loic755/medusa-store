import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Medusa Storefront",
  description: "Custom e-commerce storefront powered by MedusaJS",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
