import type { Metadata } from "next";
import { Space_Grotesk } from 'next/font/google';
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['400', '500', '700'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: "Sushi counter",
  description: "Eating sushi with friends has become a real challenge.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        // className={`${spaceGrotesk.className} overflow-hidden antialiased bg-[#fa8072]`}
        className={`${spaceGrotesk.className} antialiased bg-[#fa8072]`}
      >
        {children}
      </body>
    </html>
  );
}
