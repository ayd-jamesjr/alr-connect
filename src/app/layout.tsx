import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ALR Connect | Association of Liberians in Rwamagana",
  description: "The official digital platform connecting the Association of Liberians in Rwamagana community.",
  applicationName: "ALR Connect"
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
