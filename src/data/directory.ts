import type { Tri } from "../strings";

export type AgencyStatus = "LISTED" | "OFFICIAL WARNING";

export type Agency = {
  id: string;
  name: string;
  city: string;
  destination: string;
  status: AgencyStatus;
  source: string;
  lastUpdated: string;
};

/**
 * Fictional sample register. Names, cities and dates are illustrative and do
 * not describe any real recruitment agency.
 */
export const agencies: Agency[] = [
  {
    id: "selam-horizon",
    name: "Selam Horizon Employment Services",
    city: "Addis Ababa",
    destination: "Saudi Arabia · UAE",
    status: "LISTED",
    source: "Sample licensing bulletin 2025-08",
    lastUpdated: "12 Aug 2025",
  },
  {
    id: "abyssinia-bridge",
    name: "Abyssinia Bridge Manpower",
    city: "Adama",
    destination: "Qatar · Kuwait",
    status: "LISTED",
    source: "Sample licensing bulletin 2025-07",
    lastUpdated: "30 Jul 2025",
  },
  {
    id: "nile-gate",
    name: "Nile Gate Recruitment",
    city: "Bahir Dar",
    destination: "UAE · Bahrain",
    status: "LISTED",
    source: "Sample licensing bulletin 2025-06",
    lastUpdated: "04 Jun 2025",
  },
  {
    id: "birhan-star",
    name: "Birhan Star Placement",
    city: "Hawassa",
    destination: "Saudi Arabia",
    status: "LISTED",
    source: "Sample licensing bulletin 2025-05",
    lastUpdated: "21 May 2025",
  },
  {
    id: "rift-valley-labour",
    name: "Rift Valley Labour Solutions",
    city: "Jimma",
    destination: "Jordan · Qatar",
    status: "LISTED",
    source: "Sample licensing bulletin 2025-04",
    lastUpdated: "09 Apr 2025",
  },
  {
    id: "addis-compass",
    name: "Addis Compass Overseas",
    city: "Addis Ababa",
    destination: "UAE · Oman",
    status: "LISTED",
    source: "Sample licensing bulletin 2025-03",
    lastUpdated: "18 Mar 2025",
  },
  {
    id: "golden-route",
    name: "Golden Route Brokerage",
    city: "Dire Dawa",
    destination: "Lebanon · Kuwait",
    status: "OFFICIAL WARNING",
    source: "Sample consumer complaint record 2025-02",
    lastUpdated: "02 Feb 2025",
  },
  {
    id: "tana-express",
    name: "Tana Express Visa Desk",
    city: "Gondar",
    destination: "Saudi Arabia",
    status: "OFFICIAL WARNING",
    source: "Sample consumer complaint record 2025-01",
    lastUpdated: "16 Jan 2025",
  },
];

export type SupportResource = {
  id: string;
  name: string;
  service: Tri;
  assistanceType: Tri;
  phone: string;
  phoneDisplay: string;
  location: Tri;
  source: string;
  verificationDate: string;
  verified: boolean;
};

/**
 * Fictional directory entries used to demonstrate the verification states.
 *
 * No real phone numbers are published in this prototype. Every entry stays
 * unverified until a named reviewer checks the details against an official
 * source and records the date. The UI must never present these as live
 * referral contacts.
 */
export const supportResources: SupportResource[] = [
  {
    id: "women-children-hotline",
    name: "Women and Children's Hotline",
    service: {
      en: "A national toll-free line for women and children in immediate danger, staffed around the clock.",
      am: "በአደጋ ላይ ለሚገኙ ሴቶችና ሕፃናት የሀገር አቀፍ ነፃ መስመር፤ በሙሉ ሰዓት ያገለግላል።",
      om: "Bilbila biyyaalessa bilisaa dubartootaa fi daa'immanii balaa keessa jiraniif, sa'aatii hunda tajaajila.",
    },
    assistanceType: { en: "Emergency response", am: "የአደጋ ጊዜ ምላሽ", om: "Deebii hatattamaa" },
    phone: "",
    phoneDisplay: "",
    location: { en: "Nationwide", am: "በሀገር አቀፍ", om: "Biyya guutuutti" },
    source: "Prototype placeholder — not verified",
    verificationDate: "—",
    verified: false,
  },
  {
    id: "safehouse-addis",
    name: "Addis Women's Safe House",
    service: {
      en: "Short-term shelter, meals and a case worker for women returning from abroad without documents or pay.",
      am: "ከውጭ ሀገር ያለ ሰነድ ወይም ያለ ክፍያ ለሚመለሱ ሴቶች የአጭር ጊዜ መጠለያ፣ ምግብና የጉዳይ ሠራተኛ።",
      om: "Dubartoota biyya alaa irraa sanada ykn mindaa malee deebi'aniif da'annoowwan yeroo gabaabaa, nyaata fi hojjetaa dhimmaa.",
    },
    assistanceType: { en: "Shelter and case support", am: "መጠለያና የጉዳይ ድጋፍ", om: "Da'annoowwan fi deeggarsa dhimmaa" },
    phone: "",
    phoneDisplay: "",
    location: { en: "Addis Ababa", am: "አዲስ አበባ", om: "Finfinnee" },
    source: "Prototype placeholder — not verified",
    verificationDate: "—",
    verified: false,
  },
  {
    id: "labour-clinic",
    name: "Labour Rights Clinic",
    service: {
      en: "Free walk-in advice on contracts, unpaid wages and licence checks, with a paralegal on duty five days a week.",
      am: "ስለ ውል፣ ያልተከፈለ ደመወዝና የፍቃድ ማረጋገጫ ነፃ ምክር፤ በሳምንት አምስት ቀናት የሕግ አማካሪ ይገኛል።",
      om: "Waliigaltee, mindaa hin kaffalamne fi mirkaneessa hayyama irratti gorsa bilisaa; torbanitti guyyaa shan ogeessi seeraa jira.",
    },
    assistanceType: { en: "Legal advice", am: "የሕግ ምክር", om: "Gorsa seeraa" },
    phone: "",
    phoneDisplay: "",
    location: { en: "Addis Ababa", am: "አዲስ አበባ", om: "Finfinnee" },
    source: "Prototype placeholder — not verified",
    verificationDate: "—",
    verified: false,
  },
  {
    id: "hawassa-migrant",
    name: "Hawassa Migrant Support Centre",
    service: {
      en: "Pre-departure orientation, document safekeeping advice and referral to embassy contacts abroad.",
      am: "ከመጓዝ በፊት የሚሰጥ ስልጠና፣ ሰነድ በአግባቡ ስለመያዝ ምክርና በውጭ ሀገር ወደ ኤምባሲ እውቂያዎች ማስተላለፍ።",
      om: "Leenjii imala duraa, gorsa sanada sirriitti qabachuu fi gara qunnamtii embaasii biyya alaa ergaa.",
    },
    assistanceType: { en: "Pre-departure guidance", am: "ከመጓዝ በፊት መመሪያ", om: "Qajeelfama imala duraa" },
    phone: "",
    phoneDisplay: "",
    location: { en: "Hawassa", am: "ሀዋሳ", om: "Hawaasaa" },
    source: "Prototype placeholder — not verified",
    verificationDate: "—",
    verified: false,
  },
  {
    id: "dire-dawa-desk",
    name: "Dire Dawa Women's Desk",
    service: {
      en: "Complaint intake for returning workers. Keep a copy of your contract and any receipts before visiting.",
      am: "ለሚመለሱ ሠራተኞች ቅሬታ መቀበያ። ከመሄድዎ በፊት የውልዎንና ደረሰኞችን ቅጂ ይያዙ።",
      om: "Hojjettoota deebi'aniif komii fudhachuu. Osoo hin deemin koppii waliigaltee fi nagahee qabadhu.",
    },
    assistanceType: { en: "Complaint intake", am: "ቅሬታ መቀበል", om: "Komii fudhachuu" },
    phone: "",
    phoneDisplay: "",
    location: { en: "Dire Dawa", am: "ድሬዳዋ", om: "Dirre Dhawaa" },
    source: "Prototype placeholder — not verified",
    verificationDate: "—",
    verified: false,
  },
  {
    id: "community-bridge",
    name: "Community Bridge Volunteers",
    service: {
      en: "Neighbourhood volunteers who accompany women to report, and help families stay in contact.",
      am: "ሪፖርት ለማድረግ ሴቶችን የሚያጀቡና ቤተሰቦች እንዲገናኙ የሚረዱ የጎረቤት በጎ ፈቃደኞች።",
      om: "Fedhiidhaan hawaasa ollaa dubartoota gabaasaaf waliin deemaniif, maatiin akka wal qunnamu gargaaran.",
    },
    assistanceType: { en: "Accompaniment", am: "አብሮ መሄድ", om: "Waliin deemuu" },
    phone: "",
    phoneDisplay: "",
    location: { en: "Adama", am: "አዳማ", om: "Adaamaa" },
    source: "Prototype placeholder — not verified",
    verificationDate: "—",
    verified: false,
  },
];
