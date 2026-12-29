import { company, socialProfiles } from "@/lib/company";

export default function LocalBusinessSchema() {
  const data = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": "https://www.cinqueh.com/#business",
    name: "5H — Cinque H",
    alternateName: "Cinque H",
    url: "https://www.cinqueh.com",
    logo: "https://www.cinqueh.com/logo.jpeg",
    image: "https://www.cinqueh.com/chisiamo.jpg",
    description:
      "Elettricisti, carpentieri e tubisti per il settore civile, navale e industriale in tutta Italia.",
    telephone: "+393277363410",
    email: company.email,
    vatID: company.vat,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Venezia",
      addressRegion: "Veneto",
      addressCountry: "IT",
    },
    areaServed: { "@type": "Country", name: "Italia" },
    sameAs: [socialProfiles.facebook, socialProfiles.instagram].filter(Boolean),
    knowsAbout: [
      "Impianti elettrici civili",
      "Impianti elettrici navali",
      "Impianti elettrici industriali",
      "Quadri elettrici",
      "Carpenteria metallica",
      "Carpenteria navale",
      "Tubisteria",
    ],
    makesOffer: [
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Elettricisti civili, navali e industriali",
          url: "https://www.cinqueh.com/elettricisti",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Carpentieri e tubisti",
          url: "https://www.cinqueh.com/carpentieri",
        },
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
