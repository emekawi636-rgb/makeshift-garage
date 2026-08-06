export const businessSchema = {
  "@context": "https://schema.org",
  "@type": "AutoRepair",
  "name": "Makeshift Garage",
  "description": "Premium auto repair & tire shop in Indianapolis, IN. Expert engine diagnostics, brake repair, oil changes, tire services, and more.",
  "url": "https://makeshiftgarage.com",
  "logo": "https://makeshiftgarage.com/images/logo.png",
  "image": "https://makeshiftgarage.com/images/og-image.jpg",
  "telephone": "+1-317-426-2884",
  "email": "makeshiftauto@gmail.com",
  "priceRange": "$",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "3508 East Raymond Street",
    "addressLocality": "Indianapolis",
    "addressRegion": "IN",
    "postalCode": "46203",
    "addressCountry": "US"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": 39.7414969,
    "longitude": -86.1432116
  },
  "openingHoursSpecification": [
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      "opens": "10:00",
      "closes": "17:00"
    },
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": "Saturday",
      "opens": "10:00",
      "closes": "15:00"
    }
  ],
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "4.9",
    "reviewCount": "105",
    "bestRating": "5"
  },
  "review": [
    {
      "@type": "Review",
      "reviewRating": { "@type": "Rating", "ratingValue": "5" },
      "author": { "@type": "Person", "name": "Audrey A." },
      "reviewBody": "I wish this business had more reviews, because they have been the absolute best to me."
    },
    {
      "@type": "Review",
      "reviewRating": { "@type": "Rating", "ratingValue": "5" },
      "author": { "@type": "Person", "name": "Jack H." },
      "reviewBody": "These guys bailed me out on more than one occasion. They went above and beyond."
    }
  ],
  "sameAs": [
    "https://www.facebook.com/makeshiftgarage"
  ],
  "hasOfferCatalog": {
    "@type": "OfferCatalog",
    "name": "Auto Repair Services",
    "itemListElement": [
      { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Oil Change" } },
      { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Brake Repair" } },
      { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Engine Diagnostics" } },
      { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Tire Services" } },
      { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Wheel Alignment" } },
      { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Suspension Repair" } },
      { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Battery Replacement" } },
      { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Transmission Repair" } },
      { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "AC Service" } },
      { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Fleet Services" } }
    ]
  }
}
