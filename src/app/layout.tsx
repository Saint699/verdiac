import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import { MotionProvider } from "@/components/MotionProvider";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Verdiac — Leading the Shift to Renewable Power",
  description:
    "At Verdiac, we empower communities and industries with renewable energy innovations.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={poppins.variable}>
      <body className="font-sans antialiased bg-white text-[#003034]">
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
