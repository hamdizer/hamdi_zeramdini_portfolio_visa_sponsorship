import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Hamdi Zeramdini — Full Stack Developer · Open to Relocation",
  description:
    "Full Stack Developer based in Tunisia, actively seeking visa-sponsored roles in Europe and the UK. 3+ years building production-grade web applications across healthcare, real estate, SaaS and training platforms.",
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
