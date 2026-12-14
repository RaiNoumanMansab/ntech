import type { Metadata } from "next";
import { Poppins, Roboto } from "next/font/google";
import SiteFooter from "./site-footer";
import SiteAssistant from "./site-assistant";
import { homeTitle, siteDescription, siteName, siteUrl } from "./seo";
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
  metadataBase: siteUrl,
  title: {
    default: homeTitle,
    template: `%s | ${siteName}`,
  },
  description: siteDescription,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${poppins.variable} ${roboto.variable} h-full antialiased`}
    >
      <body id="top" className="min-h-full flex flex-col">
        {children}
        <SiteFooter />
        <SiteAssistant />
      </body>
    </html>
  );
}
