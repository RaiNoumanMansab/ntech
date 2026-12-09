import type { Metadata } from "next";
import { Poppins, Roboto } from "next/font/google";
import SiteFooter from "./site-footer";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-poppins",
  weight: "500",
  subsets: ["latin"],
});

const roboto = Roboto({
  variable: "--font-roboto",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Soft Hill Technology | Software Design & Development",
    template: "%s | Soft Hill Technology",
  },
  description: "Soft Hill Technology builds custom software, web and mobile apps, business systems and integrations.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${poppins.variable} ${roboto.variable} h-full antialiased`}
    >
      <body id="top" className="min-h-full flex flex-col">
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
