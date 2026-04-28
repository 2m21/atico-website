import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ATICO",
  description: "Hi, we are ATICO, a videogame studio based in Madrid, Spain. We are the developers behind the roguelite game Die in the Dungeon.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
    >
      <head>
        <style>
          @import url('https://fonts.googleapis.com/css2?family=Jersey+10&family=Jersey+15&display=swap');
        </style>
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
