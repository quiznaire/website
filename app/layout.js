import "./globals.css";

export const metadata = {
  metadataBase: new URL("https://quiznaire.in"),
  title: "Quiznaire — Where Knowledge Gets Rewarded",
  description:
    "Prove what you know — in any subject. The Quiznaire app for iOS, Android and desktop is a competitive knowledge platform covering science, technology, law, languages, sport, exams and more, with explained answers and a profile of demonstrated knowledge.",
  creator: "Powerpage Education Private Limited",
  publisher: "Powerpage Education Private Limited",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Quiznaire — Where Knowledge Gets Rewarded",
    description:
      "Prove what you know — in any subject. The Quiznaire app for iOS, Android and desktop is a competitive knowledge platform covering science, technology, law, languages, sport, exams and more, with explained answers and a profile of demonstrated knowledge.",
    url: "https://quiznaire.in",
    siteName: "Quiznaire",
    images: ["/logo.png"],
    type: "website",
  },
};

export default function RootLayout({ children }) {
  const organizationData = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Powerpage Education Private Limited",
    slogan: "Empowering Talent & Rewarding Knowledge",
    url: "https://powerpageedu.com",
    brand: {
      "@type": "Brand",
      name: "Quiznaire",
      url: "https://quiznaire.in",
    },
  };

  return (
    <html lang="en">
      <head>
        <link
          rel="preload"
          href="/fonts/dm-sans.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
      </head>
      <body>
        <a className="skipLink" href="#main-content">
          Skip to content
        </a>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationData) }}
        />
      </body>
    </html>
  );
}
