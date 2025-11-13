import NavbarMain from "@/components/Navbar";
import { Analytics } from "@vercel/analytics/next";
import type { Metadata } from "next";
import { Geist, Hind_Siliguri } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const hindSiliguri = Hind_Siliguri({
  variable: "--font-hindi-siliguri",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://medixpos.johuniq.tech"),
  title: {
    default:
      "MedixPOS - ফার্মেসি ম্যানেজমেন্ট সফটওয়্যার বাংলাদেশ | Best Pharmacy POS Software Bangladesh",
    template: "%s | MedixPOS - #1 Pharmacy Software in Bangladesh",
  },
  description:
    "বাংলাদেশের #1 ফার্মেসি ম্যানেজমেন্ট সফটওয়্যার। স্টক ব্যবস্থাপনা, বিলিং, ইনভেন্টরি ট্র্যাকিং, মেয়াদোত্তীর্ণ ওষুধ নিয়ন্ত্রণ, হিসাব রক্ষণ - সব এক সফটওয়্যারে। Best Pharmacy POS Software for Bangladesh pharmacies, medicine shops. Offline, secure, easy to use. Trusted by 1000+ pharmacies.",
  applicationName: "MedixPOS",
  authors: [{ name: "Johuniq", url: "https://johuniq.tech" }],
  generator: "Next.js",
  keywords: [
    // Bengali Keywords - Primary
    "ফার্মেসি সফটওয়্যার",
    "ফার্মেসি ম্যানেজমেন্ট সফটওয়্যার",
    "ফার্মেসি পস সফটওয়্যার",
    "মেডিসিন শপ সফটওয়্যার",
    "ঔষধের দোকান সফটওয়্যার",
    "ফার্মেসি বিলিং সফটওয়্যার",
    "ফার্মেসি ইনভেন্টরি সফটওয়্যার",
    "ফার্মেসি স্টক ম্যানেজমেন্ট",

    // Bengali Keywords - Secondary
    "ঢাকা ফার্মেসি সফটওয়্যার",
    "বাংলাদেশ ফার্মেসি সফটওয়্যার",
    "অফলাইন ফার্মেসি সফটওয়্যার",
    "ফার্মেসি অ্যাকাউন্টিং সফটওয়্যার",
    "মেয়াদোত্তীর্ণ ওষুধ ট্র্যাকিং",
    "ফার্মেসি সেলস সফটওয়্যার",
    "বিলিং সফটওয়্যার বাংলাদেশ",
    "পস সিস্টেম বাংলাদেশ",
    "ঔষধালয় সফটওয়্যার",

    // English Keywords - Primary
    "pharmacy software bangladesh",
    "pharmacy pos software",
    "pharmacy management system",
    "medicine shop software",
    "pharmacy billing software",
    "pharmacy inventory software",

    // English Keywords - Location Based
    "pharmacy software dhaka",
    "pharmacy software chittagong",
    "pharmacy software sylhet",
    "pharmacy software rajshahi",
    "pharmacy software khulna",
    "pharmacy software bangladesh",
    "medicine shop software dhaka",
    "pharmacy pos dhaka bangladesh",

    // English Keywords - Features
    "offline pharmacy software",
    "pharmacy stock management",
    "pharmacy accounting software",
    "medicine expiry tracking",
    "pharmacy sales software",
    "pharmacy desktop application",
    "pharmacy pos system",

    // Business Keywords
    "medical store software",
    "drugstore software",
    "retail pharmacy software",
    "pharmacy erp",
    "pharmacy crm",

    // Problem-Solution Keywords
    "pharmacy management solution",
    "pharmacy automation software",
    "pharmacy profit increase",
    "reduce pharmacy losses",
    "best pharmacy software",
    "top pharmacy pos",
    "pharmacy software free trial",
    "windows pharmacy software",
    "desktop pharmacy application",

    // Long-tail Keywords
    "how to manage pharmacy stock",
    "pharmacy billing system bangladesh",
    "medicine expiry management software",
    "pharmacy profit tracking software",
    "best offline pharmacy software bangladesh",
  ],
  referrer: "origin-when-cross-origin",
  creator: "Johuniq",
  publisher: "MedixPOS",
  formatDetection: {
    email: true,
    address: true,
    telephone: true,
  },
  openGraph: {
    type: "website",
    locale: "bn_BD",
    alternateLocale: ["en_US"],
    url: "https://medixpos.johuniq.tech",
    siteName: "MedixPOS",
    title: "MedixPOS - বাংলাদেশের #1 ফার্মেসি ম্যানেজমেন্ট সফটওয়্যার",
    description:
      "আপনার ফার্মেসির লাভ দ্বিগুণ করুন স্মার্ট সফটওয়্যারে। স্টক ব্যবস্থাপনা, বিলিং, মেয়াদ ট্র্যাকিং সব এক জায়গায়। বাংলাদেশের ১০০০+ ফার্মেসির বিশ্বস্ত সমাধান। 100% অফলাইন, নিরাপদ এবং সহজ।",
    images: [
      {
        url: "https://medixpos.johuniq.tech/showcase.png",
        width: 1902,
        height: 978,
        alt: "MedixPOS - Pharmacy Management Software Bangladesh | ফার্মেসি সফটওয়্যার",
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "MedixPOS - ফার্মেসি ম্যানেজমেন্ট সফটওয়্যার বাংলাদেশ",
    description:
      "বাংলাদেশের #1 অফলাইন ফার্মেসি পস সফটওয়্যার। স্টক, বিলিং, ইনভেন্টরি - সব নিয়ন্ত্রণ এক সফটওয়্যারে। 1000+ ফার্মেসির বিশ্বস্ত সমাধান।",
    images: ["https://medixpos.johuniq.tech/showcase.png"],
    creator: "@johuniq",
    site: "@medixpos",
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  // verification: {
  //   // Add your verification codes when ready
  //   google: "your-google-verification-code",
  //   // yandex: 'your-yandex-verification-code',
  // },
  category: "Business Software",
  classification: "Pharmacy Management System",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "MedixPOS",
    applicationCategory: "BusinessApplication",
    applicationSubCategory: "Pharmacy Management System",
    operatingSystem: "Windows 10, Windows 11",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "BDT",
      availability: "https://schema.org/InStock",
      seller: {
        "@type": "Organization",
        name: "Johuniq",
      },
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.8",
      ratingCount: "1000",
      bestRating: "5",
      worstRating: "1",
    },
    description:
      "Professional pharmacy management software for Bangladesh. Complete offline POS system with inventory, billing, stock management, and expiry tracking. Trusted by 1000+ pharmacies.",
    softwareVersion: "1.0.0",
    downloadUrl: "https://github.com/Johuniq/medixpos/releases/latest",
    screenshot: "https://medixpos.johuniq.tech/showcase.png",
    image: "https://medixpos.johuniq.tech/og-image.png",
    author: {
      "@type": "Organization",
      name: "Johuniq",
      url: "https://johuniq.tech",
    },
    publisher: {
      "@type": "Organization",
      name: "Johuniq",
      url: "https://johuniq.tech",
    },
    inLanguage: ["bn", "en"],
    keywords:
      "pharmacy software bangladesh, ফার্মেসি সফটওয়্যার, pharmacy pos, medicine shop software, pharmacy management system",
    featureList: [
      "Inventory Management",
      "Point of Sale (POS)",
      "Stock Management",
      "Expiry Tracking",
      "Customer Management",
      "Sales Reports",
      "Purchase Management",
      "Financial Tracking",
    ],
    releaseNotes:
      "Complete pharmacy management solution with offline capability",
    softwareHelp: "https://github.com/Johuniq/medixpos",
    installUrl: "https://github.com/Johuniq/medixpos/releases/latest",
  };

  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "MedixPOS",
    alternateName: ["MedixPOS Bangladesh", "মেডিক্স পস"],
    url: "https://medixpos.johuniq.tech",
    logo: "https://medixpos.johuniq.tech/medixpos-logo.svg",
    description:
      "Leading pharmacy management software provider in Bangladesh. Trusted by 1000+ pharmacies for complete business automation.",
    address: {
      "@type": "PostalAddress",
      addressCountry: "BD",
      addressRegion: "Dhaka",
    },
    contactPoint: {
      "@type": "ContactPoint",
      email: "dev.shejanmahamud@gmail.com",
      contactType: "Customer Service",
      areaServed: "BD",
      availableLanguage: ["Bengali", "English"],
    },
    sameAs: ["https://github.com/Johuniq/medixpos", "https://johuniq.tech"],
    foundingDate: "2024",
    slogan: "Complete Pharmacy Management Solution for Bangladesh",
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://medixpos.johuniq.tech",
      },
    ],
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "MedixPOS কি অফলাইনে কাজ করে?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "হ্যাঁ, MedixPOS সম্পূর্ণ অফলাইনে কাজ করে। ইন্টারনেট সংযোগ ছাড়াই আপনি সকল ফিচার ব্যবহার করতে পারবেন। শুধুমাত্র লাইসেন্স অ্যাক্টিভেশনের সময় ইন্টারনেট প্রয়োজন।",
        },
      },
      {
        "@type": "Question",
        name: "কোন ধরনের ফার্মেসির জন্য MedixPOS উপযুক্ত?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "MedixPOS সকল আকারের ফার্মেসি, মেডিসিন শপ এবং ঔষধালয়ের জন্য উপযুক্ত। ছোট একক ফার্মেসি থেকে বড় চেইন ফার্মেসি - সবার জন্য পারফেক্ট সমাধান।",
        },
      },
      {
        "@type": "Question",
        name: "MedixPOS কি Windows 11 এ চলবে?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "হ্যাঁ, MedixPOS Windows 10 এবং Windows 11 উভয়েই পারফেক্টলি কাজ করে। 64-bit Windows সিস্টেমে সবচেয়ে ভালো পারফরমেন্স পাবেন।",
        },
      },
      {
        "@type": "Question",
        name: "ডেটা কি নিরাপদ থাকবে?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "সম্পূর্ণ নিরাপদ। সকল ডেটা এনক্রিপ্টেড অবস্থায় আপনার নিজের কম্পিউটারে সংরক্ষিত থাকে। কোনো তৃতীয় পক্ষের সার্ভারে ডেটা যায় না।",
        },
      },
      {
        "@type": "Question",
        name: "MedixPOS এর দাম কত?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "MedixPOS একটি লাইসেন্স ভিত্তিক সফটওয়্যার। বিস্তারিত মূল্য এবং প্যাকেজ তথ্যের জন্য আমাদের সাথে যোগাযোগ করুন। কোনো মাসিক ফি নেই, একবার লাইসেন্স নিলেই আজীবন ব্যবহার করতে পারবেন।",
        },
      },
      {
        "@type": "Question",
        name: "কীভাবে MedixPOS ডাউনলোড করবো?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "আমাদের ওয়েবসাইট থেকে সরাসরি Windows 10/11 এর জন্য MedixPOS ডাউনলোড করতে পারবেন। ইনস্টলেশন খুবই সহজ এবং সম্পূর্ণ গাইড দেওয়া আছে।",
        },
      },
    ],
  };

  const videoJsonLd = {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name: "MedixPOS - Pharmacy Management Software Demo",
    description:
      "বাংলাদেশের সেরা ফার্মেসি ম্যানেজমেন্ট সফটওয়্যার MedixPOS এর ডেমো ভিডিও। দেখুন কিভাবে স্টক ম্যানেজমেন্ট, বিলিং, এবং ইনভেন্টরি ট্র্যাকিং সহজ হয়ে যায়।",
    thumbnailUrl: "https://medixpos.johuniq.tech/showcase.png",
    uploadDate: "2024-01-01",
    contentUrl: "https://medixpos.johuniq.tech",
  };

  const localBusinessJsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": "https://medixpos.johuniq.tech/#organization",
    name: "MedixPOS",
    image: "https://medixpos.johuniq.tech/medixpos-logo.svg",
    description: "Leading pharmacy management software provider in Bangladesh",
    address: {
      "@type": "PostalAddress",
      addressCountry: "BD",
      addressRegion: "Dhaka",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: "23.8103",
      longitude: "90.4125",
    },
    url: "https://medixpos.johuniq.tech",
    telephone: "+880-1644494180",
    priceRange: "$$",
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
      opens: "00:00",
      closes: "23:59",
    },
  };

  return (
    <html lang="bn">
      <head>
        <link rel="canonical" href="https://medixpos.johuniq.tech" />
        <link
          rel="alternate"
          hrefLang="bn"
          href="https://medixpos.johuniq.tech"
        />
        <link
          rel="alternate"
          hrefLang="en"
          href="https://medixpos.johuniq.tech/en"
        />
        <link
          rel="alternate"
          hrefLang="x-default"
          href="https://medixpos.johuniq.tech"
        />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(videoJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusinessJsonLd),
          }}
        />

        {/* Preconnect to important third-party origins */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />

        {/* Bangladesh specific meta tags */}
        <meta name="geo.region" content="BD" />
        <meta name="geo.placename" content="Bangladesh" />
        <meta name="language" content="Bengali" />
        <meta name="audience" content="Bangladesh Pharmacies" />
        <meta
          name="target"
          content="pharmacy owners, medicine shop owners, drugstore managers"
        />
      </head>
      <body
        className={`${geistSans.variable} ${hindSiliguri.variable} antialiased`}
      >
        <NavbarMain />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
