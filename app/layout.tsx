import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Million-Dollar Solo Idea Generator",
  description: "Generate unique, low-competition startup ideas you can build solo as a teen.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <main>{children}</main>
      </body>
    </html>
  );
}
