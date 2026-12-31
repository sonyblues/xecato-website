// All copy for the site lives here so an Arabic version can be added as a
// second dictionary with the same shape and `locale.dir` set to "rtl".

export type ProjectCategory = "Architectural" | "Façade" | "Landscape" | "Interior";

export const site = {
  locale: { lang: "en", dir: "ltr" as "ltr" | "rtl" },

  nav: [
    { href: "/solutions", label: "Solutions" },
    { href: "/solar", label: "Solar" },
    { href: "/sectors", label: "Sectors" },
    { href: "/projects", label: "Projects" },
    { href: "/insights", label: "Insights" },
    { href: "/about", label: "About" },
    { href: "/contact", label: "Contact" },
  ],

  hero: {
    label: "Lighting solutions · UAE & GCC",
    headline: "We shape how architecture is seen after dark.",
    sub: "Architectural, façade and landscape lighting for developers, architects and consultants across the Gulf.",
    cta: "View Projects",
    image: { src: "/images/hero.jpg", alt: "Illuminated towers reflected in still water at night" },
    // Optional looping hero video (muted). Add a file to public/video and set the path here.
    video: null as string | null,
  },

  solutions: {
    label: "Solutions",
    headline: "Everything between the first sketch and the last aiming session.",
    intro: "Thirty-two lighting solutions, from consultation and calculation to supply, installation and long-term care. One team carries the lighting of a project end to end.",
    starters: [
      { situation: "A new villa, or a renovation", slugs: ["interior-lighting", "landscape-lighting", "home-automation"] },
      { situation: "A tower, hotel or civic building that must be seen at night", slugs: ["facade-lighting", "media-facade-rgbw-lighting", "monument-bridge-lighting"] },
      { situation: "An office, shop, showroom or hotel interior", slugs: ["architectural-lighting", "cove-linear-led-lighting", "decorative-chandelier-lighting"] },
      { situation: "A road, park, car park or a site with no power", slugs: ["street-road-lighting", "solar-lighting", "car-park-industrial-lighting"] },
      { situation: "An existing building that costs too much to light", slugs: ["retrofit-led-energy-upgrades", "lighting-audits-energy-studies", "smart-lighting-controls"] },
      { situation: "You already have drawings and a fixture schedule", slugs: ["product-specification-supply", "installation-commissioning", "for-specifiers-consultants"] },
      { situation: "A mosque, museum, stadium or marina", slugs: ["mosque-lighting", "museum-gallery-lighting", "sports-stadium-lighting", "marina-waterfront-lighting"] },
      { situation: "A concept that still needs designing", slugs: ["lighting-consultation", "lighting-design-calculation", "lighting-masterplanning"] },
    ],
    items: [
      { n: "01", slug: "consultation", title: "Lighting Consultation", desc: "We read the brief, the drawings and the site, then set a lighting approach that suits the architecture, the budget and the standard it must meet." },
      { n: "02", slug: "design", title: "Lighting Design & Calculation", desc: "Concepts, layouts, lux and uniformity calculations and rendered visualisations, prepared for consultant review and authority approval." },
      { n: "03", slug: "architectural", title: "Architectural Lighting", desc: "Interior and structural lighting that reveals form, material and proportion, specified fixture by fixture." },
      { n: "04", slug: "facade", title: "Façade Lighting", desc: "Night identities for towers, hotels and civic buildings. Grazing, washing and accent systems rated for Gulf heat, dust and salt air." },
      { n: "05", slug: "landscape", title: "Landscape Lighting", desc: "Pathways, water, planting and public realm, with low glare, warm colour temperatures and fixtures that disappear by day." },
      { n: "06", slug: "supply", title: "Product Specification & Supply", desc: "Luminaires and controls sourced from our partner brands, with bespoke items produced where the design asks for them." },
      { n: "07", slug: "installation", title: "Installation & Commissioning", desc: "Certified teams on site, coordinated with the main contractor; aiming, scene programming and handover documentation at the end." },
      { n: "08", slug: "controls", title: "Smart Lighting & Controls", desc: "Dimming, scheduling, scenes and voice control for homes and buildings, on Lutron, Dynalite and Legrand platforms." },
      { n: "09", slug: "solar", title: "Solar Lighting", desc: "Standalone solar luminaires for roads, parks and compounds, delivered with Solux: 36 hours on a full charge, seven rainy days of reserve, no trenching." },
      { n: "10", slug: "retrofit", title: "Retrofit & Energy Upgrades", desc: "Surveys, LED conversions and control upgrades for existing buildings, with the energy case documented before work begins." },
      { n: "11", slug: "maintenance", title: "Maintenance & After-Sales", desc: "Scheduled cleaning, re-aiming, driver and lamp replacement and control support for the life of the installation." },
    ],
  },

  about: {
    label: "About",
    headline: "Precision, performance and reliability in light.",
    lead: "XECATO LLC is a UAE-based lighting solutions company specialising in architectural, façade and landscape lighting for projects across the GCC.",
    body: [
      "We work closely with consultants, developers and contractors to deliver technically compliant, cost-effective and design-driven lighting tailored to each project. Our strength is the combination of product expertise, lighting design support and execution coordination, so a scheme is delivered as it was drawn.",
      "Our expertise lies in the creation and production of bespoke luminaires alongside a curated selection of standard products. Every client and consultant has a distinct design in mind; we study each specification in depth before we recommend.",
      "Our mission is to keep providing excellent service to our existing customers and to grow into new markets by adopting the latest advances in LED lighting technology.",
    ],
    pillars: [
      { title: "Product expertise", desc: "Bespoke and standard luminaires, specified to the brief." },
      { title: "Design support", desc: "Lighting concepts, calculations and compliance reports." },
      { title: "Execution", desc: "Coordination from concept through to completion." },
    ],
    brochure: { label: "Download the company profile", href: "/downloads/XECATO-Company-Profile-2026.pdf", note: "PDF, 1.4 MB" },
    principles: {
      label: "What we will not do",
      headline: "A few things we hold to.",
      sub: "Some of the most useful decisions on a lighting project are refusals. These are ours.",
      items: [
        { title: "No downlight grids", desc: "They are quick to draw and they light the floor, the one surface nobody looks at. We light walls, surfaces and objects first." },
        { title: "No mixed colour temperatures", desc: "Not in one space without a reason. Nothing makes a finished room look cheaper faster." },
        { title: "Nothing we have not seen running", desc: "If a fixture is on your schedule, we have had one switched on in front of us." },
        { title: "No fee recovered on fittings", desc: "We do not quote a low design fee and make it back on the fixtures. The schedule price is the schedule price." },
      ],
    },
    mission: "To bring precise, lasting light to every project we touch, from a single villa to an entire development.",
    vision: "To be the Gulf's most trusted name in architectural, façade and landscape lighting, known for buildings that look as good at night as they do by day.",
    clientsLabel: "Clients we have served",
    clients: ["Emaar", "Aldar", "Dubai Municipality", "Sharjah City Municipality", "etisalat by e&", "Al-Futtaim", "wasl", "Dubai Economy", "InterContinental", "ADIB", "Dubai Festival City", "UAE Ministry of Education", "British Embassy Dubai", "Beeah", "Imdaad", "Farnek", "Transguard Group", "KAY Invest", "Fujairah Mall", "Nikki Beach"],
  },

  expertise: {
    label: "Expertise",
    headline: "Three disciplines. One quality of light.",
    more: { href: "/solutions", label: "All solutions" },
    items: [
      {
        n: "01",
        title: "Architectural Lighting",
        desc: "Interior and structural lighting that reveals form, material and proportion. Specified to the brief, calculated to the standard, delivered to the drawing.",
        image: "/images/expertise-architectural.jpg",
      },
      {
        n: "02",
        title: "Façade Lighting",
        desc: "Night identities for towers, hotels and civic buildings. Grazing, washing and accent systems engineered for Gulf conditions and long service life.",
        image: "/images/expertise-facade.jpg",
      },
      {
        n: "03",
        title: "Landscape Lighting",
        desc: "Pathways, water, planting and public realm. Low glare, warm colour temperatures and fixtures chosen to disappear by day.",
        image: "/images/expertise-landscape.jpg",
      },
    ],
  },

  projects: {
    label: "Selected Projects",
    headline: "Work across the region.",
    filters: ["All", "Architectural", "Façade", "Landscape", "Interior"] as const,
    more: { href: "/projects", label: "All projects" },
    placeholderNote: "Placeholder image",
    items: [
      { name: "Waterfront Towers", location: "Dubai, UAE", category: "Façade" as ProjectCategory, type: "Mixed-use", image: "/images/project-01.jpg", placeholder: true },
      { name: "Corniche Residences", location: "Abu Dhabi, UAE", category: "Architectural" as ProjectCategory, type: "Residential", image: "/images/project-02.jpg", placeholder: true },
      { name: "Private Villa", location: "Dubai, UAE", category: "Landscape" as ProjectCategory, type: "Residential", image: "/images/project-03.jpg", placeholder: true },
      { name: "Boutique Hotel Lobby", location: "Doha, Qatar", category: "Interior" as ProjectCategory, type: "Hospitality", image: "/images/project-04.jpg", placeholder: true },
      { name: "Destination Mall", location: "Riyadh, KSA", category: "Interior" as ProjectCategory, type: "Retail", image: "/images/project-05.jpg", placeholder: true },
      { name: "Logistics Hub", location: "Jebel Ali, UAE", category: "Architectural" as ProjectCategory, type: "Industrial", image: "/images/project-06.jpg", placeholder: true },
      { name: "Palm Residence", location: "Dubai, UAE", category: "Interior" as ProjectCategory, type: "Residential", image: "/images/project-07.jpg", placeholder: true },
      { name: "Headquarters Offices", location: "Manama, Bahrain", category: "Architectural" as ProjectCategory, type: "Commercial", image: "/images/project-08.jpg", placeholder: true },
    ],
  },

  process: {
    label: "Our Process",
    headline: "From concept to commissioning.",
    steps: [
      { n: "01", title: "Concept & Lighting Design", desc: "Site study, lighting concept, calculations and visualisations that prove the design against UAE standards." },
      { n: "02", title: "Product Specification & Supply", desc: "Fixtures selected and sourced from our partner brands, bespoke where the design asks for it." },
      { n: "03", title: "Installation", desc: "Certified teams on site, coordinated with the main contractor and the consultant." },
      { n: "04", title: "Testing & Commissioning", desc: "Aiming, scene programming and handover documentation. We stay until the light is right." },
    ],
  },

  numbers: {
    label: "In numbers",
    items: [
      { value: 120, suffix: "+", label: "Projects delivered" },
      { value: 15, suffix: "", label: "Years of experience" },
      { value: 6, suffix: "", label: "Countries served" },
    ],
  },

  partners: {
    label: "Partners",
    headline: "Specified with the brands consultants trust.",
    logos: [
      { name: "Philips Dynalite", src: "/partners/philips-dynalite.png" },
      { name: "Lutron", src: "/partners/lutron.png" },
      { name: "Legrand", src: "/partners/legrand.png" },
      { name: "Cooper Lighting Solutions", src: "/partners/cooper.png" },
      { name: "Iluminia", src: "/partners/iluminia.png" },
      { name: "PLG", src: "/partners/plg.png" },
      { name: "Bright Special Lighting", src: "/partners/bright.png" },
      { name: "Beamever", src: "/partners/beamever.png" },
    ],
  },

  cta: {
    label: "Start a conversation",
    headline: "Tell us about the project.",
    link: { href: "/contact", label: "Contact us" },
  },

  contact: {
    label: "Contact",
    headline: "Tell us about the project.",
    sub: "Send a brief, a drawing or a question. We reply within two working days.",
    fields: {
      name: "Name",
      company: "Company",
      projectType: "Project type",
      projectTypes: ["Architectural", "Façade", "Landscape", "Interior", "Other"],
      email: "Email",
      phone: "Phone",
      message: "Message",
      submit: "Send enquiry",
      sending: "Sending",
      sent: "Thank you. We will be in touch within two working days.",
      another: "Send another enquiry",
      failed: "We could not send your message. Please email sales@xecato.com.",
    },
    office: {
      label: "Office",
      lines: ["XECATO", "802 Concorde Tower", "Media City, Dubai - UAE"],
    },
    phone: { label: "Phone & WhatsApp", value: "+971 55 798 9695", href: "tel:+971557989695" },
    email: { label: "Email", value: "sales@xecato.com", href: "mailto:sales@xecato.com" },
    whatsapp: { label: "WhatsApp", href: "https://wa.me/971557989695" },
  },

  home: {
    categories: [
      { title: "Architectural", desc: "Interior and structural light", href: "/solutions/architectural-lighting", image: "/images/expertise-architectural.jpg" },
      { title: "Façade", desc: "Grazing, washing, media façades", href: "/solutions/facade-lighting", image: "/images/expertise-facade.jpg" },
      { title: "Landscape", desc: "Paths, water, planting, public realm", href: "/solutions/landscape-lighting", image: "/images/expertise-landscape.jpg" },
    ],
    who: {
      label: "Who we are",
      headline: "Light is the material we build with.",
      body: [
        "XECATO is a lighting solutions company based in Dubai Media City, delivering architectural, façade and landscape lighting for developers, consultants and contractors across the UAE and the Gulf.",
        "We design, supply and install, so one team is responsible from the first sketch to the final aiming session. Bespoke luminaires where the design asks for them; proven partner brands everywhere else.",
      ],
      stats: [
        { value: 120, suffix: "+", label: "Projects delivered", note: "Façades, interiors and landscapes" },
        { value: 15, suffix: "", label: "Years of experience", note: "Across the UAE and GCC" },
        { value: 20, suffix: "+", label: "Landmark clients", note: "Developers, government, hospitality" },
      ],
    },
    featured: {
      label: "Featured project",
      name: "Destination Mall, Riyadh",
      type: "Retail · Interior and façade lighting",
      desc: "Layered retail lighting with glare control and a warm façade identity, designed, supplied and commissioned by one team.",
      image: "/images/featured-project.jpg",
      href: "/projects/destination-mall-riyadh",
      placeholder: true,
    },
    grid: {
      label: "Our solutions",
      headline: "What are you lighting?",
      sub: "From a villa garden to a tower façade, XECATO plans, supplies and installs the light it needs.",
      more: { href: "/solutions", label: "All solutions" },
      items: [
        { title: "Architectural lighting", desc: "Interior and structural light that reveals form, material and proportion.", chip: "3000 K · CRI 90+", image: "/images/expertise-architectural.jpg", href: "/solutions/architectural-lighting" },
        { title: "Façade lighting", desc: "Grazing, washing and accent systems rated for Gulf heat, dust and salt air.", chip: "IP66 · IK08", image: "/images/expertise-facade.jpg", href: "/solutions/facade-lighting" },
        { title: "Landscape lighting", desc: "Paths, water and planting with low glare and fixtures that disappear by day.", chip: "IP67 · 2700 K", image: "/images/expertise-landscape.jpg", href: "/solutions/landscape-lighting" },
        { title: "Lighting design & calculation", desc: "Concepts, DIALux calculations and visuals prepared for consultant approval.", chip: "DIALux · UAE standards", image: "/images/solution-design.jpg", href: "/solutions/lighting-design-calculation" },
        { title: "Smart lighting & controls", desc: "Scenes, schedules and dimming on Lutron, Dynalite, Legrand and DALI.", chip: "DALI · KNX · app", image: "/images/solution-controls.jpg", href: "/solutions/smart-lighting-controls" },
        { title: "Solar lighting", desc: "Standalone luminaires for roads, parks and compounds, with no trenching.", chip: "36 h autonomy · LiFePO4", image: "/images/solution-solar.jpg", href: "/solutions/solar-lighting" },
        { title: "Retrofit & energy upgrades", desc: "LED conversions and control upgrades with the energy case documented first.", chip: "Up to 60% saving", image: "/images/project-02.jpg", href: "/solutions/retrofit-led-energy-upgrades" },
        { title: "Supply & installation", desc: "Fixtures, drivers and controls delivered to programme and installed by certified teams.", chip: "Supply · install · commission", image: "/images/solution-install.jpg", href: "/solutions/installation-commissioning" },
        { title: "Maintenance & after-sales", desc: "Cleaning, re-aiming and driver replacement for the life of the installation.", chip: "Scheduled · on call", image: "/images/project-06.jpg", href: "/solutions/maintenance-after-sales" },
      ],
    },
    philosophy: {
      label: "Our philosophy",
      headline: "Light should be felt before it is seen.",
      sub: "It should not shout from the ceiling. It should shape how a building reads at night and quietly make people want to stay.",
      items: [
        { n: "01", title: "Precision", tag: "The craft", desc: "Optics, colour, glare and control, calculated before a single fixture is ordered." },
        { n: "02", title: "Performance", tag: "The product", desc: "Luminaires we have seen running, rated for the Gulf and backed by our partner brands." },
        { n: "03", title: "Reliability", tag: "The promise", desc: "One team from brief to handover, and still reachable long after the switch-on." },
      ],
    },
    approach: {
      label: "How we work",
      headline: "One team from the first sketch to the final switch-on.",
      more: { href: "/about", label: "Our approach" },
      steps: [
        { n: "01", title: "Lighting design", desc: "Concepts, layouts and lux calculations tuned to how each space is used." },
        { n: "02", title: "Product selection", desc: "The right fixture for every position, bespoke where needed, samples on request." },
        { n: "03", title: "Supply and installation", desc: "Fixtures, drivers and controls delivered and installed by certified teams." },
        { n: "04", title: "Commissioning and aftercare", desc: "Aiming, scenes and levels set on site after dark, then documented and supported." },
      ],
    },
    expert: { label: "Ask an expert", href: "/contact" },
  },

  footer: {
    line: "Architectural, façade and landscape lighting · Dubai, UAE",
    rights: "All rights reserved.",
  },
};

export type SiteContent = typeof site;
