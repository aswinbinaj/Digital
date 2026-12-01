import type { Metadata } from "next";
import { Big_Shoulders, Bricolage_Grotesque, DM_Mono } from "next/font/google";
import LenisProvider from "@/components/LenisProvider";
import "./globals.css";

const bigShoulders = Big_Shoulders({
  subsets: ["latin"],
  weight: "700",
  variable: "--font-big-shoulders",
});

const bricolageGrotesque = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-bricolage",
});

const dmMono = DM_Mono({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-dm-mono",
});

export const metadata: Metadata = {
  title: "Ashex Digital | Digital Growth Partner",
  description:
    "We build custom websites, online stores, SEO, and ad campaigns under a single growth partnership. Tailored for local and e-commerce businesses.",
  metadataBase: new URL("https://ashex.digital"),
  icons: {
    icon: "/icon.svg?v=2",
  },
  openGraph: {
    title: "Ashex Digital | Digital Growth Partner",
    description:
      "We build custom websites, online stores, SEO, and ad campaigns under a single growth partnership. Tailored for local and e-commerce businesses.",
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
    <html
      lang="en"
      className={`${bigShoulders.variable} ${bricolageGrotesque.variable} ${dmMono.variable}`}
    >
      <body className="antialiased min-h-screen bg-background text-text">
        <LenisProvider>
          {children}
        </LenisProvider>
      </body>
    </html>
  );
}
