/**
 * Certificate gallery — every credential rendered to /public/certificates.
 *
 * This is static on purpose: the images live in the repo, so the gallery
 * always renders regardless of whether Supabase is configured. To add a new
 * certificate, drop a JPG into /public/certificates and append an entry here.
 */

export type CertCategory = "networking" | "security" | "ai" | "foundations";

export type CertKind = "certification" | "specialization" | "course" | "award";

export type CertItem = {
  slug: string;
  title: string;
  issuer: string;
  /** Where the course was delivered, if different from the issuer. */
  platform?: string;
  /** ISO date (YYYY-MM-DD) or a bare year (YYYY) when only the year is known. */
  date: string;
  hours?: string;
  category: CertCategory;
  kind: CertKind;
  image: string;
  verifyUrl?: string;
  summary: string;
};

export const CERT_CATEGORIES: { id: CertCategory; label: string; short: string }[] = [
  { id: "networking", label: "Networking", short: "Network" },
  { id: "security", label: "Cybersecurity", short: "Security" },
  { id: "ai", label: "AI & Data", short: "AI" },
  { id: "foundations", label: "Cloud & Foundations", short: "Cloud" },
];

/** Accent colour per issuer, used for small dots/rings — not logos. */
export const ISSUER_ACCENT: Record<string, string> = {
  CompTIA: "#c8102e",
  Cisco: "#049fd9",
  Fortinet: "#ee3124",
  Microsoft: "#00a4ef",
  Google: "#4285f4",
  IBM: "#0f62fe",
  Packt: "#f26522",
  Splunk: "#65a637",
  "Ministry of Digital Malaysia": "#2563eb",
  "Bahtera Digital Technology": "#eab308",
};

const img = (slug: string) => `/certificates/${slug}.jpg`;
const coursera = (code: string) => `https://coursera.org/verify/${code}`;

const RAW: Omit<CertItem, "image">[] = [
  // ── Headline credentials ────────────────────────────────────────────
  {
    slug: "comptia-security-plus",
    title: "CompTIA Security+ (SY0-701)",
    issuer: "CompTIA",
    date: "2025-07-11",
    category: "security",
    kind: "certification",
    verifyUrl: "https://verify.comptia.org",
    summary:
      "Industry-recognised certification covering threats, architecture, operations, incident response and governance. Valid until July 2028.",
  },
  {
    slug: "ctf-bayang-satria-2025",
    title: "Top 10 — 3108 CTF: Bayang Satria 2025",
    issuer: "Bahtera Digital Technology",
    date: "2025",
    category: "security",
    kind: "award",
    summary:
      "Placed in the top 10 of the 3108 CTF: Bayang Satria 2025 capture-the-flag competition, competing as fxfanxy.",
  },

  // ── Networking ──────────────────────────────────────────────────────
  {
    slug: "cisco-network-architecture-fundamentals",
    title: "Network Architecture Fundamentals",
    issuer: "Cisco",
    platform: "Coursera",
    date: "2026-11-21",
    category: "networking",
    kind: "course",
    verifyUrl: coursera("TB24N2WM1VM3"),
    summary: "Cisco Learning & Certifications course on designing campus, WAN and data-centre network architectures.",
  },
  {
    slug: "cisco-network-security",
    title: "Network Security",
    issuer: "Cisco",
    platform: "Coursera",
    date: "2026-11-23",
    category: "networking",
    kind: "course",
    verifyUrl: coursera("N44QDBB6868U"),
    summary: "Securing network infrastructure — access control, segmentation, firewalls and secure device management.",
  },
  {
    slug: "fortinet-network-security-support-engineer",
    title: "Network Security Support Engineer",
    issuer: "Fortinet",
    platform: "Coursera",
    date: "2026-11-21",
    category: "networking",
    kind: "course",
    verifyUrl: coursera("TZT7Q33BU45B"),
    summary: "Fortinet Training Institute course on supporting and troubleshooting network security deployments.",
  },
  {
    slug: "microsoft-secure-networking",
    title: "Introduction to Secure Networking",
    issuer: "Microsoft",
    platform: "Coursera",
    date: "2026-11-26",
    category: "networking",
    kind: "course",
    verifyUrl: coursera("IBB4K4PXQWHJ"),
    summary: "Network protocols, secure network design and the controls that protect traffic in transit.",
  },
  {
    slug: "packt-networking-fundamentals",
    title: "Networking Fundamentals & Network Access",
    issuer: "Packt",
    platform: "Coursera",
    date: "2026-11-19",
    category: "networking",
    kind: "course",
    verifyUrl: coursera("T12R1ULCVUHY"),
    summary: "OSI/TCP-IP models, addressing, switching, VLANs and wireless network access.",
  },
  {
    slug: "microsoft-networking-and-cloud-computing",
    title: "Introduction to Networking and Cloud Computing",
    issuer: "Microsoft",
    platform: "Coursera",
    date: "2026-11-17",
    category: "networking",
    kind: "course",
    verifyUrl: coursera("NYQ62X2LVN9A"),
    summary: "Core networking concepts alongside cloud service models and Azure fundamentals.",
  },
  {
    slug: "microsoft-foundations-specialization",
    title: "Microsoft Foundations of Cybersecurity, Networking & Cloud Systems",
    issuer: "Microsoft",
    platform: "Coursera",
    date: "2026-11-17",
    category: "networking",
    kind: "specialization",
    verifyUrl: "https://coursera.org/verify/specialization/IPG81XDOET3T",
    summary:
      "3-course specialization: networking protocols, cloud computing, authentication & encryption, threat mitigation and identity management.",
  },

  // ── Cybersecurity ───────────────────────────────────────────────────
  {
    slug: "microsoft-defender-cybersecurity-solutions",
    title: "Cybersecurity Solutions and Microsoft Defender",
    issuer: "Microsoft",
    platform: "Coursera",
    date: "2026-11-26",
    category: "security",
    kind: "course",
    verifyUrl: coursera("GTTTCVDPOTHX"),
    summary: "Threat protection, endpoint security and security operations with Microsoft Defender.",
  },
  {
    slug: "microsoft-identity-access-azure-ad",
    title: "Cybersecurity Identity and Access Solutions using Azure AD",
    issuer: "Microsoft",
    platform: "Coursera",
    date: "2026-11-24",
    category: "security",
    kind: "course",
    verifyUrl: coursera("CZ6MB336VRWD"),
    summary: "Identity & access management with Azure AD (Entra ID): MFA, conditional access and governance.",
  },
  {
    slug: "splunk-search-expert-101",
    title: "Splunk Search Expert 101",
    issuer: "Splunk",
    platform: "Coursera",
    date: "2026-11-24",
    category: "security",
    kind: "course",
    verifyUrl: coursera("1U94ZITJRI36"),
    summary: "Writing efficient SPL searches to investigate logs and events in Splunk.",
  },
  {
    slug: "packt-system-hacking-malware",
    title: "System Hacking, Malware Threats, and Network Attacks",
    issuer: "Packt",
    platform: "Coursera",
    date: "2026-11-28",
    category: "security",
    kind: "course",
    verifyUrl: coursera("U34J41FNPK25"),
    summary: "How attackers compromise systems — malware families, sniffing, DoS and session hijacking — and how to defend.",
  },
  {
    slug: "packt-ethical-hacking-recon",
    title: "Introduction to Ethical Hacking and Recon Techniques",
    issuer: "Packt",
    platform: "Coursera",
    date: "2026-11-20",
    category: "security",
    kind: "course",
    verifyUrl: coursera("UTUY6634CGUE"),
    summary: "Ethical hacking methodology, footprinting, scanning and enumeration.",
  },
  {
    slug: "microsoft-computers-os-security",
    title: "Introduction to Computers and Operating Systems and Security",
    issuer: "Microsoft",
    platform: "Coursera",
    date: "2026-11-16",
    category: "security",
    kind: "course",
    verifyUrl: coursera("VF5KTNZROSFY"),
    summary: "Computer hardware, operating systems and the security fundamentals that protect them.",
  },
  {
    slug: "mydigital-personal-data-protection",
    title: "Personal Data Protection: Rights of Data Subjects",
    issuer: "Ministry of Digital Malaysia",
    date: "2026-11-13",
    category: "security",
    kind: "course",
    summary: "Rights and protections under Malaysia's Personal Data Protection Act 2010 (Act 709).",
  },
  {
    slug: "mydigital-cybersafe-untuk-rakyat",
    title: "CyberSAFE untuk Rakyat",
    issuer: "Ministry of Digital Malaysia",
    date: "2026-10-28",
    hours: "40 mins",
    category: "security",
    kind: "course",
    summary: "Threat identification, risk management and implementing effective security measures.",
  },

  // ── AI & Data ───────────────────────────────────────────────────────
  {
    slug: "google-ai-for-data-analysis",
    title: "AI for Data Analysis",
    issuer: "Google",
    platform: "Coursera",
    date: "2026-11-17",
    category: "ai",
    kind: "course",
    verifyUrl: coursera("HJPFFDIG6W3U"),
    summary: "Using AI tools to clean, explore, analyse and visualise data — part of Google Career Certificates.",
  },
  {
    slug: "mydigital-gpaisa",
    title: "Garis Panduan Pengadaptasian AI Sektor Awam (GPAISA)",
    issuer: "Ministry of Digital Malaysia",
    date: "2026-10-29",
    hours: "4 hours",
    category: "ai",
    kind: "course",
    summary: "Assessment on the principles, governance and best practices for adopting AI in Malaysia's public sector.",
  },
  {
    slug: "mydigital-ai-fluency",
    title: "AI Fluency",
    issuer: "Ministry of Digital Malaysia",
    date: "2026-10-29",
    hours: "4 hours",
    category: "ai",
    kind: "course",
    summary: "Comprehensive understanding of AI and ethics in AI development — co-created with Microsoft AIForMYFuture.",
  },
  {
    slug: "mydigital-introduction-to-ai",
    title: "Introduction to AI",
    issuer: "Ministry of Digital Malaysia",
    date: "2026-10-29",
    hours: "4 hours",
    category: "ai",
    kind: "course",
    summary: "Foundational understanding of artificial intelligence and its responsible everyday application.",
  },
  {
    slug: "mydigital-generative-ai",
    title: "Introduction to Generative AI",
    issuer: "Ministry of Digital Malaysia",
    date: "2026-10-29",
    hours: "30 mins",
    category: "ai",
    kind: "course",
    summary: "Core concepts, techniques and applications of generative AI — part of Intel® Digital Readiness.",
  },
  {
    slug: "mydigital-ai-nation-2030",
    title: "AI Nation 2030: The MADANI Approach",
    issuer: "Ministry of Digital Malaysia",
    date: "2026-10-29",
    hours: "30 mins",
    category: "ai",
    kind: "course",
    summary: "Malaysia's national AI vision, MADANI values and responsible AI adoption.",
  },
  {
    slug: "mydigital-agentic-ai-for-all",
    title: "Agentic AI for All",
    issuer: "Ministry of Digital Malaysia",
    date: "2026-10-28",
    hours: "2 hours",
    category: "ai",
    kind: "course",
    summary: "AI agents, prompt engineering, workflow automation and responsible AI in the workplace.",
  },
  {
    slug: "mydigital-ai-safety",
    title: "AI Safety",
    issuer: "Ministry of Digital Malaysia",
    date: "2026-10-28",
    hours: "40 mins",
    category: "ai",
    kind: "course",
    summary: "Ethical principles and safe practices in artificial intelligence.",
  },

  // ── Cloud & Foundations ─────────────────────────────────────────────
  {
    slug: "ibm-introduction-to-technical-support",
    title: "Introduction to Technical Support",
    issuer: "IBM",
    platform: "Coursera",
    date: "2026-11-23",
    category: "foundations",
    kind: "course",
    verifyUrl: coursera("I5JPSNV33GDD"),
    summary: "The technical support role, ticketing, troubleshooting methodology and customer service.",
  },
  {
    slug: "microsoft-introduction-to-computers",
    title: "Introduction to Computers",
    issuer: "Microsoft",
    platform: "Coursera",
    date: "2026-11-21",
    category: "foundations",
    kind: "course",
    verifyUrl: coursera("39GV8PZIF306"),
    summary: "Computer components, operating systems and everyday IT fundamentals.",
  },
  {
    slug: "mydigital-cloud-untuk-rakyat",
    title: "Cloud untuk Rakyat",
    issuer: "Ministry of Digital Malaysia",
    date: "2026-10-28",
    hours: "40 mins",
    category: "foundations",
    kind: "course",
    summary: "Cloud computing fundamentals, key services and components.",
  },
  {
    slug: "mydigital-blockchain-untuk-rakyat",
    title: "Blockchain untuk Rakyat",
    issuer: "Ministry of Digital Malaysia",
    date: "2026-10-28",
    hours: "40 mins",
    category: "foundations",
    kind: "course",
    summary: "Fundamental blockchain technology and its use in digital transactions.",
  },
  {
    slug: "mydigital-quantum-untuk-rakyat",
    title: "Quantum untuk Rakyat",
    issuer: "Ministry of Digital Malaysia",
    date: "2026-10-28",
    hours: "30 mins",
    category: "foundations",
    kind: "course",
    summary: "Principles, current capabilities and real-world applications of quantum computing.",
  },
];

const KIND_RANK: Record<CertKind, number> = {
  certification: 0,
  award: 1,
  specialization: 2,
  course: 3,
};

/** Headline credentials first, then newest first. */
export const CERTIFICATE_GALLERY: CertItem[] = RAW.map((c) => ({ ...c, image: img(c.slug) })).sort(
  (a, b) => KIND_RANK[a.kind] - KIND_RANK[b.kind] || b.date.localeCompare(a.date)
);

export const CERT_TOTAL = CERTIFICATE_GALLERY.length;

export const CERT_ISSUERS = Array.from(
  CERTIFICATE_GALLERY.reduce((map, c) => map.set(c.issuer, (map.get(c.issuer) ?? 0) + 1), new Map<string, number>())
)
  .map(([issuer, count]) => ({ issuer, count }))
  .sort((a, b) => b.count - a.count);

export function formatCertDate(date: string): string {
  if (/^\d{4}$/.test(date)) return date;
  return new Date(`${date}T00:00:00`).toLocaleDateString("en-US", {
    month: "short",
    year: "numeric",
  });
}
