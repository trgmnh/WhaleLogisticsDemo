/**
 * Fallback site content, taken from the approved design (whale-logistics.html).
 * This is the site's content for now. When Sanity is connected, the lookups in
 * src/lib/cms.ts read from Sanity first and fall back to these values.
 */
import { companyPages } from './companyPages'

export const company = {
  name: 'Whale Logistics',
  legalName: 'Whale Logistics (Australia) Pty Ltd',
  abn: '22 605 301 460',
  tagline: 'People driven by technology.',
  phone: { label: '02 9531 7662', href: 'tel:+61295317662' },
  email: 'sales@whalelogistics.au',
  portalUrl:
    'https://prod1.expedientsoftware.com.au/webportal/whale-logistics-australia/customer/dashboard',
  linkedin: 'https://www.linkedin.com/company/whale-logistics-australia/',
}

export type NavLink = { label: string; href: string; external?: boolean }

export const defaultHeader = {
  utility: [{ label: 'Track and trace', href: company.portalUrl, external: true }] as NavLink[],
  nav: [
    { label: 'Company', href: '/company' },
    { label: 'Services', href: '/services' },
    { label: 'Technology', href: '/technology' },
    { label: 'Resources', href: '/resources' },
    { label: 'Contact', href: '/contact' },
  ] as NavLink[],
  cta: { label: 'Get a quote', href: '/contact' } as NavLink,
}

export const offices = [
  {
    name: 'Sydney head office',
    address: 'Level 1, 2/34 Banksia Road, Caringbah NSW 2229',
    phone: '02 9531 7662',
  },
  {
    name: 'Melbourne office',
    address: 'Suite 18a, 80-82 Keilor Road, Essendon North VIC 3041',
    phone: '03 9570 1799',
  },
]

export const defaultFooter = {
  tagline: company.tagline,
  columns: [
    {
      heading: 'Services',
      links: [
        { label: 'Sea freight imports', href: '/services/sea-freight-imports' },
        { label: 'Air freight', href: '/services/air-freight' },
        { label: 'Customs and biosecurity', href: '/services/customs-and-biosecurity' },
        { label: 'Rail, road and delivery', href: '/services/rail-road-and-delivery' },
        { label: 'Exports and cargo insurance', href: '/services/exports-and-cargo-insurance' },
      ],
    },
    {
      heading: 'Customers',
      links: [
        { label: 'Customer portal', href: company.portalUrl, external: true },
        { label: 'Get a quote', href: '/contact' },
        { label: 'Resources', href: '/resources' },
        { label: 'Get Help', href: '/resources/get-help' },
      ],
    },
    {
      heading: 'Company',
      links: [
        ...Object.values(companyPages),
        { label: 'Technology', href: '/technology' },
        { label: 'Contact', href: '/contact' },
      ],
    },
  ] as { heading: string; links: NavLink[] }[],
  legal: [
    {
      label: 'Terms and conditions',
      href: 'https://whalelogistics.au/terms-and-conditions/',
      external: true,
    },
    { label: 'Privacy policy', href: 'https://whalelogistics.au/privacy-policy/', external: true },
  ] as NavLink[],
}

export type ServiceContent = {
  slug: string
  title: string
  summary: string
  people: string
  platform: string
  image: string
  imageAlt: string
}

export const defaultServices: ServiceContent[] = [
  {
    slug: 'sea-freight-imports',
    title: 'Sea freight imports',
    summary:
      'FCL and LCL sea freight from China, Asia, Europe and the Americas into Sydney, Melbourne and Brisbane. Our deepest experience is China to the east coast, where we track capacity and blank sailings every week so you can plan around them.',
    people: 'Bookings, procurement and your key account manager',
    platform: 'Bookings Portal, Freight by Exception, capacity tracking',
    image: '/images/ship-top.webp',
    imageAlt: 'Container ship carrying sea freight to Australia, seen from above',
  },
  {
    slug: 'air-freight',
    title: 'Air freight',
    summary:
      'International air freight into Australia for urgent, high-value or launch-critical stock. Express, consolidated and charter options, cleared at the airport and delivered by our own transport team.',
    people: 'Bookings team and key account managers',
    platform: 'Milestone alerts',
    image: '/images/ship-dusk.webp',
    imageAlt: 'Cargo ship at dusk',
  },
  {
    slug: 'customs-and-biosecurity',
    title: 'Customs and biosecurity',
    summary:
      'Licensed customs brokers in house for clearance in Sydney, Melbourne and Brisbane. Tariff classification, duty and GST, free trade agreement claims, permits, biosecurity inspections and BMSB seasonal measures.',
    people: 'Luke McKinnon and Laurie Cush, licensed customs brokers',
    platform: 'Automated document checks',
    image: '/images/cranes.webp',
    imageAlt: 'Gantry cranes at a container terminal',
  },
  {
    slug: 'rail-road-and-delivery',
    title: 'Rail, road and delivery',
    summary:
      'Rail and road freight across Australia, container transport from Port Botany and the Port of Melbourne, delivery bookings and empty returns, coordinated by our own transport team so detention charges don’t creep up on you.',
    people: 'David, Brendan and Louie, transport coordinators',
    platform: 'Delivery booking automation',
    image: '/images/terminal.webp',
    imageAlt: 'Containers at a terminal ready for delivery',
  },
  {
    slug: 'exports-and-cargo-insurance',
    title: 'Exports and cargo insurance',
    summary:
      'Export freight by sea and air from Australia, with the same team and standards as our imports. Add goods-in-transit cover from our partner FreightInsure when you book.',
    people: 'Lachmini Daehler, marine logistics',
    platform: 'FreightInsure, claims by FreightSafe',
    image: '/images/ship-wake.webp',
    imageAlt: 'Ship at sea leaving a long wake',
  },
]

export type PostCard = {
  publishedAt?: string | null
  slug: string
  title: string
  excerpt: string
  category: string
  image: string
  imageAlt: string
}

export const defaultPosts: PostCard[] = [
  // Sample publication dates for the demo content when the CMS is unavailable.
  {
    slug: 'blank-sailings-east-coast',
    publishedAt: '2026-11-24T00:00:00Z',
    title: 'Blank sailings to the east coast: what to plan for this month',
    excerpt:
      'Scheduled versus sailed capacity from China to Sydney and Melbourne, and how to book around cancelled sailings.',
    category: 'Market update',
    image: '/images/ship-wake.webp',
    imageAlt: 'Container ship at sea',
  },
  {
    slug: 'bmsb-season-explained',
    publishedAt: '2026-11-20T00:00:00Z',
    title: 'BMSB season explained: what importers need to do now',
    excerpt:
      'Target goods shipped between 1 September and 30 April need seasonal treatment. Here is what that means for your cargo.',
    category: 'Customs',
    image: '/images/ship-dusk.webp',
    imageAlt: 'Cargo ship at dusk',
  },
  {
    slug: 'first-import-from-china',
    publishedAt: '2026-11-17T00:00:00Z',
    title: 'Your first import from China, step by step',
    excerpt:
      'Duty, GST, documents and timing, explained before anything ships. A checklist for first-time importers.',
    category: 'Guide',
    image: '/images/port-sunset.webp',
    imageAlt: 'Container port at sunset',
  },
  {
    slug: 'fcl-or-lcl-choosing-a-container',
    publishedAt: '2026-11-13T00:00:00Z',
    title: 'FCL or LCL: choosing the right option for your cargo',
    excerpt:
      'A full container or shared space? Understand the differences in cost, handling and timing before you book your next shipment.',
    category: 'Guide',
    image: '/images/ship-wake.webp',
    imageAlt: 'Container ship carrying freight at sea',
  },
  {
    slug: 'shipping-documents-checklist',
    publishedAt: '2026-11-10T00:00:00Z',
    title: 'Your shipping documents checklist, before cargo leaves',
    excerpt:
      'Commercial invoices, packing lists and bills of lading: get the details ready early to help your shipment move smoothly.',
    category: 'Guide',
    image: '/images/tablet-review.webp',
    imageAlt: 'A team reviewing shipment details on a tablet',
  },
  {
    slug: 'shipment-visibility-milestones',
    publishedAt: '2026-11-06T00:00:00Z',
    title: 'Shipment visibility: the milestones that matter',
    excerpt:
      'From booking confirmation to final delivery, understand the updates that help your team plan the next step.',
    category: 'Technology',
    image: '/images/terminal.webp',
    imageAlt: 'Shipping containers and cranes at a freight terminal',
  },
  {
    slug: 'planning-container-delivery',
    publishedAt: '2026-11-03T00:00:00Z',
    title: 'Planning a smoother container delivery',
    excerpt:
      'Prepare your delivery site, coordinate the unloading window and plan the empty return before your container arrives.',
    category: 'Transport',
    image: '/images/port-sunset.webp',
    imageAlt: 'Container port operations at sunset',
  },
]

export const quickAnswers = [
  {
    q: 'How long does sea freight take from China to Sydney?',
    a: 'Usually about two to three weeks port to port for a full container, plus time for clearance and delivery.',
  },
  {
    q: 'Do I pay GST on imported goods?',
    a: 'Yes. GST of 10% applies to most imports, calculated on the customs value plus duty, international freight and insurance.',
  },
  {
    q: 'What is the difference between FCL and LCL?',
    a: 'FCL means you book a whole container. LCL means your goods share a container and you pay for the space you use.',
  },
  {
    q: 'What does a freight forwarder do?',
    a: 'A freight forwarder organises the international movement of your goods: booking space with shipping lines and airlines, managing documents, arranging customs clearance and delivering to your door.',
  },
]

export const importSteps = [
  {
    icon: 'plan-and-quote',
    title: 'Plan & Quote',
    text: 'Share your cargo details and receive a quote tailored to your shipment.',
  },
  {
    icon: 'book-and-prepare',
    title: 'Book & Prepare',
    text: 'Confirm your booking and get your cargo ready for shipment.',
  },
  {
    icon: 'customs-and-documentation',
    title: 'Customs & Documentation',
    text: 'We prepare the documents and coordinate customs requirements for your shipment.',
  },
  {
    icon: 'transport',
    title: 'Transport',
    text: 'Your cargo moves by sea, air or road through our global network.',
  },
  {
    icon: 'local-handling',
    title: 'Local Handling',
    text: 'We coordinate arrival, customs release and local distribution at your destination.',
  },
  {
    icon: 'final-delivery',
    title: 'Final Delivery',
    text: 'We arrange delivery to your destination and keep you informed along the way.',
  },
] as const

export const techTools = [
  {
    icon: 'alert',
    title: 'Freight by Exception',
    text: 'Watches every shipment and raises only the ones that need attention. ASCLA 2026 finalist, Big Data, IT and BI.',
  },
  {
    icon: 'booking',
    title: 'Bookings Portal',
    text: 'Send orders by upload or API, and keep suppliers and products in sync with your system.',
  },
  {
    icon: 'automation',
    title: 'Automation in operations',
    text: 'Data entry, status updates and document handling run automatically, so our people spend their time on you.',
  },
  {
    icon: 'capacity',
    title: 'Capacity intelligence',
    text: 'A weekly view of scheduled versus sailed capacity from China to the east coast, blank sailings included.',
  },
] as const

export type HeroFeature = {
  icon: 'sea' | 'air' | 'road' | 'warehouse'
  title: string
  subtitle: string
}

export type HeroContent = {
  eyebrow: string
  headline: string
  highlight: string
  subtext: string
  primary: { label: string; href: string }
  secondary: { label: string; href: string }
  image: { src: string; alt: string }
  features: HeroFeature[]
}

/** Homepage hero copy from the approved mockup. Sanity's "Homepage hero" overrides it. */
export const defaultHero: HeroContent = {
  eyebrow: 'Freight forwarder and customs broker in Sydney and Melbourne',
  headline: 'People driven by',
  highlight: 'technology.',
  subtext:
    'Named Freight Forwarder of the Year 2025 at the DCN Australian Shipping and Maritime Industry Awards.',
  primary: { label: 'Get a Quote', href: '/#quote' },
  secondary: { label: 'Track a Shipment', href: '#shipment-tracking' },
  image: {
    src: '/images/suspended-containers-hero.webp',
    alt: 'Navy and orange Whale Logistics containers suspended over orange waves',
  },
  features: [
    { icon: 'sea', title: 'Sea Freight', subtitle: 'Reliable global shipping' },
    { icon: 'air', title: 'Air Freight', subtitle: 'Fast and flexible delivery' },
    { icon: 'road', title: 'Road Freight', subtitle: 'Domestic and cross-border' },
    { icon: 'warehouse', title: 'Warehousing', subtitle: 'Secure and efficient storage' },
  ],
}

/** About page: "Whale at a glance" company facts. */
export type GlanceFact = { label: string; text: string }

export const aboutGlance = {
  intro:
    'SOS Consultants joined Whale in December 2024. The SOS brand and team continue from Brighton East, Melbourne.',
  facts: [
    {
      label: 'Company',
      text: `${company.legalName}, ABN ${company.abn}`,
    },
    {
      label: 'What we do',
      text: 'Freight forwarding and customs brokerage: sea freight (FCL and LCL), air freight, customs clearance, rail and road transport, exports and cargo insurance',
    },
    {
      label: 'Speciality',
      text: 'Imports into Australia, especially China to the east coast',
    },
    {
      label: 'Offices',
      text: 'Caringbah, Sydney (head office) and Essendon North, Melbourne',
    },
    {
      label: 'Founded',
      text: '2015, by Managing Director Ryan Cummings. Australian owned',
    },
    {
      label: 'Recognition',
      text: 'Freight Forwarder of the Year 2025, DCN Awards',
    },
  ] as GlanceFact[],
}

/** About page: "Our people" section and careers band. */
export const aboutPeople = {
  lede: 'Key account managers, licensed customs brokers, bookings, transport and technology specialists in Sydney and Melbourne. Every profile shows what that person looks after and the technology that backs them up.',
  teamLink: { label: 'Show the whole team', href: companyPages.team.href } as NavLink,
  linkedinLink: {
    label: 'Follow Whale on LinkedIn',
    href: company.linkedin,
    external: true,
  } as NavLink,
  cards: [
    {
      title: 'Our Caringbah head office',
      image: '/images/bookings-team.webp',
      alt: 'Whale Logistics staff working at laptops around a long boardroom table',
      href: '/contact',
    },
    {
      title: 'Innovation Team with UOW students',
      image: '/images/developer.webp',
      alt: 'A student coding on a laptop at the Whale and UOW hackathon',
      href: `${companyPages.partners.href}#university-of-wollongong`,
    },
    {
      title: 'Future of Freight events',
      image: '/images/event.webp',
      alt: 'Guests mingling at a Whale Logistics industry event',
      href: '/resources/events',
    },
  ],
  careers: {
    title: 'Careers at Whale',
    text: 'Freight people who want better tools, and tech people who want real problems. Based in Caringbah, Sydney, with team members in Melbourne.',
    link: { label: 'See open roles', href: companyPages.careers.href } as NavLink,
  },
}
