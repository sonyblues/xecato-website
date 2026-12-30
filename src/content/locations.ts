import type { SeoPage } from "./types";

type City = { slug: string; city: string; region: string; areas: string[]; note: string; image: string };

const cities: City[] = [
  { slug: "dubai", city: "Dubai", region: "United Arab Emirates", areas: ["Downtown Dubai", "Dubai Marina", "Business Bay", "Palm Jumeirah", "Jumeirah", "Dubai Hills", "Al Barsha", "Jebel Ali", "Dubai South", "Deira"], note: "Our head office is in Dubai Media City, so site visits anywhere in the emirate are same-week.", image: "/images/hero.jpg" },
  { slug: "abu-dhabi", city: "Abu Dhabi", region: "United Arab Emirates", areas: ["Saadiyat Island", "Yas Island", "Al Reem Island", "Al Maryah Island", "Corniche", "Khalifa City", "Masdar City", "Al Raha"], note: "We serve Abu Dhabi from Dubai with regular site presence and local installation partners.", image: "/images/project-02.jpg" },
  { slug: "sharjah", city: "Sharjah", region: "United Arab Emirates", areas: ["Al Majaz", "Al Khan", "Aljada", "Muwaileh", "University City", "Sharjah Industrial Area", "Al Taawun"], note: "We have delivered projects for Sharjah City Municipality and private developers across the emirate.", image: "/images/project-08.jpg" },
  { slug: "ajman", city: "Ajman", region: "United Arab Emirates", areas: ["Ajman Corniche", "Al Zorah", "Al Jurf", "Al Rashidiya", "Ajman Industrial"], note: "Ajman villas, hotels and industrial sites are within an hour of our Dubai office.", image: "/images/project-07.jpg" },
  { slug: "ras-al-khaimah", city: "Ras Al Khaimah", region: "United Arab Emirates", areas: ["Al Marjan Island", "Al Hamra", "Mina Al Arab", "RAK City", "Jebel Jais"], note: "Resort, residential and hospitality lighting on Al Marjan Island and the RAK coast.", image: "/images/project-03.jpg" },
  { slug: "riyadh", city: "Riyadh", region: "Saudi Arabia", areas: ["King Abdullah Financial District", "Diriyah", "Al Olaya", "Al Malqa", "Riyadh Front", "Qiddiya"], note: "We deliver design and supply for Riyadh projects with installation through vetted local partners.", image: "/images/project-05.jpg" },
  { slug: "jeddah", city: "Jeddah", region: "Saudi Arabia", areas: ["Jeddah Corniche", "Al Hamra", "Obhur", "Al Rawdah", "King Abdullah Economic City"], note: "Coastal façade, hospitality and landscape lighting specified for Red Sea salt air.", image: "/images/project-01.jpg" },
  { slug: "doha", city: "Doha", region: "Qatar", areas: ["West Bay", "The Pearl", "Lusail", "Msheireb", "Al Waab"], note: "Hospitality, residential and public-realm lighting across Doha and Lusail.", image: "/images/project-04.jpg" },
  { slug: "manama", city: "Manama", region: "Bahrain", areas: ["Bahrain Bay", "Seef", "Juffair", "Amwaj Islands", "Diyar Al Muharraq"], note: "Office, retail and residential lighting across the Kingdom of Bahrain.", image: "/images/project-08.jpg" },
  { slug: "muscat", city: "Muscat", region: "Oman", areas: ["Al Mouj", "Qurum", "Shatti Al Qurum", "Muscat Hills", "Al Khuwair"], note: "Resort and residential lighting in Muscat, specified for coastal and mountain sites.", image: "/images/expertise-landscape.jpg" },
];

export const locations: SeoPage[] = cities.map((c) => ({
  slug: c.slug,
  title: `Lighting in ${c.city}`,
  metaTitle: `Lighting Company in ${c.city} | Architectural, Façade & Landscape | XECATO`,
  metaDescription: `Architectural, façade and landscape lighting design, supply and installation in ${c.city}, ${c.region}. XECATO serves ${c.areas.slice(0, 3).join(", ")} and across the city.`,
  label: `${c.city}, ${c.region}`,
  headline: `Lighting design, supply and installation in ${c.city}.`,
  intro: `XECATO delivers architectural, façade, landscape and interior lighting for developers, consultants, contractors and homeowners in ${c.city}. ${c.note}`,
  body: [
    `We work across ${c.areas.slice(0, -1).join(", ")} and ${c.areas[c.areas.length - 1]}, on towers, hotels, villas, retail, offices, public realm and industrial sites. Every scheme is calculated in DIALux, specified for the Gulf climate and documented for the local authority.`,
    `Services available in ${c.city} include lighting consultation and design, product specification and supply, installation and commissioning, smart lighting controls, solar lighting, retrofit and energy upgrades, and maintenance contracts.`,
    `Send a drawing or a site address and we will arrange a visit and a written recommendation.`,
  ],
  specs: ["Site visits arranged", "DIALux calculations", "Authority submissions", "Local installation teams"],
  faqs: [
    { q: `Do you cover all of ${c.city}?`, a: `Yes. We serve ${c.city} and its surrounding areas, including ${c.areas.slice(0, 4).join(", ")}.` },
    { q: `Can you handle authority approvals in ${c.city}?`, a: `Yes. We prepare the lighting calculations, specifications and drawings required for submissions in ${c.city}.` },
    { q: `How quickly can you visit a site in ${c.city}?`, a: c.region === "United Arab Emirates" ? "Usually within the same week; Dubai sites can often be visited within two working days." : "Typically within two to three weeks, coordinated with our local partners; design work starts immediately from drawings." },
  ],
  image: c.image,
  related: ["architectural-lighting", "facade-lighting", "landscape-lighting", "interior-lighting", "smart-lighting-controls", "solar-lighting"],
  sectors: ["hospitality-hotels", "residential-villas", "commercial-offices", "mixed-use-developments"],
}));

export const locationBySlug = (slug: string) => locations.find((l) => l.slug === slug);
