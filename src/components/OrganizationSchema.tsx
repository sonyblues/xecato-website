import { SITE_URL } from "./SeoPageTemplate";
import { site } from "@/content/site";

/** LocalBusiness / Organization structured data, rendered once in the root layout. */
export default function OrganizationSchema() {
  const { contact } = site;
  const schema = {
    "@context": "https://schema.org",
    "@type": ["Organization", "LocalBusiness"],
    name: "XECATO LLC",
    url: SITE_URL,
    logo: `${SITE_URL}/brand/logo-light.png`,
    image: `${SITE_URL}/images/hero.jpg`,
    description: "Architectural, façade and landscape lighting, plus solar and renewable energy systems: design, supply and installation across the UAE and GCC.",
    telephone: contact.phone.value,
    email: contact.email.value,
    address: {
      "@type": "PostalAddress",
      streetAddress: "802 Concorde Tower, Dubai Media City",
      addressLocality: "Dubai",
      addressCountry: "AE",
    },
    areaServed: ["United Arab Emirates", "Saudi Arabia", "Qatar", "Bahrain", "Oman"],
    sameAs: [contact.whatsapp.href],
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />;
}
