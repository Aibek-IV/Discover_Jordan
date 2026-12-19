import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Compass,
  Layers,
  Sparkles,
  User,
} from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { teamMembers } from "@/data/team";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Discover Jordan — a university Multimedia project created by a team of four students to showcase Jordan's iconic heritage and landscapes.",
};

const HERO_IMAGE =
  "https://pub-c9783e5602224308ad693dd86c0c0ed0.r2.dev/wadiRum.webp";

const PROJECT_PILLARS = [
  {
    icon: Layers,
    title: "Rich Multimedia",
    description:
      "Combines curated photography, custom SVG scenery, and interactive visuals for an engaging digital journey.",
  },
  {
    icon: Compass,
    title: "Eight Iconic Landmarks",
    description:
      "Highlights Jordan's diverse heritage — from Petra and Jerash to the Dead Sea, Ajloun, and Wadi Rum.",
  },
  {
    icon: Sparkles,
    title: "Day & Night Atmosphere",
    description:
      "Reflects Jordan's natural contrast between warm sunlit sandstone by day and starlit desert skies by night.",
  },
] as const;

export default function AboutPage() {
  return (
    <>
      {/* ---- 1. Hero Section -------------------------------------------- */}
      <section
        aria-labelledby="about-hero-title"
        className="relative isolate overflow-hidden border-b border-border"
      >
        <div className="absolute inset-0 -z-10">
          <Image
            src={HERO_IMAGE}
            alt="Red sand dunes and sandstone mountains of Wadi Rum, Jordan"
            fill
            preload
            sizes="100vw"
            className="object-cover"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-[#111622]/75 via-[#111622]/60 to-[#111622]/85"
          />
        </div>

        <div className="mx-auto flex max-w-4xl flex-col items-center px-4 py-24 text-center sm:px-6 sm:py-32 lg:px-8">
          <h1
            id="about-hero-title"
            className="font-display text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl"
          >
            About Discover Jordan
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#F5F0E8]/90 sm:text-lg">
            An interactive digital showcase celebrating Jordan&apos;s timeless
            history, vibrant culture, and breathtaking natural landscapes.
          </p>
        </div>
      </section>

      {/* ---- 2 & 3. About Our Project & Our Mission --------------------- */}
      <section
        aria-labelledby="project-story-title"
        className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24"
      >
        <SectionHeading
          id="project-story-title"
          eyebrow="Our Story & Purpose"
          title="Why We Built Discover Jordan"
          description="Created collaboratively by four university students as part of a Multimedia course to bring Jordan's most treasured destinations to life on the web."
        />

        <div className="mx-auto mt-14 grid max-w-5xl grid-cols-1 gap-7 md:grid-cols-2 lg:gap-8">
          {/* About Our Project */}
          <article className="flex flex-col rounded-2xl border border-border bg-surface p-7 shadow-soft transition-all duration-300 hover:border-primary/30 hover:shadow-lift sm:p-8">
            <span className="inline-flex w-fit items-center rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary">
              About Our Project
            </span>
            <h2 className="mt-4 font-display text-2xl font-bold text-text">
              A Multimedia Window into Jordan
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
              <strong className="font-semibold text-text">
                Discover Jordan
              </strong>{" "}
              is a university multimedia web project developed by a team of four
              students. We designed it to showcase Jordan&apos;s natural beauty,
              deep historical roots, and cultural landmarks through a modern,
              cohesive digital experience.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
              By combining vivid photography, concise historical storytelling,
              and custom animated visuals, the website makes exploring Jordan
              both informative and enjoyable across every device.
            </p>
          </article>

          {/* Our Mission */}
          <article className="flex flex-col rounded-2xl border border-border bg-surface p-7 shadow-soft transition-all duration-300 hover:border-primary/30 hover:shadow-lift sm:p-8">
            <span className="inline-flex w-fit items-center rounded-full bg-secondary/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-secondary">
              Our Mission
            </span>
            <h2 className="mt-4 font-display text-2xl font-bold text-text">
              Inspiring Exploration Through Design
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
              Our mission is to introduce visitors from around the world to
              Jordan&apos;s eight most iconic destinations through an engaging,
              accessible, and intuitive web experience.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
              From the rose-red cliffs of Petra and Roman streets of Jerash to
              the healing waters of the Dead Sea, we aim to present each
              destination with visual warmth, clarity, and cultural respect.
            </p>
          </article>
        </div>

        {/* Concise Multimedia Highlights */}
        <ul className="mx-auto mt-8 grid max-w-5xl grid-cols-1 gap-5 sm:grid-cols-3 lg:gap-6">
          {PROJECT_PILLARS.map(({ icon: Icon, title, description }) => (
            <li
              key={title}
              className="rounded-2xl border border-border bg-surface/60 p-6 transition-colors duration-300 hover:border-primary/30"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="mt-4 font-display text-lg font-bold text-text">
                {title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">
                {description}
              </p>
            </li>
          ))}
        </ul>
      </section>

      {/* ---- 4. Meet Our Team (2x2 Grid) -------------------------------- */}
      <section
        id="team"
        aria-labelledby="team-title"
        className="border-t border-border bg-surface/50"
      >
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
          <SectionHeading
            id="team-title"
            eyebrow="Our Team"
            title="Meet the Four Students Behind the Project"
            description="A collaborative team of four students combining frontend engineering, visual design, multimedia curation, and cultural research."
          />

          <ul className="mx-auto mt-14 grid max-w-4xl grid-cols-1 gap-7 sm:grid-cols-2 lg:gap-8">
            {teamMembers.map((member, index) => (
              <li
                key={member.id}
                className="group flex flex-col items-center rounded-2xl border border-border bg-surface p-7 text-center shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-lift"
              >
                {/* Profile Image Placeholder */}
                <div className="relative flex h-20 w-20 items-center justify-center overflow-hidden rounded-full border-2 border-border bg-gradient-to-br from-primary/15 via-background to-secondary/15 transition-transform duration-300 group-hover:scale-105 group-hover:border-primary/40">
                  {member.image ? (
                    <Image
                      src={member.image}
                      alt={member.name}
                      fill
                      sizes="80px"
                      className="object-cover"
                    />
                  ) : (
                    <User
                      className="h-8 w-8 text-primary/75 transition-colors duration-300 group-hover:text-primary"
                      aria-hidden="true"
                    />
                  )}
                </div>

                {/* Role Badge */}
                <span className="mt-4 inline-flex items-center rounded-full bg-secondary/10 px-3 py-1 text-xs font-semibold text-secondary">
                  {member.role}
                </span>

                {/* Name Placeholder */}
                <h3 className="mt-3 font-display text-xl font-bold text-text transition-colors duration-200 group-hover:text-primary">
                  {member.name}
                </h3>

                {/* Contribution */}
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {member.contribution}
                </p>

                <span className="mt-4 text-xs font-medium uppercase tracking-widest text-muted/70">
                  Member 0{index + 1}
                </span>
              </li>
            ))}
          </ul>

          {/* Subtle CTA back to Destinations */}
          <div className="mt-14 flex justify-center">
            <Link
              href="/#destinations"
              className="group inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lift"
            >
              Explore Jordan&apos;s Destinations
              <ArrowRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
