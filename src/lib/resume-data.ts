import type {
  Achievement,
  Certificate,
  Education,
  Experience,
  Project,
  SkillCategory,
} from "@/lib/types";
import { CERTIFICATE_GALLERY } from "@/lib/certificates-data";

/**
 * Fallback content sourced directly from the resume. Used whenever Supabase
 * is not configured (no project provisioned yet) or a table is empty, so the
 * site always renders real content instead of placeholders. Once Supabase is
 * connected, everything here becomes editable from /admin instead.
 */

export const ABOUT_TEXT = `I'm an IT student based in Penang, Malaysia, currently finishing a degree in Computer Forensics at UNIRAZAK while holding down real operational IT work on the side. My path into this field wasn't purely academic — it started on the ground, maintaining building automation systems and elevator controllers, then moved into IT helpdesk work resolving hardware, software, and network tickets for end users.

That mix gives me a practical, troubleshooting-first mindset: I've diagnosed faults across HVAC and BAS networks, kept banking apps running for internal teams, and dug through logs to catch problems before they became outages. Lately I've been pointing that same instinct toward cybersecurity and digital forensics, building BocorCheck, an OSINT-based tool that turns raw breach data into plain-language risk scores people can actually act on.

Today I'm a Network Engineer (Training) at IPENET Solutions Sdn. Bhd., working hands-on across network infrastructure, ELV systems, servers and day-to-day IT support. Alongside my CompTIA Security+ certification, I've completed 30 credentials from Cisco, Fortinet, Microsoft, Google, IBM, Splunk and Malaysia's Ministry of Digital, and placed Top 10 in the 3108 CTF: Bayang Satria 2025.`;

export const EXPERIENCE: Experience[] = [
  {
    id: "exp-ipenet",
    role: "Network Engineer (Training)",
    company: "IPENET Solutions Sdn. Bhd.",
    location: "Malaysia",
    start_date: "2026-11-01",
    end_date: null,
    is_current: true,
    bullets: [
      "Installing, configuring and troubleshooting client LAN/WAN and Wi-Fi networks, including switches, routers, firewalls and access points.",
      "Deploying ELV systems end to end: CCTV/IP surveillance with NVR/VMS, door access control, video intercom, PA and background music, MATV/IPTV, and intruder alarm systems.",
      "Running structured cabling (Cat6 and fibre) from site survey through cable pulling, termination, labelling and certification testing.",
      "Integrating ELV devices onto the IP network with VLAN segmentation and IP addressing, then testing, commissioning and preparing as-built and handover documentation.",
      "Supporting server and system setup, plus on-site and remote IT support: diagnosing hardware, software and connectivity issues and documenting each resolution.",
    ],
    sort_order: 0,
  },
  {
    id: "exp-bas",
    role: "Building Automation (BAS) Technician",
    company: "Pavilion Sdn. Bhd.",
    location: "Malaysia",
    start_date: "2023-05-01",
    end_date: "2024-06-01",
    is_current: false,
    bullets: [
      "Investigated HVAC downtime across a multi-tenant commercial site by monitoring temperature sensors, controllers, and monitoring panels, and diagnosing faults before escalation.",
      "Investigated system alerts and connectivity failures, and documented recurring issues and root causes for the facilities team.",
      "Prepared diagnostic and incident reports to document recurring HVAC and network-related issues.",
    ],
    sort_order: 1,
  },
  {
    id: "exp-helpdesk",
    role: "IT Support & Helpdesk",
    company: "Qorva Technology Sdn. Bhd.",
    location: "Malaysia",
    start_date: "2022-01-01",
    end_date: "2023-01-01",
    is_current: false,
    bullets: [
      "Maintained consistent system uptime by logging, tracking, and resolving first-line hardware, software, and connectivity tickets in Zendesk.",
      "Configured, maintained, and provided technical support for the Sun Life insurance application used by CIMB employees, including setup, updates, and troubleshooting. Reduced recurring fault tickets through scheduled preventive maintenance checks across end-user devices.",
      "Resolved LAN/WAN and TCP/IP connectivity issues to maintain stable daily operations.",
    ],
    sort_order: 2,
  },
  {
    id: "exp-schindler",
    role: "Technical Field Support",
    company: "Antah Schindler Sdn. Bhd.",
    location: "Malaysia",
    start_date: "2017-08-01",
    end_date: "2018-05-01",
    is_current: false,
    bullets: [
      "Installed and upgraded elevator system software, controllers, and diagnostic tools across multiple sites.",
      "Detected irregularities before failure by analyzing monitoring logs and performance data.",
      "Maintained safety compliance through routine operational inspections.",
    ],
    sort_order: 3,
  },
  {
    id: "exp-hotel",
    role: "Technician, Audio Visual & Electrical/Mechanical/Civil",
    company: "Shardu Enterprise Sdn. Bhd. (Hotel Maluri)",
    location: "Malaysia",
    start_date: "2019-11-01",
    end_date: "2021-09-01",
    is_current: false,
    bullets: [
      "Delivered reliable event support by setting up and operating PA and audio-visual systems for hotel functions and events.",
      "Maintained uninterrupted hotel operations by handling electrical, mechanical, and civil maintenance tasks across the building.",
    ],
    sort_order: 4,
  },
  {
    id: "exp-mrt",
    role: "Building Maintenance Technician",
    company: "Operasi Jitu Sdn. Bhd. (MRT Taman Midah)",
    location: "Malaysia",
    start_date: "2018-06-01",
    end_date: "2019-07-01",
    is_current: false,
    bullets: [
      "Ensured building system reliability by attending to and following up with subcontractors on fire alarm, parking machine, and electrical systems.",
      "Reduced unresolved defects by monitoring CCTV, computers, servers, and parking sensors and reporting faults for prompt resolution.",
    ],
    sort_order: 5,
  },
  {
    id: "exp-acmv",
    role: "Technician ACMV",
    company: "Extechpro (M) Sdn. Bhd.",
    location: "KLCC Petronas Tower 3",
    start_date: "2014-03-01",
    end_date: "2016-07-01",
    is_current: false,
    bullets: [
      "Checked and recorded heat exchanger and temperature readings each morning, and led daily tools-box safety briefings.",
      "Maintained chiller water pump pressure, split units, fan coil units (FCU), cassette units, and air-handling units (AHU), including VSD and BCS-integrated VAV systems.",
    ],
    sort_order: 6,
  },
];

export const EDUCATION: Education[] = [
  {
    id: "edu-unirazak",
    institution: "Universiti Tun Abdul Razak (UNIRAZAK)",
    credential: "Bachelor of Information Technology (Computer Forensics), Hons",
    field: "Long-Distance Learning",
    start_date: "2024-01-01",
    end_date: null,
    score: "CGPA: 3.85",
    sort_order: 1,
  },
  {
    id: "edu-acmv",
    institution: "Sijil Akademi Binaan Malaysia (ACMV)",
    credential: "Level 1–3",
    field: null,
    start_date: "2014-01-01",
    end_date: "2016-01-01",
    score: null,
    sort_order: 2,
  },
];

export const PROJECTS: Project[] = [
  {
    id: "proj-bocorcheck",
    title: "BocorCheck — OSINT-Based Personal Data Exposure Monitoring & Risk Analysis System",
    slug: "bocorcheck",
    description:
      "Checks personal data exposure using OSINT techniques and the Have I Been Pwned (HIBP) API, translating raw breach data into a plain-language, tiered (Low/Medium/High/Critical) risk score.",
    long_description:
      "Final Year Project at UNIRAZAK (Bachelor of IT – Computer Forensics). Built the backend with Python (Flask) and MySQL, integrated a local LLM (Ollama) to generate personalised, privacy-preserving mitigation guidance without sending user data to third-party AI services, and delivered real-time breach alerts via Telegram. Applied Agile SDLC across the design, development, and testing lifecycle, including structured user acceptance testing.",
    tech_stack: ["Python", "Flask", "MySQL", "Ollama", "OSINT", "HIBP API", "Telegram Bot API"],
    repo_url: "https://github.com/Fildxza/BocorCheck-OSINT",
    live_url: null,
    image_url: null,
    is_pinned: true,
    is_featured: true,
    source: "manual",
    github_repo_name: "BocorCheck-OSINT",
    sort_order: 1,
  },
  {
    id: "proj-emv",
    title: "EMV Smart Card Security Analysis",
    slug: "emv-smart-card-security-analysis",
    description: "Details coming soon — this repository is currently private.",
    long_description: null,
    tech_stack: [],
    repo_url: "https://github.com/Fildxza/EMV-Smart-Card-Security-Analysis",
    live_url: null,
    image_url: null,
    is_pinned: true,
    is_featured: true,
    source: "manual",
    github_repo_name: "EMV-Smart-Card-Security-Analysis",
    sort_order: 2,
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "cat-support",
    name: "IT Support & Infrastructure",
    sort_order: 1,
    skills: [
      { id: "s-1", category_id: "cat-support", name: "Hardware & Software Troubleshooting", proficiency: null, sort_order: 1 },
      { id: "s-2", category_id: "cat-support", name: "Helpdesk Ticketing (Zendesk)", proficiency: null, sort_order: 2 },
      { id: "s-3", category_id: "cat-support", name: "Virtualization (VMware, VirtualBox)", proficiency: null, sort_order: 3 },
      { id: "s-4", category_id: "cat-support", name: "Preventive Maintenance", proficiency: null, sort_order: 4 },
      { id: "s-17", category_id: "cat-support", name: "Windows, Ubuntu & Kali Linux", proficiency: null, sort_order: 5 },
    ],
  },
  {
    id: "cat-network",
    name: "Networking",
    sort_order: 2,
    skills: [
      { id: "s-5", category_id: "cat-network", name: "LAN/WAN Diagnostics", proficiency: null, sort_order: 1 },
      { id: "s-6", category_id: "cat-network", name: "TCP/IP", proficiency: null, sort_order: 2 },
      { id: "s-6b", category_id: "cat-network", name: "Switching, VLANs & Wi-Fi", proficiency: null, sort_order: 3 },
      { id: "s-6c", category_id: "cat-network", name: "Network Security (Cisco · Fortinet)", proficiency: null, sort_order: 4 },
      { id: "s-6d", category_id: "cat-network", name: "ELV Systems (CCTV, Access Control, Intercom, PA, MATV)", proficiency: null, sort_order: 5 },
      { id: "s-6e", category_id: "cat-network", name: "Structured Cabling (Cat6 & Fibre)", proficiency: null, sort_order: 6 },
      { id: "s-7", category_id: "cat-network", name: "Building Automation Systems (BAS)", proficiency: null, sort_order: 7 },
    ],
  },
  {
    id: "cat-security",
    name: "Security & Forensics",
    sort_order: 3,
    skills: [
      { id: "s-8", category_id: "cat-security", name: "CompTIA Security+", proficiency: null, sort_order: 1 },
      { id: "s-9", category_id: "cat-security", name: "OSINT", proficiency: null, sort_order: 2 },
      { id: "s-10", category_id: "cat-security", name: "Have I Been Pwned API", proficiency: null, sort_order: 3 },
      { id: "s-11", category_id: "cat-security", name: "Computer Forensics Fundamentals", proficiency: null, sort_order: 4 },
      { id: "s-18", category_id: "cat-security", name: "Wireshark & Nmap", proficiency: null, sort_order: 5 },
      { id: "s-19", category_id: "cat-security", name: "Autopsy, FTK Imager & Volatility", proficiency: null, sort_order: 6 },
      { id: "s-20", category_id: "cat-security", name: "ALEAPP / iLEAPP", proficiency: null, sort_order: 7 },
      { id: "s-21", category_id: "cat-security", name: "Sherlock, SpiderFoot & Maltego", proficiency: null, sort_order: 8 },
      { id: "s-22", category_id: "cat-security", name: "Splunk (SIEM Search)", proficiency: null, sort_order: 9 },
      { id: "s-23", category_id: "cat-security", name: "Microsoft Defender & Entra ID", proficiency: null, sort_order: 10 },
    ],
  },
  {
    id: "cat-dev",
    name: "Development",
    sort_order: 4,
    skills: [
      { id: "s-12", category_id: "cat-dev", name: "Python", proficiency: null, sort_order: 1 },
      { id: "s-13", category_id: "cat-dev", name: "Flask", proficiency: null, sort_order: 2 },
      { id: "s-14", category_id: "cat-dev", name: "MySQL", proficiency: null, sort_order: 3 },
      { id: "s-15", category_id: "cat-dev", name: "Ollama / Local LLMs", proficiency: null, sort_order: 4 },
      { id: "s-16", category_id: "cat-dev", name: "Agile SDLC", proficiency: null, sort_order: 5 },
      { id: "s-22", category_id: "cat-dev", name: "Basic Java", proficiency: null, sort_order: 6 },
    ],
  },
];

/**
 * Older credentials listed on the resume that have no certificate image in
 * /public/certificates. Shown as text under the gallery and on the resume page.
 */
export const EARLIER_CERTIFICATES: Certificate[] = [
  { id: "cert-cidb", title: "Construction Personnel Registration (Green Card)", issuer: "CIDB Malaysia", issue_date: null, credential_url: null, file_url: null, image_url: null, sort_order: 2 },
  { id: "cert-social-eng", title: "Social Engineering & Phishing in the Age of AI", issuer: "", issue_date: "2025", credential_url: null, file_url: null, image_url: null, sort_order: 3 },
  { id: "cert-java", title: "Java", issuer: "LearnQuest", issue_date: "2025", credential_url: null, file_url: null, image_url: null, sort_order: 4 },
  { id: "cert-uc-hw-sw", title: "UC Hardware and Software", issuer: "", issue_date: "2024", credential_url: null, file_url: null, image_url: null, sort_order: 5 },
  { id: "cert-cyber-awareness", title: "Cybersecurity Awareness", issuer: "", issue_date: "2024", credential_url: null, file_url: null, image_url: null, sort_order: 6 },
  { id: "cert-apel", title: "APEL T6", issuer: "", issue_date: "2024", credential_url: null, file_url: null, image_url: null, sort_order: 7 },
];

/** Gallery credentials (with images) followed by the earlier resume-only ones. */
export const CERTIFICATES: Certificate[] = [
  ...CERTIFICATE_GALLERY.map((c, i) => ({
    id: `cert-${c.slug}`,
    title: c.title,
    issuer: c.issuer,
    issue_date: c.date,
    credential_url: c.verifyUrl ?? null,
    file_url: null,
    image_url: c.image,
    sort_order: i + 1,
  })),
  ...EARLIER_CERTIFICATES.map((c, i) => ({ ...c, sort_order: CERTIFICATE_GALLERY.length + i + 1 })),
];

export const ACHIEVEMENTS: Achievement[] = [
  {
    id: "ach-ctf-bayang-satria-2025",
    title: "Top 10 — 3108 CTF: Bayang Satria 2025",
    description:
      "Placed in the top 10 of the 3108 CTF: Bayang Satria 2025 capture-the-flag cybersecurity competition, presented by Bahtera Digital Technology.",
    date: null,
    sort_order: 1,
  },
];
