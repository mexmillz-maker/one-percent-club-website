"use client";

import React, { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Menu,
  X,
  ArrowRight,
  Users,
  BookOpen,
  Globe2,
  Handshake,
  CalendarDays,
  Sparkles,
  Target,
  ChevronRight,
  Mail,
  Phone,
  MapPin,
} from "lucide-react";

const publications = [
  {
    title: "The 1% Standard",
    tag: "Manifesto",
    summary:
      "A declaration of ownership, discipline, structure, and long-term thinking for serious builders.",
  },
  {
    title: "RYTHM Framework",
    tag: "Framework",
    summary:
      "Raise Yourself To Help Mankind — a practical philosophy for responsible entrepreneurial growth.",
  },
  {
    title: "Partner Growth Notes",
    tag: "Insights",
    summary:
      "Short essays and field notes on business development, leadership, communication, and service.",
  },
];

const events = [
  {
    title: "Partner Growth Session",
    date: "12 Mar 2026",
    type: "Virtual",
    summary:
      "A practical session focused on communication, accountability, and momentum.",
  },
  {
    title: "Community Leadership Forum",
    date: "28 Apr 2026",
    type: "Hybrid",
    summary:
      "Leadership conversations on service, ethics, and scaling impact without losing structure.",
  },
  {
    title: "Entrepreneurship Roundtable",
    date: "17 Jun 2026",
    type: "In Person",
    summary:
      "A curated event for case studies, distribution strategy, and entrepreneurial learning.",
  },
];

const initiatives = [
  {
    id: "mad",
    title: "Make A Difference (MAD)",
    icon: Handshake,
    summary:
      "A people-centered initiative designed to channel entrepreneurial effort into measurable human impact.",
    details:
      "MAD exists to move beyond words into practical change. It connects leadership, service, and execution in ways communities can actually feel.",
  },
  {
    id: "gdbd",
    title: "Global Distribution & Business Development",
    icon: Globe2,
    summary:
      "A strategic growth arm focused on partnerships, market access, and responsible expansion.",
    details:
      "This initiative helps partners think beyond short-term hustle and toward systems, distribution leverage, and sustainable growth models.",
  },
  {
    id: "leadership",
    title: "Leadership Development",
    icon: Users,
    summary:
      "Programs and learning paths that strengthen communication, character, and consistency.",
    details:
      "The goal is not performance theatre. It is maturity, execution, and leadership that holds under pressure.",
  },
];

const partners = [
  {
    name: "Senior Entrepreneur Profile",
    role: "Partner Spotlight",
    summary:
      "A profile page pattern for featuring partners, their journey, values, and areas of contribution.",
  },
  {
    name: "Affiliate Network",
    role: "Ecosystem",
    summary:
      "A clear overview of aligned affiliates, contributors, and supporting organizations.",
  },
  {
    name: "Coordinator Pathway",
    role: "Operations",
    summary:
      "A structured view of how partner coordination, support, and escalation can be presented.",
  },
];

function cx(...arr: Array<string | false | undefined>) {
  return arr.filter(Boolean).join(" ");
}

function Shell({ children }: { children: React.ReactNode }) {
  return <div className="min-h-screen bg-[#f7efe4] text-[#201512]">{children}</div>;
}

function Container({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={cx("mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8", className)}>{children}</div>;
}

function Card({
  children,
  className = "",
  style,
}: {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <div
      className={cx(
        "rounded-[28px] border border-[#dcc8ae] bg-white/90 shadow-[0_10px_40px_rgba(62,25,18,0.06)]",
        className
      )}
      style={style}
    >
      {children}
    </div>
  );
}

function SectionHeader({
  eyebrow,
  title,
  description,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="max-w-3xl">
      {eyebrow && (
        <div className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-[#b05933]">
          {eyebrow}
        </div>
      )}
      <h1 className="text-3xl font-bold tracking-tight text-[#201512] sm:text-4xl lg:text-5xl">{title}</h1>
      {description && (
        <p className="mt-4 text-base leading-8 text-[#6c544d] sm:text-lg">{description}</p>
      )}
    </div>
  );
}

function TopNav({ currentPage, setCurrentPage }: { currentPage: string; setCurrentPage: (x: string) => void }) {
  const [open, setOpen] = useState(false);

  const navItems = [
    ["home", "Home"],
    ["about", "About"],
    ["publications", "Publications"],
    ["events", "Events"],
    ["initiatives", "Initiatives"],
    ["partners", "Partners"],
    ["legal", "Legal"],
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-[#e2c8a9] bg-[#f7efe4]/90 backdrop-blur">
      <Container className="flex items-center justify-between py-4">
        <button onClick={() => setCurrentPage("home")} className="flex items-center gap-3 text-left">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#b05933] text-white shadow-sm">
            <span className="text-sm font-bold">1%</span>
          </div>
          <div>
            <div className="text-sm font-semibold tracking-wide text-[#201512]">The One Percent Club</div>
            <div className="text-xs text-[#8a6d62]">Ownership. Discipline. Service.</div>
          </div>
        </button>

        <nav className="hidden items-center gap-7 lg:flex">
          {navItems.map(([key, label]) => (
            <button
              key={key}
              onClick={() => setCurrentPage(key)}
              className={cx(
                "text-sm transition",
                currentPage === key ? "font-semibold text-[#201512]" : "text-[#6c544d] hover:text-[#201512]"
              )}
            >
              {label}
            </button>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <button
            onClick={() => setCurrentPage("login")}
            className="rounded-full border border-[#dcb992] px-5 py-2.5 text-sm font-medium text-[#201512] transition hover:bg-white"
          >
            Login
          </button>
          <button
            onClick={() => setCurrentPage("register")}
            className="rounded-full bg-[#201512] px-5 py-2.5 text-sm font-medium text-white transition hover:bg-[#3e241e]"
          >
            Join as Partner
          </button>
        </div>

        <button className="lg:hidden" onClick={() => setOpen((v) => !v)}>
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </Container>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="border-t border-[#e2c8a9] bg-[#f7efe4] lg:hidden"
          >
            <Container className="space-y-4 py-4">
              {navItems.map(([key, label]) => (
                <button
                  key={key}
                  onClick={() => {
                    setCurrentPage(key);
                    setOpen(false);
                  }}
                  className="block text-sm text-[#6c544d]"
                >
                  {label}
                </button>
              ))}
              <div className="flex flex-col gap-3 pt-2">
                <button
                  onClick={() => {
                    setCurrentPage("login");
                    setOpen(false);
                  }}
                  className="rounded-full border border-[#dcb992] px-5 py-2.5 text-sm font-medium text-[#201512]"
                >
                  Login
                </button>
                <button
                  onClick={() => {
                    setCurrentPage("register");
                    setOpen(false);
                  }}
                  className="rounded-full bg-[#201512] px-5 py-2.5 text-sm font-medium text-white"
                >
                  Join as Partner
                </button>
              </div>
            </Container>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

function HomePage({
  setCurrentPage,
  setInitiativeId,
}: {
  setCurrentPage: (x: string) => void;
  setInitiativeId: (x: string | null) => void;
}) {
  return (
    <>
      <section className="relative overflow-hidden bg-[linear-gradient(135deg,#1d120f_0%,#6f3426_50%,#d79259_100%)] text-white">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute -left-12 top-10 h-48 w-48 rounded-full bg-white blur-3xl" />
          <div className="absolute right-0 top-0 h-64 w-64 rounded-full bg-[#ffd7a3] blur-3xl" />
          <div className="absolute bottom-0 left-1/3 h-56 w-56 rounded-full bg-[#ffb46b] blur-3xl" />
        </div>
        <Container className="relative grid gap-10 py-16 lg:grid-cols-[1.15fr_0.85fr] lg:py-24">
          <div className="flex flex-col justify-center">
            <div className="mb-5 inline-flex w-fit items-center rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-white/85">
              One Percent Club Global
            </div>
            <h1 className="max-w-3xl text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
              Building entrepreneurs with structure, discipline, and service at the center.
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-8 text-white/80 sm:text-lg">
              A richer, warmer interface inspired more closely by the PDF direction — presenting The One Percent Club as a serious but human platform for growth, publications, partnerships, and purpose-led initiatives.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <button
                onClick={() => setCurrentPage("about")}
                className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#201512] transition hover:bg-[#fff3e3]"
              >
                Explore About
              </button>
              <button
                onClick={() => setCurrentPage("initiatives")}
                className="rounded-full border border-white/30 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                View Initiatives
              </button>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="grid gap-4 sm:grid-cols-2"
          >
            <Card className="bg-white/95 sm:translate-y-8">
              <div className="p-6">
                <Target className="h-10 w-10 text-[#b05933]" />
                <h3 className="mt-4 text-lg font-semibold text-[#201512]">Mission</h3>
                <p className="mt-3 text-sm leading-7 text-[#6c544d]">
                  To cultivate entrepreneurs grounded in integrity, service, sustainability, and leadership.
                </p>
              </div>
            </Card>
            <Card className="bg-[#fff3e3]">
              <div className="p-6">
                <Sparkles className="h-10 w-10 text-[#b05933]" />
                <h3 className="mt-4 text-lg font-semibold text-[#201512]">Vision</h3>
                <p className="mt-3 text-sm leading-7 text-[#6c544d]">
                  Raise Yourself To Help Mankind — personal elevation that expands one’s capacity to contribute.
                </p>
              </div>
            </Card>
            <Card className="sm:col-span-2 bg-[#2b1814] text-white">
              <div className="p-6">
                <h3 className="text-lg font-semibold">Featured Sections</h3>
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  {[
                    ["Publications", "publications"],
                    ["Events", "events"],
                    ["Initiatives", "initiatives"],
                    ["Partners & Affiliates", "partners"],
                  ].map(([label, key]) => (
                    <button
                      key={key}
                      onClick={() => {
                        if (key === "initiatives") setInitiativeId(null);
                        setCurrentPage(key);
                      }}
                      className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-left text-sm font-medium text-white/90 transition hover:bg-white/10"
                    >
                      {label}
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  ))}
                </div>
              </div>
            </Card>
          </motion.div>
        </Container>
      </section>

      <section className="bg-[#f7efe4] py-12 lg:py-16">
        <Container className="grid gap-6 lg:grid-cols-3">
          {[
            {
              icon: Users,
              title: "Leadership",
              text: "Programs that build clarity, accountability, communication, and execution discipline.",
            },
            {
              icon: BookOpen,
              title: "Publications",
              text: "Manifestos, insights, frameworks, and thought pieces that define the operating philosophy.",
            },
            {
              icon: Handshake,
              title: "Partnerships",
              text: "A growing ecosystem of affiliates, coordinators, and senior entrepreneurs contributing value.",
            },
          ].map((item, i) => (
            <Card key={item.title} className={cx(i === 1 && "bg-[#fff3e3]")}>
              <div className="p-7">
                <item.icon className="h-10 w-10 text-[#b05933]" />
                <h3 className="mt-4 text-xl font-semibold text-[#201512]">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-[#6c544d]">{item.text}</p>
              </div>
            </Card>
          ))}
        </Container>
      </section>

      <section className="bg-white py-14 lg:py-20">
        <Container>
          <SectionHeader
            eyebrow="Initiatives"
            title="Purpose-led initiatives, presented with more weight and warmth."
            description="This pass moves the interface closer to the visual mood of the PDF — richer colors, stronger section contrast, and less wireframe energy."
          />

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {initiatives.map((item, idx) => (
              <Card
                key={item.id}
                className={cx(
                  idx === 1 && "bg-[#fff3e3]",
                  idx === 2 && "bg-[linear-gradient(180deg,#fff6ee_0%,#fff_100%)]"
                )}
              >
                <div className="p-6">
                  <item.icon className="h-10 w-10 text-[#b05933]" />
                  <h3 className="mt-5 text-xl font-semibold text-[#201512]">{item.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-[#6c544d]">{item.summary}</p>
                  <button
                    onClick={() => {
                      setInitiativeId(item.id);
                      setCurrentPage("initiatives");
                    }}
                    className="mt-5 inline-flex items-center text-sm font-semibold text-[#201512]"
                  >
                    View details <ArrowRight className="ml-2 h-4 w-4" />
                  </button>
                </div>
              </Card>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}

function AboutPage() {
  return (
    <section className="py-14 lg:py-20">
      <Container>
        <SectionHeader
          eyebrow="About"
          title="A people-centered organization with institutional seriousness."
          description="This About page now feels closer to the presentation tone in the PDF: warmer, more story-led, and less like a plain system screen."
        />

        <div className="mt-10 grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
          <Card className="overflow-hidden">
            <div className="bg-[linear-gradient(135deg,#fff3e3_0%,#ffffff_60%)] p-8 text-[#6c544d]">
              <p className="text-base leading-8">
                The One Percent Club was established around a core belief: sustained success is engineered, not improvised. It exists for people who want more than ambition. It exists for people who want structure, ownership, discipline, and impact.
              </p>
              <p className="mt-5 text-base leading-8">
                The organization is built for those who believe character sustains success, environment shapes performance, and service gives growth a higher purpose.
              </p>
              <p className="mt-5 text-base leading-8">
                This version of the site presents that story with more visual weight, better hierarchy, and a tone closer to the original redesign direction.
              </p>
            </div>
          </Card>

          <div className="grid gap-6">
            <Card className="bg-[linear-gradient(135deg,#1d120f_0%,#6f3426_100%)] text-white">
              <div className="p-7">
                <div className="text-xs font-semibold uppercase tracking-[0.28em] text-white/70">Vision</div>
                <p className="mt-4 text-lg leading-8">
                  Raise Yourself To Help Mankind — a future where personal elevation expands one’s capacity to contribute.
                </p>
              </div>
            </Card>
            <Card className="bg-[#fff3e3]">
              <div className="p-7">
                <div className="text-xs font-semibold uppercase tracking-[0.28em] text-[#b05933]">Mission</div>
                <p className="mt-4 text-base leading-8 text-[#6c544d]">
                  To cultivate entrepreneurs grounded in integrity, service, sustainability, and leadership — people who build with intention and operate with responsibility.
                </p>
              </div>
            </Card>
          </div>
        </div>
      </Container>
    </section>
  );
}

function PublicationsPage() {
  return (
    <section className="py-14 lg:py-20">
      <Container>
        <SectionHeader
          eyebrow="Publications"
          title="Ideas, frameworks, and thought pieces with stronger editorial presence."
          description="A cleaner publication layout that still feels rich, intentional, and closer to the mood of the PDF."
        />
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {publications.map((item, idx) => (
            <Card key={item.title} className={cx(idx === 1 && "bg-[#fff3e3]")}>
              <div className="p-6">
                <div className="inline-flex rounded-full bg-[#f1dfc6] px-3 py-1 text-xs font-semibold uppercase tracking-wide text-[#8d4a2d]">
                  {item.tag}
                </div>
                <h3 className="mt-4 text-xl font-semibold text-[#201512]">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-[#6c544d]">{item.summary}</p>
                <button className="mt-5 rounded-full border border-[#dcb992] px-4 py-2 text-sm font-medium text-[#201512] transition hover:bg-[#fff7ee]">
                  Read Preview
                </button>
              </div>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}

function EventsPage() {
  return (
    <section className="py-14 lg:py-20">
      <Container>
        <SectionHeader
          eyebrow="Events"
          title="Curated sessions with a more premium event presentation style."
          description="The event cards are still dummy interactions, but the visual treatment now has more identity and contrast."
        />
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {events.map((item, idx) => (
            <Card key={item.title} className={cx(idx === 0 && "bg-[#fff3e3]")}>
              <div className="p-6">
                <CalendarDays className="h-10 w-10 text-[#b05933]" />
                <h3 className="mt-4 text-xl font-semibold text-[#201512]">{item.title}</h3>
                <div className="mt-3 flex items-center gap-2 text-sm text-[#8a6d62]">
                  <span>{item.date}</span>
                  <span>•</span>
                  <span>{item.type}</span>
                </div>
                <p className="mt-4 text-sm leading-7 text-[#6c544d]">{item.summary}</p>
                <button className="mt-5 rounded-full bg-[#201512] px-5 py-2.5 text-sm font-medium text-white transition hover:bg-[#3e241e]">
                  Register Interest
                </button>
              </div>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}

function InitiativesPage({
  initiativeId,
  setInitiativeId,
}: {
  initiativeId: string | null;
  setInitiativeId: (x: string | null) => void;
}) {
  const active = useMemo(() => initiatives.find((i) => i.id === initiativeId) || null, [initiativeId]);

  if (active) {
    return (
      <section className="py-14 lg:py-20">
        <Container>
          <SectionHeader eyebrow="Initiative Detail" title={active.title} description={active.details} />
          <div className="mt-6">
            <button
              onClick={() => setInitiativeId(null)}
              className="rounded-full border border-[#dcb992] px-5 py-2.5 text-sm font-medium text-[#201512] transition hover:bg-white"
            >
              Back to all initiatives
            </button>
          </div>
          <div className="mt-10 grid gap-6 lg:grid-cols-[1fr_0.9fr]">
            <Card className="bg-white">
              <div className="p-7">
                <active.icon className="h-12 w-12 text-[#b05933]" />
                <h3 className="mt-5 text-2xl font-semibold text-[#201512]">Overview</h3>
                <p className="mt-4 text-base leading-8 text-[#6c544d]">{active.summary} {active.details}</p>
              </div>
            </Card>
            <Card className="bg-[#fff3e3]">
              <div className="p-7">
                <h3 className="text-xl font-semibold text-[#201512]">Sample Actions</h3>
                <ul className="mt-5 space-y-4 text-sm leading-7 text-[#6c544d]">
                  <li>• Present the initiative clearly with context, outcomes, and participation options.</li>
                  <li>• Add success stories, field notes, and media content later without redesigning the page.</li>
                  <li>• Use this page structure as the base for future real data integration.</li>
                </ul>
              </div>
            </Card>
          </div>
        </Container>
      </section>
    );
  }

  return (
    <section className="py-14 lg:py-20">
      <Container>
        <SectionHeader
          eyebrow="Initiatives"
          title="Purpose-led initiatives with more visual character."
          description="Each initiative now feels less generic and closer to the design mood of the PDF while staying responsive."
        />
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {initiatives.map((item, idx) => (
            <Card key={item.id} className={cx(idx === 1 && "bg-[#fff3e3]", idx === 2 && "bg-[#fff9f4]")}>
              <div className="p-6">
                <item.icon className="h-10 w-10 text-[#b05933]" />
                <h3 className="mt-5 text-xl font-semibold text-[#201512]">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-[#6c544d]">{item.summary}</p>
                <button
                  className="mt-5 rounded-full bg-[#201512] px-5 py-2.5 text-sm font-medium text-white transition hover:bg-[#3e241e]"
                  onClick={() => setInitiativeId(item.id)}
                >
                  Open Initiative
                </button>
              </div>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}

function PartnersPage() {
  return (
    <section className="py-14 lg:py-20">
      <Container>
        <SectionHeader
          eyebrow="Partners & Affiliates"
          title="Profiles, affiliates, and network credibility presented with more polish."
          description="This page now feels less like a placeholder and more like a real ecosystem page."
        />
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {partners.map((item, idx) => (
            <Card key={item.name} className={cx(idx === 0 && "bg-[#fff3e3]")}>
              <div className="p-6">
                <div className="inline-flex rounded-full bg-[#f1dfc6] px-3 py-1 text-xs font-semibold uppercase tracking-wide text-[#8d4a2d]">
                  {item.role}
                </div>
                <h3 className="mt-4 text-xl font-semibold text-[#201512]">{item.name}</h3>
                <p className="mt-3 text-sm leading-7 text-[#6c544d]">{item.summary}</p>
                <button className="mt-5 rounded-full border border-[#dcb992] px-4 py-2 text-sm font-medium text-[#201512] transition hover:bg-[#fff7ee]">
                  View Profile
                </button>
              </div>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}

function LegalHub({ setCurrentPage }: { setCurrentPage: (x: string) => void }) {
  const items = [
    ["governance", "Governance", "How the organization is structured and how responsibility is framed."],
    ["philosophy", "Philosophy", "The beliefs and principles that shape how the organization thinks and operates."],
    ["privacy", "Privacy Policy", "How user information is handled, protected, and used across the platform."],
    ["standards", "Standards", "Operational standards, quality expectations, and trust-building guidelines."],
  ];

  return (
    <section className="py-14 lg:py-20">
      <Container>
        <SectionHeader
          eyebrow="Legal"
          title="Legal, governance, and policy pages with clearer visual hierarchy."
          description="Instead of a plain utility hub, this section now feels like a serious legal and institutional layer."
        />
        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {items.map(([key, title, text], idx) => (
            <Card key={key} className={cx(idx === 1 && "bg-[#fff3e3]")}>
              <div className="p-6">
                <h3 className="text-xl font-semibold text-[#201512]">{title}</h3>
                <p className="mt-3 text-sm leading-7 text-[#6c544d]">{text}</p>
                <button
                  className="mt-5 rounded-full border border-[#dcb992] px-4 py-2 text-sm font-medium text-[#201512] transition hover:bg-[#fff7ee]"
                  onClick={() => setCurrentPage(key)}
                >
                  Open {title}
                </button>
              </div>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}

function SimpleContentPage({
  eyebrow,
  title,
  description,
  blocks,
}: {
  eyebrow: string;
  title: string;
  description: string;
  blocks: { title: string; text: string }[];
}) {
  return (
    <section className="py-14 lg:py-20">
      <Container>
        <SectionHeader eyebrow={eyebrow} title={title} description={description} />
        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {blocks.map((block, idx) => (
            <Card key={block.title} className={cx(idx === 1 && "bg-[#fff3e3]")}>
              <div className="p-6">
                <h3 className="text-xl font-semibold text-[#201512]">{block.title}</h3>
                <p className="mt-3 text-sm leading-8 text-[#6c544d] sm:text-base">{block.text}</p>
              </div>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}

function LoginPage({ setCurrentPage }: { setCurrentPage: (x: string) => void }) {
  return (
    <section className="py-14 lg:py-20">
      <Container className="max-w-xl">
        <SectionHeader
          eyebrow="Access"
          title="Partner Login"
          description="A warmer, cleaner authentication preview with dummy behavior only."
        />
        <Card className="mt-10 overflow-hidden">
          <div className="space-y-5 bg-[linear-gradient(180deg,#fff8ef_0%,#ffffff_100%)] p-7">
            <input placeholder="Email address" className="h-12 w-full rounded-2xl border border-[#dec7aa] bg-white px-4 outline-none" />
            <input type="password" placeholder="Password" className="h-12 w-full rounded-2xl border border-[#dec7aa] bg-white px-4 outline-none" />
            <button className="h-12 w-full rounded-full bg-[#201512] text-sm font-medium text-white transition hover:bg-[#3e241e]">Sign In</button>
            <button className="text-sm text-[#8a6d62] hover:text-[#201512]" onClick={() => setCurrentPage("register")}>
              Need an account? Go to partner registration.
            </button>
          </div>
        </Card>
      </Container>
    </section>
  );
}

function RegisterPage() {
  return (
    <section className="py-14 lg:py-20">
      <Container className="max-w-3xl">
        <SectionHeader
          eyebrow="Join"
          title="Partner Registration"
          description="A more design-faithful registration screen with dummy interactions for review."
        />
        <Card className="mt-10 overflow-hidden">
          <div className="grid gap-5 bg-[linear-gradient(180deg,#fff8ef_0%,#ffffff_100%)] p-7 sm:grid-cols-2">
            <input placeholder="First name" className="h-12 rounded-2xl border border-[#dec7aa] bg-white px-4 outline-none" />
            <input placeholder="Last name" className="h-12 rounded-2xl border border-[#dec7aa] bg-white px-4 outline-none" />
            <input placeholder="Email address" className="h-12 rounded-2xl border border-[#dec7aa] bg-white px-4 outline-none sm:col-span-2" />
            <input placeholder="Phone number" className="h-12 rounded-2xl border border-[#dec7aa] bg-white px-4 outline-none" />
            <input placeholder="Country" className="h-12 rounded-2xl border border-[#dec7aa] bg-white px-4 outline-none" />
            <input placeholder="Area of interest" className="h-12 rounded-2xl border border-[#dec7aa] bg-white px-4 outline-none sm:col-span-2" />
            <textarea placeholder="Tell us briefly about your background" className="min-h-[130px] rounded-[24px] border border-[#dec7aa] bg-white p-4 outline-none sm:col-span-2" />
            <button className="h-12 rounded-full bg-[#201512] text-sm font-medium text-white transition hover:bg-[#3e241e] sm:col-span-2">
              Submit Registration
            </button>
          </div>
        </Card>
      </Container>
    </section>
  );
}

function Footer({ setCurrentPage }: { setCurrentPage: (x: string) => void }) {
  return (
    <footer className="border-t border-[#e2c8a9] bg-[#1d120f] text-white">
      <Container className="grid gap-10 py-12 lg:grid-cols-[1.2fr_0.8fr_0.8fr]">
        <div>
          <div className="text-lg font-semibold">The One Percent Club</div>
          <p className="mt-4 max-w-md text-sm leading-7 text-white/70">
            A richer, more design-faithful prototype based on the website redesign direction, while keeping the code responsive and deployment-ready.
          </p>
          <div className="mt-5 flex flex-col gap-3 text-sm text-white/65">
            <div className="flex items-center gap-2"><Mail className="h-4 w-4" /> info@onepercentclub.net</div>
            <div className="flex items-center gap-2"><Phone className="h-4 w-4" /> +234 000 000 0000</div>
            <div className="flex items-center gap-2"><MapPin className="h-4 w-4" /> Australia / Global Network</div>
          </div>
        </div>
        <div>
          <div className="text-sm font-semibold uppercase tracking-[0.18em] text-white/50">Site</div>
          <div className="mt-4 space-y-3">
            {[
              ["about", "About"],
              ["publications", "Publications"],
              ["events", "Events"],
              ["initiatives", "Initiatives"],
              ["partners", "Partners"],
            ].map(([key, label]) => (
              <button key={key} className="block text-sm text-white/70 hover:text-white" onClick={() => setCurrentPage(key)}>{label}</button>
            ))}
          </div>
        </div>
        <div>
          <div className="text-sm font-semibold uppercase tracking-[0.18em] text-white/50">Legal</div>
          <div className="mt-4 space-y-3">
            {[
              ["governance", "Governance"],
              ["philosophy", "Philosophy"],
              ["privacy", "Privacy Policy"],
              ["standards", "Standards"],
            ].map(([key, label]) => (
              <button key={key} className="block text-sm text-white/70 hover:text-white" onClick={() => setCurrentPage(key)}>{label}</button>
            ))}
          </div>
        </div>
      </Container>
    </footer>
  );
}

export default function OnePercentClubPrototype() {
  const [currentPage, setCurrentPage] = useState("home");
  const [initiativeId, setInitiativeId] = useState<string | null>(null);

  const renderPage = () => {
    switch (currentPage) {
      case "home":
        return <HomePage setCurrentPage={setCurrentPage} setInitiativeId={setInitiativeId} />;
      case "about":
        return <AboutPage />;
      case "publications":
        return <PublicationsPage />;
      case "events":
        return <EventsPage />;
      case "initiatives":
        return <InitiativesPage initiativeId={initiativeId} setInitiativeId={setInitiativeId} />;
      case "partners":
        return <PartnersPage />;
      case "legal":
        return <LegalHub setCurrentPage={setCurrentPage} />;
      case "governance":
        return (
          <SimpleContentPage
            eyebrow="Governance"
            title="Governance, company details, and disclaimer."
            description="A grouped governance page that holds organization details, governing posture, and liability context in a more polished format."
            blocks={[
              {
                title: "Governance",
                text: "This section explains how the organization is guided, how accountability is maintained, and how key decisions are structured.",
              },
              {
                title: "Registered Company Details",
                text: "One Percent Club Global Pty Ltd and its formal registration details can live here in a structured, trust-building format.",
              },
              {
                title: "Disclaimer",
                text: "This section sets legal boundaries around content, representation, and the use of information presented on the site.",
              },
            ]}
          />
        );
      case "philosophy":
        return (
          <SimpleContentPage
            eyebrow="Philosophy"
            title="The thinking behind the standard."
            description="This page translates the philosophy shown in the redesign into a warmer, more readable section-based experience."
            blocks={[
              {
                title: "Ownership",
                text: "The philosophy emphasizes personal responsibility over excuse-making and long-term structure over short-term emotion.",
              },
              {
                title: "Discipline",
                text: "Consistency, standards, and internal order are treated as the real foundations of sustainable success.",
              },
              {
                title: "Service",
                text: "Growth is not framed as private gain alone. The deeper model is growth that expands capacity to help others.",
              },
            ]}
          />
        );
      case "privacy":
        return (
          <SimpleContentPage
            eyebrow="Privacy Policy"
            title="How information is handled on the platform."
            description="This dedicated page makes the privacy layer easier to locate for users, partners, and third-party compliance checks."
            blocks={[
              {
                title: "Information Collected",
                text: "A future full version can describe what personal data is collected through forms, browsing activity, and communication channels.",
              },
              {
                title: "How Information Is Used",
                text: "This section can explain service delivery, communication, records management, and analytical use in plain language.",
              },
              {
                title: "Data Protection",
                text: "This section can later include data retention, storage, third-party processors, and user rights.",
              },
            ]}
          />
        );
      case "standards":
        return (
          <SimpleContentPage
            eyebrow="Standards"
            title="Standards that shape culture and execution."
            description="This page carries the quality expectations, conduct standards, and operating rules that define the organization’s internal discipline."
            blocks={[
              {
                title: "Communication",
                text: "Clear communication, consistency, and respectful professionalism are treated as baseline standards.",
              },
              {
                title: "Conduct",
                text: "Partners are expected to act with integrity, accountability, and seriousness in how they represent the organization.",
              },
              {
                title: "Execution",
                text: "Standards exist to turn aspiration into repeatable action, not performative language.",
              },
            ]}
          />
        );
      case "login":
        return <LoginPage setCurrentPage={setCurrentPage} />;
      case "register":
        return <RegisterPage />;
      default:
        return <HomePage setCurrentPage={setCurrentPage} setInitiativeId={setInitiativeId} />;
    }
  };

  return (
    <Shell>
      <TopNav currentPage={currentPage} setCurrentPage={setCurrentPage} />
      <AnimatePresence mode="wait">
        <motion.main
          key={`${currentPage}-${initiativeId || "root"}`}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.25 }}
        >
          {renderPage()}
        </motion.main>
      </AnimatePresence>
      <Footer setCurrentPage={setCurrentPage} />
    </Shell>
  );
}
