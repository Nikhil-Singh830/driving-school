import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import StickyButtons from "@/components/layout/StickyButtons";

export const metadata = {
  title: {
    default: "Kanha Driving School | Best Driving School in Jaipur",
    template: "%s | Kanha Driving School",
  },
  description:
    "Kanha Driving School — Jaipur's #1 RTO-certified driving school. Expert instructors, modern dual-control cars, flexible scheduling, and complete licence assistance.",
  keywords: [
    "driving school Jaipur",
    "best driving school Jaipur",
    "RTO licence Jaipur",
    "learn driving Jaipur",
    "driving lessons Malviya Nagar",
    "car driving classes Jaipur",
    "Kanha Driving School",
    "Kanha Driving School Jaipur"
  ],
  authors: [{ name: "Kanha Driving School" }],
  creator: "Kanha Driving School",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://www.kanhadrivingschool.com",
    siteName: "Kanha Driving School",
    title: "Kanha Driving School | Best Driving School in Jaipur",
    description:
      "Jaipur's most trusted driving academy — certified instructors, modern vehicles, and 99% pass rate.",
    images: [
      {
        url: "https://images.unsplash.com/photo-1449426468159-d96dbf08f19f?w=1200&q=80",
        width: 1200,
        height: 630,
        alt: "Kanha Driving School Jaipur",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Kanha Driving School | Driving School Jaipur",
    description: "Jaipur's #1 driving school — expert instructors, RTO assistance, flexible timings.",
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
    "Kanha Driving School is Jaipur's most trusted RTO-certified driving school offering car driving lessons, two-wheeler training, and full licence assistance.",
  url: "https://www.kanhadrivingschool.com",
  telephone: "+91-98290-12345",
  email: "info@kanhadrivingschool.com",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Plot No. 12, Malviya Nagar, Near Calgiri Hospital",
    addressLocality: "Jaipur",
    addressRegion: "Rajasthan",
    postalCode: "302017",
    addressCountry: "IN",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 26.843516,
    longitude: 75.807833,
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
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
      <body className="antialiased selection:bg-indigo-600 selection:text-white">
        <Navbar />
        <main>{children}</main>
        <Footer />
        <StickyButtons />
      </body>
    </html>
  );
}
