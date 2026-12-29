import type { Metadata } from "next";
import "./globals.css";

const site =
  process.env.NEXT_PUBLIC_SITE_URL || "https://bati-portfolio.vercel.app";
const title = "Bati Jano — Full-stack developer & UI/UX designer";
const description =
  "Explore Bati Jano’s full-stack projects and UI/UX case studies, from a personal finance tracker in Ethiopian birr to mobile booking experiences.";

export const metadata: Metadata = {
  metadataBase: new URL(site),
  title: { default: title, template: "%s | Bati Jano" },
  description,
  authors: [{ name: "Bati Jano" }],
  icons: { icon: "/favicon.ico" },
  openGraph: {
    title,
    description,
    type: "website",
    images: [
      {
        url: "/finance/overview.png",
        alt: "Folio, a finance tracker by Bati Jano",
      },
    ],
  },
};

const themeInit =
  "try{if(localStorage.getItem('theme')==='light') document.documentElement.classList.add('light')}catch{}";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInit }} />
        <link
          rel="preload"
          href="/fonts/instrument-400.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          href="/fonts/instrument-600.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
      </head>
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <div aria-hidden="true" className="atmosphere" />
        {children}
      </body>
    </html>
  );
}
