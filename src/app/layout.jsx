import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import StickyButtons from "@/components/layout/StickyButtons";

export const metadata = {
  title: {
    default: "Kanha Driving School | Best Driving School in Sanganer, Jaipur",
    template: "%s | Kanha Driving School",
  },
  icons: {
    icon: "/logo.jpeg",
    shortcut: "/logo.jpeg",
    apple: "/logo.jpeg",
  },
  description:
    "Kanha Driving School — Jaipur's #1 RTO-certified driving school. Located in Sanganer, near Muhana Mandi. Expert instructors, dual-control cars, and complete licence assistance.",
  keywords: [
    "driving school Sanganer",
    "best driving school Sanganer",
    "driving school Jaipur",
    "best driving school Jaipur",
    "RTO licence Jaipur",
    "learn driving Sanganer",
    "driving lessons Muhana Mandi",
    "car driving classes Jaipur",
    "Kanha Driving School",
    "Kanha Driving School Sanganer",
  ],
  authors: [{ name: "Kanha Driving School" }],
  creator: "Kanha Driving School",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://www.kanhadrivingschool.com",
    siteName: "Kanha Driving School",
    title: "Kanha Driving School | Best Driving School in Sanganer, Jaipur",
    description:
      "Jaipur's most trusted driving academy in Sanganer — certified instructors, modern vehicles, and 99% pass rate.",
    images: [
      {
        url: "/logo.jpeg",
        width: 1200,
        height: 630,
        alt: "Kanha Driving School Jaipur",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Kanha Driving School | Driving School Sanganer Jaipur",
    description:
      "Jaipur's #1 driving school in Sanganer — expert instructors, RTO assistance, flexible timings.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

// Local Business JSON-LD schema (Structured Data)
const schemaMarkup = {
  "@context": "https://schema.org",
  "@type": "DrivingSchool",
  name: "Kanha Driving School",
  description:
    "Kanha Driving School is Sanganer, Jaipur's most trusted RTO-certified driving school offering car driving lessons, two-wheeler training, and vehicle maintenance classes.",
  url: "https://www.kanhadrivingschool.com",
  telephone: "+91-8306630317, +91-9516667030",
  email: "info@kanhadrivingschool.com",
  address: {
    "@type": "PostalAddress",
    streetAddress:
      "Plot No. 14, Riddhi Siddhi Nagar, Near Muhana Mandi Gate No. 1",
    addressLocality: "Sanganer, Jaipur",
    addressRegion: "Rajasthan",
    postalCode: "302029",
    addressCountry: "IN",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 26.8062,
    longitude: 75.7181,
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
      ],
      opens: "07:00",
      closes: "19:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Sunday"],
      opens: "08:00",
      closes: "13:00",
    },
  ],
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.9",
    reviewCount: "800",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        {/* Schema.org structured data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaMarkup) }}
        />
      </head>
      <body className="antialiased selection:bg-orange-500 selection:text-white">
        <Navbar />
        <main>{children}</main>
        <Footer />
        <StickyButtons />
      </body>
    </html>
  );
}
