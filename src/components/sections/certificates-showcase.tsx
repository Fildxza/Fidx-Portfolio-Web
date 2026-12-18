"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import {
  AnimatePresence,
  LayoutGroup,
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  Award,
  BadgeCheck,
  BrainCircuit,
  CalendarDays,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock,
  Cloud,
  ExternalLink,
  Layers,
  Maximize2,
  Network,
  ShieldCheck,
  Trophy,
  X,
  type LucideIcon,
} from "lucide-react";
import { CountUp } from "@/components/shared/count-up";
import { cn } from "@/lib/utils";
import {
  CERT_CATEGORIES,
  CERT_ISSUERS,
  CERT_TOTAL,
  CERTIFICATE_GALLERY,
  ISSUER_ACCENT,
  formatCertDate,
  type CertCategory,
  type CertItem,
} from "@/lib/certificates-data";

const CATEGORY_ICON: Record<CertCategory, LucideIcon> = {
  networking: Network,
  security: ShieldCheck,
  ai: BrainCircuit,
  foundations: Cloud,
};

const INITIAL_VISIBLE = 9;

type Filter = "all" | CertCategory;

export function CertificatesShowcase({
  earlier = [],
}: {
  /** Resume-only credentials without a certificate image. */
  earlier?: { title: string; issuer: string }[];
}) {
  const [filter, setFilter] = useState<Filter>("all");
  const [expanded, setExpanded] = useState(false);
  const [activeSlug, setActiveSlug] = useState<string | null>(null);

  const filtered = useMemo(
    () =>
      filter === "all"
        ? CERTIFICATE_GALLERY
        : CERTIFICATE_GALLERY.filter((c) => c.category === filter),
    [filter]
  );
  const visible = expanded ? filtered : filtered.slice(0, INITIAL_VISIBLE);

  // Lightbox navigates within whatever list the viewer opened it from.
  const [lightboxList, setLightboxList] = useState<CertItem[]>(CERTIFICATE_GALLERY);
  const open = useCallback((slug: string, list: CertItem[]) => {
    setLightboxList(list);
    setActiveSlug(slug);
  }, []);

  const spotlight = CERTIFICATE_GALLERY.find((c) => c.slug === "comptia-security-plus")!;
  const ctf = CERTIFICATE_GALLERY.find((c) => c.slug === "ctf-bayang-satria-2025")!;
  const networkCount = CERTIFICATE_GALLERY.filter((c) => c.category === "networking").length;
  const securityCount = CERTIFICATE_GALLERY.filter((c) => c.category === "security").length;

  return (
    <>
      {/* ── Stat tiles ───────────────────────────────────────────── */}
      <div className="mx-auto mb-12 grid max-w-4xl grid-cols-2 gap-3 sm:grid-cols-4">
        <StatTile value={CERT_TOTAL} label="Credentials earned" icon={Award} highlight />
        <StatTile value={networkCount} label="Networking" icon={Network} />
        <StatTile value={securityCount} label="Cybersecurity" icon={ShieldCheck} />
        <StatTile value={CERT_ISSUERS.length} label="Issuing bodies" icon={Layers} />
      </div>

      {/* ── Spotlight: Security+ and CTF ─────────────────────────── */}
      <div className="mx-auto mb-16 grid max-w-5xl gap-6 lg:grid-cols-[1.35fr_1fr]">
        <SpotlightCard cert={spotlight} onOpen={() => open(spotlight.slug, CERTIFICATE_GALLERY)} />
        <AwardCard cert={ctf} onOpen={() => open(ctf.slug, CERTIFICATE_GALLERY)} />
      </div>

      {/* ── Infinite marquee wall ────────────────────────────────── */}
      <div className="relative -mx-6 mb-16 flex flex-col gap-4 overflow-hidden py-2 sm:-mx-8 lg:-mx-10 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
        <MarqueeRow
          items={CERTIFICATE_GALLERY.slice(0, 15)}
          onOpen={(slug) => open(slug, CERTIFICATE_GALLERY)}
        />
        <MarqueeRow
          items={CERTIFICATE_GALLERY.slice(15)}
          reverse
          onOpen={(slug) => open(slug, CERTIFICATE_GALLERY)}
        />
      </div>

      {/* ── Filter tabs ──────────────────────────────────────────── */}
      <LayoutGroup id="cert-filter">
        <div
          role="tablist"
          aria-label="Filter certificates by category"
          className="mx-auto mb-8 flex max-w-full flex-wrap justify-center gap-1.5 rounded-3xl border sm:rounded-full border-border/60 bg-card/50 p-1.5 sm:w-fit"
        >
          <FilterTab
            active={filter === "all"}
            onClick={() => {
              setFilter("all");
              setExpanded(false);
            }}
            label="All"
            count={CERT_TOTAL}
          />
          {CERT_CATEGORIES.map((cat) => (
            <FilterTab
              key={cat.id}
              active={filter === cat.id}
              onClick={() => {
                setFilter(cat.id);
                setExpanded(false);
              }}
              label={cat.label}
              icon={CATEGORY_ICON[cat.id]}
              count={CERTIFICATE_GALLERY.filter((c) => c.category === cat.id).length}
            />
          ))}
        </div>
      </LayoutGroup>

      {/* ── Grid ─────────────────────────────────────────────────── */}
      <motion.div layout className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout" initial={false}>
          {visible.map((cert, i) => (
            <motion.div
              key={cert.slug}
              layout
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94, transition: { duration: 0.18 } }}
              transition={{ duration: 0.4, delay: Math.min(i, 8) * 0.04, ease: "easeOut" }}
            >
              <CertCard cert={cert} onOpen={() => open(cert.slug, filtered)} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {filtered.length > INITIAL_VISIBLE && (
        <div className="mt-10 flex justify-center">
          <button
            type="button"
            onClick={() => setExpanded((v) => !v)}
            className="group inline-flex items-center gap-2 rounded-full border border-border/70 bg-card/60 px-5 py-2.5 text-sm font-medium transition-all hover:-translate-y-0.5 hover:border-brand/50 hover:shadow-lg hover:shadow-brand/10"
          >
            {expanded ? "Show fewer" : `Show all ${filtered.length} credentials`}
            <ChevronDown
              className={cn("size-4 transition-transform", expanded && "rotate-180")}
            />
          </button>
        </div>
      )}

      {/* ── Issuer tally ─────────────────────────────────────────── */}
      <div className="mx-auto mt-14 flex max-w-4xl flex-wrap justify-center gap-2">
        {CERT_ISSUERS.map(({ issuer, count }, i) => (
          <motion.span
            key={issuer}
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05 }}
            className="inline-flex items-center gap-2 rounded-full border border-border/60 bg-background/60 px-3 py-1.5 text-xs text-muted-foreground"
          >
            <span
              className="size-2 rounded-full"
              style={{ backgroundColor: ISSUER_ACCENT[issuer] ?? "var(--brand)" }}
            />
            {issuer}
            <span className="font-mono text-foreground">×{count}</span>
          </motion.span>
        ))}
      </div>

      {earlier.length > 0 && (
        <div className="mx-auto mt-10 max-w-4xl text-center">
          <p className="mb-3 text-xs font-medium uppercase tracking-widest text-muted-foreground">
            Also earned
          </p>
          <ul className="flex flex-wrap justify-center gap-2">
            {earlier.map((c) => (
              <li
                key={c.title}
                className="rounded-full border border-dashed border-border/80 px-3 py-1.5 text-xs text-muted-foreground"
              >
                {c.title}
                {c.issuer && <span className="opacity-70"> · {c.issuer}</span>}
              </li>
            ))}
          </ul>
        </div>
      )}

      <Lightbox
        list={lightboxList}
        activeSlug={activeSlug}
        onChange={setActiveSlug}
        onClose={() => setActiveSlug(null)}
      />
    </>
  );
}

/* ───────────────────────────────────────────────────────────────── */

function StatTile({
  value,
  label,
  icon: Icon,
  highlight,
}: {
  value: number;
  label: string;
  icon: LucideIcon;
  highlight?: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.45 }}
      className={cn(
        "relative overflow-hidden rounded-2xl border p-4 text-left",
        highlight
          ? "border-brand/40 bg-gradient-to-br from-brand/15 via-brand/5 to-transparent"
          : "border-border/60 bg-card/50"
      )}
    >
      <Icon className="mb-3 size-4.5 text-brand" />
      <div className="text-3xl font-semibold tracking-tight tabular-nums">
        <CountUp value={value} />
      </div>
      <p className="text-xs text-muted-foreground">{label}</p>
    </motion.div>
  );
}

function FilterTab({
  active,
  onClick,
  label,
  count,
  icon: Icon,
}: {
  active: boolean;
  onClick: () => void;
  label: string;
  count: number;
  icon?: LucideIcon;
}) {
  return (
    <button
      type="button"
      role="tab"
      aria-selected={active}
      onClick={onClick}
      className={cn(
        "relative inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-sm transition-colors",
        active ? "text-brand-foreground" : "text-muted-foreground hover:text-foreground"
      )}
    >
      {active && (
        <motion.span
          layoutId="cert-filter-pill"
          className="absolute inset-0 -z-0 rounded-full bg-brand shadow-md shadow-brand/30"
          transition={{ type: "spring", stiffness: 420, damping: 34 }}
        />
      )}
      <span className="relative z-10 inline-flex items-center gap-1.5">
        {Icon && <Icon className="size-3.5" />}
        {label}
        <span
          className={cn(
            "rounded-full px-1.5 font-mono text-[10px]",
            active ? "bg-white/20" : "bg-foreground/5"
          )}
        >
          {count}
        </span>
      </span>
    </button>
  );
}

/** 3D tilt + light sweep that follows the pointer. */
function useTilt(max = 8) {
  const x = useMotionValue(0.5);
  const y = useMotionValue(0.5);
  const sx = useSpring(x, { stiffness: 180, damping: 18 });
  const sy = useSpring(y, { stiffness: 180, damping: 18 });
  const rotateY = useTransform(sx, [0, 1], [-max, max]);
  const rotateX = useTransform(sy, [0, 1], [max, -max]);
  const glareX = useTransform(sx, [0, 1], ["0%", "100%"]);
  const glareY = useTransform(sy, [0, 1], ["0%", "100%"]);
  const glare = useMotionTemplate`radial-gradient(circle at ${glareX} ${glareY}, rgba(255,255,255,0.35), transparent 55%)`;

  const onPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== "mouse") return;
    const rect = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width);
    y.set((e.clientY - rect.top) / rect.height);
  };
  const onPointerLeave = () => {
    x.set(0.5);
    y.set(0.5);
  };

  return { rotateX, rotateY, glare, onPointerMove, onPointerLeave };
}

function SpotlightCard({ cert, onOpen }: { cert: CertItem; onOpen: () => void }) {
  const tilt = useTilt(7);

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="relative rounded-3xl border border-border/60 bg-card/60 p-5 sm:p-6"
      style={{ perspective: 1200 }}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -inset-px -z-10 rounded-3xl bg-gradient-to-br from-[#c8102e]/30 via-brand/20 to-transparent blur-2xl"
      />
      <div className="mb-4 flex flex-wrap items-center gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#c8102e]/10 px-3 py-1 text-xs font-medium text-[#c8102e] dark:text-[#ff6b7f]">
          <BadgeCheck className="size-3.5" />
          Industry certification
        </span>
        <span className="text-xs text-muted-foreground">
          Certified {formatCertDate(cert.date)} · valid to Jul 2028
        </span>
      </div>

      <motion.button
        type="button"
        onClick={onOpen}
        onPointerMove={tilt.onPointerMove}
        onPointerLeave={tilt.onPointerLeave}
        style={{ rotateX: tilt.rotateX, rotateY: tilt.rotateY, transformStyle: "preserve-3d" }}
        className="group relative block w-full overflow-hidden rounded-2xl border border-border/60 bg-white shadow-2xl shadow-black/10 outline-none focus-visible:ring-2 focus-visible:ring-brand"
        aria-label={`View ${cert.title} certificate`}
      >
        <Image
          src={cert.image}
          alt={`${cert.title} certificate`}
          width={1400}
          height={1081}
          sizes="(min-width: 1024px) 560px, 92vw"
          className="h-auto w-full"
        />
        <motion.span
          aria-hidden
          style={{ background: tilt.glare }}
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        />
        <span
          aria-hidden
          className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/50 to-transparent animate-[cert-shine_5s_ease-in-out_infinite] motion-reduce:hidden"
        />
      </motion.button>

      <div className="mt-5 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h3 className="text-lg font-semibold">{cert.title}</h3>
          <p className="max-w-md text-sm text-muted-foreground">{cert.summary}</p>
        </div>
        {cert.verifyUrl && (
          <a
            href={cert.verifyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-border/70 px-3.5 py-1.5 text-xs font-medium transition-colors hover:border-brand/50 hover:text-brand"
          >
            Verify <ExternalLink className="size-3.5" />
          </a>
        )}
      </div>
    </motion.div>
  );
}

function AwardCard({ cert, onOpen }: { cert: CertItem; onOpen: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay: 0.12, ease: "easeOut" }}
      className="relative flex flex-col overflow-hidden rounded-3xl border border-amber-500/30 bg-gradient-to-br from-amber-500/10 via-card/60 to-card/60 p-5 sm:p-6"
    >
      <div className="mb-4 flex items-center gap-3">
        <div className="relative flex size-11 items-center justify-center rounded-2xl bg-amber-500/15 text-amber-500">
          <Trophy className="size-5" />
          <span className="absolute inset-0 animate-ping rounded-2xl bg-amber-500/20 [animation-duration:2.5s] motion-reduce:hidden" />
        </div>
        <div>
          <p className="text-xs font-medium uppercase tracking-widest text-amber-600 dark:text-amber-400">
            Competition
          </p>
          <p className="text-sm text-muted-foreground">Capture The Flag · {cert.date}</p>
        </div>
      </div>

      <button
        type="button"
        onClick={onOpen}
        className="group relative aspect-[1.415] w-full flex-1 overflow-hidden rounded-2xl border border-border/60 bg-[#14082a] outline-none focus-visible:ring-2 focus-visible:ring-amber-500 lg:aspect-auto lg:min-h-[240px]"
        aria-label={`View ${cert.title} certificate`}
      >
        <Image
          src={cert.image}
          alt={`${cert.title} certificate`}
          fill
          sizes="(min-width: 1024px) 420px, 92vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute inset-0 flex items-center justify-center bg-black/0 opacity-0 transition-all group-hover:bg-black/40 group-hover:opacity-100">
          <Maximize2 className="size-6 text-white" />
        </span>
      </button>

      <div className="pt-5">
        <h3 className="text-lg font-semibold">
          Top <span className="text-amber-500">10</span> finish
        </h3>
        <p className="text-sm text-muted-foreground">
          3108 CTF: Bayang Satria 2025 — a capture-the-flag cybersecurity competition by Bahtera.
        </p>
      </div>
    </motion.div>
  );
}

function MarqueeRow({
  items,
  reverse,
  onOpen,
}: {
  items: CertItem[];
  reverse?: boolean;
  onOpen: (slug: string) => void;
}) {
  // Render the list twice so translateX(-50%) loops seamlessly.
  const loop = [...items, ...items];
  return (
    <div className="group flex w-max">
      <div
        className={cn(
          "flex w-max gap-4 pr-4 animate-[cert-marquee_var(--marquee-duration)_linear_infinite] group-hover:[animation-play-state:paused] motion-reduce:animate-none",
          reverse && "[animation-direction:reverse]"
        )}
        style={{ ["--marquee-duration" as string]: `${items.length * 5}s` }}
      >
        {loop.map((cert, i) => {
          const duplicate = i >= items.length;
          return (
            <button
              key={`${cert.slug}-${i}`}
              type="button"
              onClick={() => onOpen(cert.slug)}
              aria-hidden={duplicate || undefined}
              tabIndex={duplicate ? -1 : 0}
              aria-label={duplicate ? undefined : `View ${cert.title}`}
              className="relative h-28 w-40 shrink-0 overflow-hidden rounded-xl border border-border/60 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:scale-[1.04] hover:border-brand/50 hover:shadow-xl hover:shadow-brand/15 sm:h-32 sm:w-44"
            >
              <Image
                src={cert.image}
                alt=""
                fill
                sizes="176px"
                className="object-cover object-top"
              />
            </button>
          );
        })}
      </div>
    </div>
  );
}

function CertCard({ cert, onOpen }: { cert: CertItem; onOpen: () => void }) {
  const Icon = CATEGORY_ICON[cert.category];
  const accent = ISSUER_ACCENT[cert.issuer] ?? "var(--brand)";

  return (
    <div className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border/60 bg-card/60 transition-all duration-300 hover:-translate-y-1.5 hover:border-brand/40 hover:shadow-xl hover:shadow-brand/10">
      <button
        type="button"
        onClick={onOpen}
        className="relative block aspect-[1.4] w-full overflow-hidden border-b border-border/60 bg-white outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand"
        aria-label={`View ${cert.title} certificate`}
      >
        <Image
          src={cert.image}
          alt={`${cert.title} certificate`}
          fill
          sizes="(min-width: 1024px) 360px, (min-width: 640px) 45vw, 92vw"
          className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.06]"
        />
        <span className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/0 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
        <span className="absolute bottom-3 right-3 inline-flex translate-y-2 items-center gap-1.5 rounded-full bg-white/90 px-2.5 py-1 text-xs font-medium text-black opacity-0 shadow transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
          <Maximize2 className="size-3" /> View
        </span>
        {cert.kind !== "course" && (
          <span className="absolute left-3 top-3 rounded-full bg-black/75 px-2.5 py-1 text-[10px] font-medium uppercase tracking-wider text-white backdrop-blur">
            {cert.kind}
          </span>
        )}
      </button>

      <div className="flex flex-1 flex-col gap-2 p-4">
        <div className="flex items-center justify-between gap-2 text-xs text-muted-foreground">
          <span className="inline-flex min-w-0 items-center gap-1.5">
            <span className="size-2 shrink-0 rounded-full" style={{ backgroundColor: accent }} />
            <span className="truncate">
              {cert.issuer}
              {cert.platform && <span className="opacity-60"> · {cert.platform}</span>}
            </span>
          </span>
          <Icon className="size-3.5 shrink-0 text-brand" aria-hidden />
        </div>
        <h3 className="line-clamp-2 font-medium leading-snug">{cert.title}</h3>
        <div className="mt-auto flex items-center justify-between pt-1 text-xs text-muted-foreground">
          <span className="inline-flex items-center gap-1">
            <CalendarDays className="size-3.5" />
            {formatCertDate(cert.date)}
          </span>
          {cert.verifyUrl ? (
            <a
              href={cert.verifyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-brand transition-colors hover:bg-brand/10"
            >
              <BadgeCheck className="size-3.5" /> Verify
            </a>
          ) : cert.hours ? (
            <span className="inline-flex items-center gap-1">
              <Clock className="size-3.5" /> {cert.hours}
            </span>
          ) : null}
        </div>
      </div>
    </div>
  );
}

function Lightbox({
  list,
  activeSlug,
  onChange,
  onClose,
}: {
  list: CertItem[];
  activeSlug: string | null;
  onChange: (slug: string) => void;
  onClose: () => void;
}) {
  const index = activeSlug ? list.findIndex((c) => c.slug === activeSlug) : -1;
  const cert = index >= 0 ? list[index] : null;
  const closeRef = useRef<HTMLButtonElement>(null);
  const [direction, setDirection] = useState(0);

  const go = useCallback(
    (delta: number) => {
      if (index < 0) return;
      setDirection(delta);
      onChange(list[(index + delta + list.length) % list.length].slug);
    },
    [index, list, onChange]
  );

  const isOpen = cert !== null;

  useEffect(() => {
    if (!isOpen) return;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = prevOverflow;
      previouslyFocused?.focus?.();
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, go, onClose]);

  return (
    <AnimatePresence>
      {cert && (
        <motion.div
          key="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`${cert.title} certificate`}
          className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div className="absolute inset-0 bg-black/80 backdrop-blur-md" onClick={onClose} />

          <motion.div
            initial={{ scale: 0.92, y: 24 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.95, y: 12 }}
            transition={{ type: "spring", stiffness: 260, damping: 26 }}
            className="relative flex max-h-full w-full max-w-6xl flex-col overflow-hidden rounded-3xl border border-white/10 bg-background shadow-2xl lg:flex-row"
          >
            <div className="relative flex flex-1 items-center justify-center overflow-hidden bg-muted/40 p-3 sm:p-6">
              <AnimatePresence mode="wait" custom={direction} initial={false}>
                <motion.div
                  key={cert.slug}
                  custom={direction}
                  initial={{ opacity: 0, x: direction * 60 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: direction * -60 }}
                  transition={{ duration: 0.25, ease: "easeOut" }}
                  className="w-full"
                >
                  <Image
                    src={cert.image}
                    alt={`${cert.title} certificate`}
                    width={1400}
                    height={1081}
                    sizes="(min-width: 1024px) 760px, 94vw"
                    className="mx-auto h-auto max-h-[58vh] w-auto rounded-xl object-contain shadow-lg lg:max-h-[80vh]"
                    priority
                  />
                </motion.div>
              </AnimatePresence>

              <button
                type="button"
                onClick={() => go(-1)}
                aria-label="Previous certificate"
                className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full bg-background/80 p-2 shadow backdrop-blur transition-colors hover:bg-background sm:left-4"
              >
                <ChevronLeft className="size-5" />
              </button>
              <button
                type="button"
                onClick={() => go(1)}
                aria-label="Next certificate"
                className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-background/80 p-2 shadow backdrop-blur transition-colors hover:bg-background sm:right-4"
              >
                <ChevronRight className="size-5" />
              </button>
            </div>

            <aside className="flex w-full shrink-0 flex-col gap-4 overflow-y-auto border-t border-border/60 p-5 sm:p-6 lg:w-80 lg:border-l lg:border-t-0">
              <div className="flex items-start justify-between gap-3">
                <span className="font-mono text-xs text-muted-foreground">
                  {String(index + 1).padStart(2, "0")} / {String(list.length).padStart(2, "0")}
                </span>
                <button
                  ref={closeRef}
                  type="button"
                  onClick={onClose}
                  aria-label="Close"
                  className="-mr-1 -mt-1 rounded-full p-1.5 text-muted-foreground transition-colors hover:bg-foreground/5 hover:text-foreground"
                >
                  <X className="size-5" />
                </button>
              </div>

              <div>
                <p className="mb-1 inline-flex items-center gap-1.5 text-xs text-muted-foreground">
                  <span
                    className="size-2 rounded-full"
                    style={{ backgroundColor: ISSUER_ACCENT[cert.issuer] ?? "var(--brand)" }}
                  />
                  {cert.issuer}
                  {cert.platform && ` · via ${cert.platform}`}
                </p>
                <h3 className="text-lg font-semibold leading-snug">{cert.title}</h3>
              </div>

              <p className="text-sm text-muted-foreground">{cert.summary}</p>

              <dl className="grid grid-cols-2 gap-3 text-sm">
                <div className="rounded-xl border border-border/60 p-3">
                  <dt className="text-xs text-muted-foreground">Completed</dt>
                  <dd className="font-medium">{formatCertDate(cert.date)}</dd>
                </div>
                <div className="rounded-xl border border-border/60 p-3">
                  <dt className="text-xs text-muted-foreground">
                    {cert.hours ? "Duration" : "Type"}
                  </dt>
                  <dd className="font-medium capitalize">{cert.hours ?? cert.kind}</dd>
                </div>
              </dl>

              {cert.verifyUrl && (
                <a
                  href={cert.verifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-auto inline-flex items-center justify-center gap-2 rounded-full bg-brand px-4 py-2.5 text-sm font-medium text-brand-foreground shadow-lg shadow-brand/20 transition-transform hover:-translate-y-0.5"
                >
                  <BadgeCheck className="size-4" />
                  Verify credential
                </a>
              )}
              <p className="hidden text-center text-[11px] text-muted-foreground lg:block">
                Use ← → to browse · Esc to close
              </p>
            </aside>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
