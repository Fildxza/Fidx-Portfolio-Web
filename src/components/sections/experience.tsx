import { Briefcase } from "lucide-react";
import { SectionHeading } from "@/components/shared/section-heading";
import { TimelineItem, TimelineLine } from "@/components/sections/experience-motion";
import { getExperience } from "@/lib/queries";
import { formatDateRange } from "@/lib/format";
import { cn } from "@/lib/utils";

export async function Experience() {
  const experience = await getExperience();

  return (
    <section id="experience" className="section-y bg-muted/30">
      <div className="container-page">
        <SectionHeading
          eyebrow="Experience"
          title="Where I've worked"
          description="From field technical support and IT helpdesk to network engineering."
        />

        <div className="relative mx-auto max-w-3xl">
          <TimelineLine />

          <ol className="flex flex-col gap-10">
            {experience.map((job, index) => (
              <TimelineItem key={job.id} index={index}>
                <div
                  className={cn(
                    "hidden sm:flex size-10 shrink-0 items-center justify-center rounded-full border border-border bg-background text-brand",
                    job.is_current && "ring-2 ring-brand/30 ring-offset-2 ring-offset-background"
                  )}
                >
                  <Briefcase className="size-4.5" />
                </div>

                <div
                  className={cn(
                    "flex-1 rounded-2xl border bg-card/50 p-6",
                    job.is_current
                      ? "border-brand/40 shadow-lg shadow-brand/10"
                      : "border-border/60"
                  )}
                >
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                    <h3 className="flex flex-wrap items-center gap-2 font-semibold">
                      {job.role}
                      {job.is_current && (
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-2 py-0.5 text-[11px] font-medium text-emerald-600 dark:text-emerald-400">
                          <span className="relative flex size-1.5">
                            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500/70" />
                            <span className="relative inline-flex size-1.5 rounded-full bg-emerald-500" />
                          </span>
                          Now
                        </span>
                      )}
                    </h3>
                    <span className="text-xs text-muted-foreground">
                      {formatDateRange(job.start_date, job.end_date, job.is_current)}
                    </span>
                  </div>
                  <p className="mb-4 text-sm text-brand">{job.company}</p>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    {job.bullets.map((bullet, i) => (
                      <li key={i} className="flex gap-2.5">
                        <span className="mt-2 size-1 shrink-0 rounded-full bg-muted-foreground/60" />
                        {bullet}
                      </li>
                    ))}
                  </ul>
                </div>
              </TimelineItem>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
