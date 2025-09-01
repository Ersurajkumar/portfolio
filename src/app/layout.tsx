import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Suraj Kumar - MEAN/MERN Stack Developer",
  description: "Dedicated MEAN stack developer with 3.5 years of experience in developing robust and scalable web applications. Proficient in Node.js, Express.js, MongoDB, Angular, and React.",
  keywords: ["MEAN Stack", "MERN Stack", "Full Stack Developer", "React", "Angular", "Node.js", "MongoDB", "Express.js", "TypeScript", "AWS", "Socket.io"],
  authors: [{ name: "Suraj Kumar" }],
  creator: "Suraj Kumar",
  openGraph: {
    title: "Suraj Kumar - MEAN/MERN Stack Developer",
    description: "Dedicated MEAN stack developer with 3.5 years of experience in developing robust and scalable web applications.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}
