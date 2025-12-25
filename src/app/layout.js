import { Inter } from "next/font/google";
import "./globals.css";
import ConditionalNavigation from "../components/ConditionalNavigation";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata = {
  title: "Food Aggregator Platform - Nigeria Market Price Data",
  description: "Join our network of verified data collectors to help gather accurate food price information from markets across Nigeria.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} antialiased font-inter`}
      >
        <ConditionalNavigation />
        {children}
      </body>
    </html>
  );
}
