import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL
  ? process.env.NEXT_PUBLIC_SITE_URL
  : process.env.VERCEL_URL
    ? `https://${process.env.VERCEL_URL}`
    : "http://localhost:3000";

export const metadata: Metadata = {
  title: "Botirbek To’lqinov — Software Engineer & Cyber Security Enthusiast",
  description:
    "Portfolio of Botirbek To’lqinov, a Python backend, DevOps, and security-focused software engineer.",
  metadataBase: new URL(siteUrl),
  icons: {
    icon: "/icon.svg",
  },
  openGraph: {
    title: "Botirbek To’lqinov — Software Engineer & Cyber Security Enthusiast",
    description:
      "Python backend, DevOps, and security-focused software engineer building secure-by-design products.",
    type: "website",
    locale: "en_US",
    siteName: "Botirbek To’lqinov Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Botirbek To’lqinov — Software Engineer & Cyber Security Enthusiast",
    description:
      "Portfolio of Botirbek To’lqinov, focused on backend engineering, DevOps, and ethical hacking.",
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
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} dark h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full bg-slate-50 text-slate-950 dark:bg-[#030711] dark:text-white">
        <Script id="theme-init" strategy="beforeInteractive">
          {`
            try {
              const theme = localStorage.getItem('theme');
              const useDark = theme ? theme === 'dark' : true;
              document.documentElement.classList.toggle('dark', useDark);
            } catch (_) {
              document.documentElement.classList.add('dark');
            }
          `}
        </Script>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
