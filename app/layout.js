import "./globals.css";

export const metadata = {
  metadataBase: new URL("https://quiznaire.in"),
  title: "Quiznaire — Empowering Talent, Rewarding Knowledge",
  description:
    "Prove what you know — in any subject. Compete free on Quiznaire, win sponsor-funded rewards, unlock free courses from partner institutes and get discovered by employers. For iOS, Android and desktop.",
  creator: "Powerpage Education Private Limited",
  publisher: "Powerpage Education Private Limited",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Quiznaire — Empowering Talent, Rewarding Knowledge",
    description:
      "Prove what you know — in any subject. Compete free on Quiznaire, win sponsor-funded rewards, unlock free courses from partner institutes and get discovered by employers. For iOS, Android and desktop.",
    url: "https://quiznaire.in",
    siteName: "Quiznaire",
    images: ["/logo.png"],
    type: "website",
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#021a38",
};

export default function RootLayout({ children }) {
  const organizationData = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Powerpage Education Private Limited",
    slogan: "Empowering Talent, Rewarding Knowledge",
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
