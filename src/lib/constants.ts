export const siteConfig = {
  name: "Mohamad Fildza Azman",
  shortName: "Fildza",
  title: "Mohamad Fildza Azman — Network Engineer (Training) @ Microsoft Malaysia & Security+",
  description:
    "Network Engineer (Training) at Microsoft Malaysia, working hands-on across networking, servers and IT support. Pre-Master in Electrical Engineering student at USM. CompTIA Security+ certified, 30 credentials earned, and a Computer Forensics degree in progress.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://fildza-portfolio.vercel.app",
  email: "mfildxza@gmail.com",
  phone: "+60 11-3600 5936",
  location: "Penang, Malaysia",
  githubUsername: process.env.NEXT_PUBLIC_GITHUB_USERNAME ?? "Fildxza",
  linkedinUsername: "mohamad-fildza-40734040b",
  links: {
    github: `https://github.com/${process.env.NEXT_PUBLIC_GITHUB_USERNAME ?? "Fildxza"}`,
    linkedin: "https://www.linkedin.com/in/mohamad-fildza-40734040b/",
    email: "mailto:mfildxza@gmail.com",
  },
  ogImage: "/og-image.png",
} as const;

/**
 * Explicit curation for the homepage Featured Projects grid — exact repo
 * names, in display order. Anything not listed here still shows up on the
 * /projects "More Projects" page if it's a public, non-fork repo.
 */
export const FEATURED_REPO_ORDER = [
  "AmmaraLearningGames",
  "BocorCheck-OSINT",
  "Ghost-Cyber-Intelligence-Workstation",
  "nx205-firmware-analysis",
  "EMV-Smart-Card-Security-Analysis",
  "fidxDFT-DigitalForensicsTool-",
  "Neuro-Track",
  "justice-for-wildlife-malaysia",
  "Ops-Mission-Control",
  "pcap-defender-analyzer",
  "fildza_data-centre",
  "drone-bait-deployer",
  "face-cam-detection",
  "Website-AJAircondServices",
  "ArrowSpaceStudio_WebApp",
  "Nuha-E-Wallet",
] as const;

/** The role currently held — drives the hero badge and About facts. */
export const CURRENT_ROLE = {
  title: "Network Engineer (Training)",
  company: "Microsoft Malaysia",
  companyLegal: "Microsoft Malaysia",
} as const;

export const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Labs", href: "#labs" },
  { label: "Certs", href: "#certifications" },
  { label: "GitHub", href: "#github" },
  { label: "Contact", href: "#contact" },
] as const;

export const TYPING_ROLES = [
  "Network Engineer (Training)",
  "Network · Servers · Systems",
  "Pre-Master in EE @ USM",
  "CompTIA Security+ Certified",
  "IT Support Specialist",
  "Computer Forensics Student",
] as const;
