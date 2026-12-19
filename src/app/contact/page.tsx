import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Mail, MapPin } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { contactChannels, type ContactChannel } from "@/data/contact";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with the Discover Jordan student team via email, GitHub, or Discord.",
};

const HERO_IMAGE =
  "https://pub-c9783e5602224308ad693dd86c0c0ed0.r2.dev/Dead-Sea.webp";

function ChannelIcon({ id }: { id: ContactChannel["id"] }) {
  switch (id) {
    case "email":
      return <Mail className="h-6 w-6" aria-hidden="true" />;
    case "location":
      return <MapPin className="h-6 w-6" aria-hidden="true" />;
    case "github":
      return (
        <svg
          viewBox="2 2 20 20"
          fill="currentColor"
          aria-hidden="true"
          className="h-6 w-6"
        >
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z"
          />
        </svg>
      );
    case "discord":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
          className="h-6 w-6"
        >
          <path d="M20.317 4.3698a19.7913 19.7913 0 0 0-4.8851-1.5152.0741.0741 0 0 0-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 0 0-.0785-.037 19.7363 19.7363 0 0 0-4.8852 1.515.0699.0699 0 0 0-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 0 0 .0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 0 0 .0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 0 0-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 0 1-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 0 1 .0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 0 1 .0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 0 1-.0066.1276 12.2986 12.2986 0 0 1-1.873.8914.0766.0766 0 0 0-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 0 0 .0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 0 0 .0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 0 0-.0312-.0286ZM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.9555 2.4189-2.1569 2.4189Zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.946 2.4189-2.1568 2.4189Z" />
        </svg>
      );
  }
}

export default function ContactPage() {
  return (
    <>
      {/* ---- Hero Section ----------------------------------------------- */}
      <section
        aria-labelledby="contact-hero-title"
        className="relative isolate overflow-hidden border-b border-border"
      >
        <div className="absolute inset-0 -z-10">
          <Image
            src={HERO_IMAGE}
            alt="Calm mineral-rich waters and salt shores of the Dead Sea, Jordan"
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
            id="contact-hero-title"
            className="font-display text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl"
          >
            Contact Us
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#F5F0E8]/90 sm:text-lg">
            Have questions, feedback, or ideas about Discover Jordan? Connect
            directly with our student team through any of the channels below.
          </p>
        </div>
      </section>

      {/* ---- Contact Cards Grid (2x2) ----------------------------------- */}
      <section
        aria-labelledby="contact-channels-title"
        className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24"
      >
        <SectionHeading
          id="contact-channels-title"
          eyebrow="Get in Touch"
          title="Ways to Reach Our Team"
          description="We welcome feedback from students, instructors, and visitors exploring Jordan's heritage through our platform."
        />

        <ul className="mx-auto mt-14 grid max-w-4xl grid-cols-1 gap-7 sm:grid-cols-2 lg:gap-8">
          {contactChannels.map((channel) => {
            const cardBody = (
              <>
                <div className="flex items-center justify-between gap-3">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-primary-foreground">
                    <ChannelIcon id={channel.id} />
                  </span>
                  <span className="inline-flex items-center rounded-full bg-secondary/10 px-3 py-1 text-xs font-semibold text-secondary">
                    {channel.badge}
                  </span>
                </div>

                <h2 className="mt-5 font-display text-xl font-bold text-text transition-colors duration-200 group-hover:text-primary">
                  {channel.title}
                </h2>

                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {channel.description}
                </p>

                <span className="mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-semibold text-primary">
                  {channel.value}
                  {channel.external ? (
                    <ArrowUpRight
                      className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  ) : (
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  )}
                </span>
              </>
            );

            const cardClassName =
              "group flex h-full flex-col rounded-2xl border border-border bg-surface p-7 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-lift";

            return (
              <li key={channel.id}>
                {channel.external || channel.href.startsWith("mailto:") ? (
                  <a
                    href={channel.href}
                    {...(channel.external
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                    className={cardClassName}
                  >
                    {cardBody}
                  </a>
                ) : (
                  <Link href={channel.href} className={cardClassName}>
                    {cardBody}
                  </Link>
                )}
              </li>
            );
          })}
        </ul>
      </section>
    </>
  );
}
