import { Hero } from "@/components/sections/hero";
import { About } from "@/components/sections/about";
import { Experience } from "@/components/sections/experience";
import { Education } from "@/components/sections/education";
import { Projects } from "@/components/sections/projects";
import { Skills } from "@/components/sections/skills";
import { Labs } from "@/components/sections/labs";
import { Certifications } from "@/components/sections/certifications";
import { Achievements } from "@/components/sections/achievements";
import { GithubActivity } from "@/components/sections/github-activity";
import { Contact } from "@/components/sections/contact";
import { siteConfig } from "@/lib/constants";

export default function HomePage() {
  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: siteConfig.name,
    url: siteConfig.url,
    email: siteConfig.email,
    jobTitle: "Network Engineer (Training)",
    worksFor: { "@type": "Organization", name: "Microsoft Malaysia" },
    address: {
      "@type": "PostalAddress",
      addressLocality: siteConfig.location,
    },
    alumniOf: [
      { "@type": "CollegeOrUniversity", name: "Universiti Sains Malaysia (USM)" },
      { "@type": "CollegeOrUniversity", name: "Universiti Pertahanan Nasional Malaysia (UPNM)" },
    ],
    knowsAbout: ["Digital forensics", "Cybersecurity", "OSINT", "IT support", "Network diagnostics", "Python"],
    hasCredential: {
      "@type": "EducationalOccupationalCredential",
      name: "CompTIA Security+ (SY0-701)",
    },
    sameAs: [siteConfig.links.github, siteConfig.links.linkedin],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />
      <Hero />
      <About />
      <Experience />
      <Education />
      <Projects />
      <Skills />
      <Labs />
      <Certifications />
      <Achievements />
      <GithubActivity />
      <Contact />
    </>
  );
}
