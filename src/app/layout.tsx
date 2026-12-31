import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PlantBot from "@/components/PlantBot";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "Sharli Plant a Change | Student-Led Green Projects & Small Actions",
    template: "%s | Plant a Change"
  },
  description: siteConfig.description,
  keywords: ["Sharli Upadhyay", "Sharli Plant a Change", "Plant a Change", "student environmental project", "environmental education", "community sustainability"],
  alternates: { canonical: siteConfig.url },
  applicationName: siteConfig.name,
  openGraph: {
    type: "website",
    siteName: siteConfig.name,
    title: "Sharli Plant a Change | Student-Led Green Projects & Small Actions",
    description: siteConfig.description,
    url: siteConfig.url
  },
  twitter: {
    card: "summary_large_image",
    title: "Sharli Plant a Change",
    description: siteConfig.description
  },
  robots: {
    index: true,
    follow: true
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.name,
    url: siteConfig.url,
    description: siteConfig.description,
    email: siteConfig.email,
    founder: { "@type": "Person", name: "Sharli Upadhyay" }
  };

  return (
    <html lang="en">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        <Header />
        <main>{children}</main>
        <Footer />
        <PlantBot />
      </body>
    </html>
  );
}
