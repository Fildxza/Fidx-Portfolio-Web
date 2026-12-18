import { SectionHeading } from "@/components/shared/section-heading";
import { CertificatesShowcase } from "@/components/sections/certificates-showcase";
import { CERT_TOTAL } from "@/lib/certificates-data";
import { EARLIER_CERTIFICATES } from "@/lib/resume-data";

export function Certifications() {
  return (
    <section id="certifications" className="section-y relative overflow-hidden bg-muted/30">
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-0 -z-10 h-[480px] w-[900px] -translate-x-1/2 rounded-full bg-brand/10 blur-3xl"
      />
      <div className="container-page">
        <SectionHeading
          eyebrow="Certifications"
          title={`${CERT_TOTAL} credentials & counting`}
          description="Networking, security, cloud and AI. Every certificate is shown in full, so tap any card to view it or verify it with the issuer."
        />
        <CertificatesShowcase
          earlier={EARLIER_CERTIFICATES.map((c) => ({ title: c.title, issuer: c.issuer }))}
        />
      </div>
    </section>
  );
}
