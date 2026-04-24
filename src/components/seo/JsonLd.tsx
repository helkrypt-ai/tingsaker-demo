export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function CampgroundJsonLd({ locale }: { locale: string }) {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": ["Campground", "LodgingBusiness"],
        name: "Tingsaker Familiecamping",
        description:
          locale === "no"
            ? "4-stjernes GreenKey-sertifisert camping og hytter i Lillesand. 16 moderne hytter, 150 campingplasser, 5 min fra sentrum."
            : "4-star GreenKey certified camping and cabins in Lillesand. 16 modern cabins, 150 camping pitches, 5 min from town.",
        url: "https://tingsaker-demo.vercel.app",
        telephone: "+4737270421",
        email: "post@tingsakercamping.no",
        address: {
          "@type": "PostalAddress",
          streetAddress: "Tingsakerbakken 2",
          addressLocality: "Lillesand",
          postalCode: "4790",
          addressCountry: "NO",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: 58.2553,
          longitude: 8.3895,
        },
        image: "https://static.wixstatic.com/media/92b63b_321783449c3f4aa39aaaf5577a61154f~mv2.jpeg",
        priceRange: "1490-2490 NOK",
        starRating: {
          "@type": "Rating",
          ratingValue: "4",
          bestRating: "5",
        },
        amenityFeature: [
          { "@type": "LocationFeatureSpecification", name: "Free WiFi", value: true },
          { "@type": "LocationFeatureSpecification", name: "Beach access", value: true },
          { "@type": "LocationFeatureSpecification", name: "Playground", value: true },
          { "@type": "LocationFeatureSpecification", name: "Kayak rental", value: true },
          { "@type": "LocationFeatureSpecification", name: "Parking", value: true },
        ],
        openingHoursSpecification: {
          "@type": "OpeningHoursSpecification",
          opens: "2026-04-11",
          closes: "2026-09-01",
        },
      }}
    />
  );
}

export function FaqJsonLd({ items }: { items: { question: string; answer: string }[] }) {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: items.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer,
          },
        })),
      }}
    />
  );
}

export function ArticleJsonLd({
  title,
  description,
  publishedAt,
  author,
  image,
  url,
}: {
  title: string;
  description: string;
  publishedAt: string;
  author: string;
  image: string;
  url: string;
}) {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "Article",
        headline: title,
        description,
        image,
        author: {
          "@type": "Person",
          name: author,
        },
        publisher: {
          "@type": "Organization",
          name: "Tingsaker Familiecamping",
          url: "https://tingsaker-demo.vercel.app",
        },
        datePublished: publishedAt,
        url,
      }}
    />
  );
}
