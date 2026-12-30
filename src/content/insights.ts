export type Article = {
  slug: string;
  title: string;
  metaDescription: string;
  date: string; // ISO date
  readMinutes: number;
  excerpt: string;
  image: string;
  sections: { heading?: string; paragraphs: string[] }[];
  related: string[]; // solution slugs
};

export const insights: Article[] = [
  {
    slug: "facade-lighting-approval-dubai",
    title: "How façade lighting gets approved in Dubai",
    metaDescription: "What Dubai authorities and master developers ask for before a façade lighting scheme is approved: calculations, renders, fixture data and the submission sequence.",
    date: "2026-12-15",
    readMinutes: 5,
    excerpt: "A façade scheme is reviewed twice: once by the master developer for the look, once by the authority for compliance. Here is what each expects, and the order to do it in.",
    image: "/images/expertise-facade.jpg",
    sections: [
      { paragraphs: ["Façade lighting on a commercial or mixed-use building in Dubai is rarely a private decision. The master developer wants to see how the building will sit in the skyline, and the authority wants to know the installation is safe, efficient and does not cause glare or light pollution. A scheme that answers both questions early is approved quickly; one that does not is redesigned on site."] },
      { heading: "What the master developer reviews", paragraphs: ["Expect to submit night renders from the main viewpoints, a short design statement explaining the hierarchy of light (crown, body, base, entrance), the colour temperature and whether the façade changes colour, and the proposed control schedule. Developers of large communities usually have a lighting masterplan with limits on brightness and colour that your scheme must respect.", "We prepare these as a single document with the DIALux model behind it, so the effect shown in the render is the effect the calculation supports."] },
      { heading: "What the authority reviews", paragraphs: ["The authority's review is technical: fixture data sheets with IP and IK ratings, photometric files, the electrical load and circuiting, the dimming protocol, and calculations demonstrating that spill light to the sky and to neighbouring properties stays within limits. Green building requirements add efficacy minimums and control requirements such as scheduled dimming after midnight.", "Fixtures specified for the Gulf, with marine-grade finishes and thermal data at 45 °C, pass this review without questions. Catalogue fixtures from temperate markets often do not."] },
      { heading: "The sequence that saves time", paragraphs: ["Concept and renders first, for the developer. Technical design and calculations second, for the authority. Then procurement, with samples switched on for the consultant, and finally installation and night-time commissioning with the aiming documented. Running these in parallel is tempting and usually costs more: a fixture changed after the authority submission means a resubmission.", "If you have a façade coming up, send us the elevations. We will tell you what the submission needs before anyone draws a fixture."] },
    ],
    related: ["facade-lighting", "lighting-design-calculation", "media-facade-rgbw-lighting"],
  },
  {
    slug: "choosing-colour-temperature-villa",
    title: "Choosing a colour temperature for a villa",
    metaDescription: "2700 K, 3000 K or dim-to-warm: how to choose the colour temperature for a villa in the UAE, room by room, and why mixing temperatures makes a home look cheaper.",
    date: "2026-11-28",
    readMinutes: 4,
    excerpt: "The single decision that most affects how a finished villa feels is one most people never make on purpose.",
    image: "/images/project-07.jpg",
    sections: [
      { paragraphs: ["Colour temperature is the warmth or coolness of white light, measured in kelvin. Lower numbers are warmer. It is the decision that most affects how a finished home feels, and it is usually made by accident, fixture by fixture, as different suppliers deliver different products."] },
      { heading: "Our recommendation for homes", paragraphs: ["2700 K throughout living spaces, bedrooms and gardens. It flatters skin, timber, stone and most finishes, and it is what guests read as 'warm and expensive'. Kitchens and dressing rooms can go to 3000 K where tasks need a little more clarity. Nothing cooler indoors, with the rare exception of a specific feature such as a water wall.", "Dim-to-warm LED, which drifts from 2700 K down toward 1800 K as it dims, is worth specifying in living rooms, dining rooms and bedrooms. It behaves like the incandescent lamps people remember, and it makes evening scenes feel natural rather than merely darker."] },
      { heading: "The mistake to avoid", paragraphs: ["Mixing colour temperatures in one space without a reason. A 3000 K downlight next to a 4000 K cove reads as two different whites, and the eye sees it as a fault. Specify one temperature per room, buy from one supplier batch where possible, and check the binning (we use 3-step MacAdam) so all the fixtures match each other.", "We switch samples on in the actual room before ordering, so the decision is made by looking, not by reading a data sheet."] },
    ],
    related: ["interior-lighting", "cove-linear-led-lighting", "smart-lighting-controls", "home-automation"],
  },
  {
    slug: "solar-street-lighting-uae-what-to-check",
    title: "Solar street lighting in the UAE: what to check before you buy",
    metaDescription: "Battery chemistry, autonomy, panel type, charge controller and pole spacing: the five specifications that decide whether solar street lights in the UAE still work after three summers.",
    date: "2026-11-10",
    readMinutes: 5,
    excerpt: "Solar street lights either work for ten years or fail in two. The difference is in five lines of the specification.",
    image: "/images/solution-solar.jpg",
    sections: [
      { paragraphs: ["Solar street and area lighting has matured into a dependable option for roads, parks, compounds and perimeters in the Gulf, with no trenching and no electricity bill. But the market is full of products that perform for a season and fade. These are the specifications that separate them."] },
      { heading: "1. Battery chemistry", paragraphs: ["Insist on LiFePO4 (lithium iron phosphate). It tolerates Gulf heat, cycles daily for more than ten years and does not degrade the way lead-acid or standard lithium-ion cells do at 50 °C. Ask for the cycle rating at elevated temperature, not at 25 °C."] },
      { heading: "2. Autonomy and reserve", paragraphs: ["A full charge should run the luminaire for at least 36 hours, with smart management that stretches a seven-day reserve through overcast weather and dust storms. Products quoting autonomy only at reduced brightness are hiding a smaller battery."] },
      { heading: "3. Panel type and sizing", paragraphs: ["Monocrystalline panels, sized for the luminaire's actual nightly consumption with margin for dust. Panels should be angled for the site latitude and accessible for cleaning."] },
      { heading: "4. Charge controller", paragraphs: ["MPPT (maximum power point tracking) controllers harvest noticeably more energy than PWM controllers, especially in the mornings and evenings. It is a small cost difference and a large performance one."] },
      { heading: "5. Photometrics and spacing", paragraphs: ["A solar luminaire is still a street light. It needs a proper optic and a calculated pole spacing to meet uniformity. We model every solar scheme in DIALux exactly as we would a mains-powered one.", "Our solar range, delivered with Solux, is specified to all five points. Send us a site plan and we will return a calculated layout."] },
    ],
    related: ["solar-lighting", "street-road-lighting", "landscape-lighting"],
  },
  {
    slug: "led-retrofit-payback-commercial-buildings",
    title: "What an LED retrofit really saves in a commercial building",
    metaDescription: "Realistic energy and maintenance savings from LED and control retrofits in UAE offices, malls and warehouses, how payback is calculated, and what the audit must measure first.",
    date: "2026-10-20",
    readMinutes: 4,
    excerpt: "Fifty to seventy percent is the honest range. Here is where the saving comes from, and how to prove it before you spend.",
    image: "/images/project-08.jpg",
    sections: [
      { paragraphs: ["Replacing fluorescent, metal halide or early LED lighting with current LED and controls is one of the few building upgrades that pays for itself quickly and visibly. The saving is real, but it has to be measured, not assumed."] },
      { heading: "Where the saving comes from", paragraphs: ["Three places. The source: current LED luminaires produce the same light for roughly half the power of fluorescent and a third of metal halide. Controls: occupancy and daylight sensing cut running hours by 30–50 % in offices and car parks. Maintenance: 50,000-hour sources mean lamp changes and access equipment largely disappear from the budget.", "Together, a well-designed retrofit in a UAE commercial building typically cuts lighting energy by 50–70 % and pays back in two to three years."] },
      { heading: "What the audit must measure", paragraphs: ["Installed fixture types and quantities, measured lux levels against the required standard (many older buildings are over-lit, which is a saving in itself), running hours by area, and the tariff. From these we calculate installed load, annual cost and the saving for each option, with capital cost and payback.", "The audit also catches the things that break retrofits: ceilings that cannot take new cut-outs, emergency lighting that must be kept, and tenants who need the work done at night."] },
      { heading: "Proving it afterwards", paragraphs: ["Measurement and verification, comparing metered consumption before and after, is how the saving is confirmed and how retrofit programmes release incentives. We build it into every retrofit we deliver."] },
    ],
    related: ["retrofit-led-energy-upgrades", "lighting-audits-energy-studies", "car-park-industrial-lighting"],
  },
  {
    slug: "lighting-controls-villa-lutron-dynalite-knx",
    title: "Lutron, Dynalite or KNX: choosing a lighting control system for a villa",
    metaDescription: "How to choose between Lutron, Philips Dynalite and KNX for a villa in the UAE: circuits, integrations, keypads, wireless retrofit and what each system does best.",
    date: "2026-09-30",
    readMinutes: 5,
    excerpt: "All three will dim your lights. They differ in how they are wired, what they integrate with and who can support them later.",
    image: "/images/solution-controls.jpg",
    sections: [
      { paragraphs: ["A villa lighting control system is a long-term decision: it is wired into the walls and it has to be supported for the life of the house. The three platforms we install most often are Lutron, Philips Dynalite and KNX, and each suits a different kind of project."] },
      { heading: "Lutron", paragraphs: ["The reference for residential dimming quality and keypad design. HomeWorks suits large villas with many circuits and blinds; RA3 and Caséta suit smaller homes and apartments, including wireless retrofit with no rewiring. Integration with audio, climate and voice assistants is mature."] },
      { heading: "Philips Dynalite", paragraphs: ["A robust, scalable system equally at home in villas and hotels, with excellent DALI integration and scheduling. A strong choice when the same family owns commercial property and wants one platform, or when the villa has extensive façade and landscape lighting on DALI."] },
      { heading: "KNX", paragraphs: ["An open standard with thousands of compatible products, ideal when lighting, climate, blinds, security and energy monitoring must all sit on one bus and the client wants freedom to change integrators later. It rewards careful design and programming."] },
      { heading: "How we decide", paragraphs: ["From the drawings: circuit count, blind and climate integration, whether the home is new or existing, and the budget. We then design the system, install it with the electrical contractor, and program scenes on site with the family present. All three platforms are supported by our team after handover."] },
    ],
    related: ["smart-lighting-controls", "home-automation", "interior-lighting"],
  },
];

export const articleBySlug = (slug: string) => insights.find((a) => a.slug === slug);
