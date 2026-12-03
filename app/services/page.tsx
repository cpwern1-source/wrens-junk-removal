import type { Metadata } from "next";
import Link from "next/link";
import { business } from "@/lib/brand";
import { site } from "@/site.config";
import { Section, SectionHeading } from "@/components/ui/Section";
import { JsonLd, breadcrumbSchema } from "@/lib/seo";

const services = site.home.services.items;
const sp = site.servicePage;

export const metadata: Metadata = {
  title: `${business.serviceNoun} Services in ${business.baseCity}, ${business.region}`,
  description: `Everything ${business.name} hauls — furniture, appliances, estate cleanouts, construction debris and more across ${business.serviceArea.join(", ")}. ${business.tagline}`,
  alternates: { canonical: "/services" },
};

export default function ServicesIndexPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
        ])}
      />
      <Section className="bg-cream">
        <SectionHeading eyebrow={sp.indexEyebrow} title={sp.indexTitle} subtitle={sp.indexSubtitle} />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <Link
              key={s.slug}
              href={`/services/${s.slug}`}
              className="group flex flex-col rounded-2xl border border-slate/20 bg-white p-6 shadow-card transition-transform hover:-translate-y-1"
            >
              <div className="text-3xl">{s.icon}</div>
              <h2 className="mt-4 font-display text-xl font-semibold uppercase tracking-tight text-ink">
                {s.title}
              </h2>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-soft">{s.blurb}</p>
              <span className="mt-4 font-display text-sm font-semibold uppercase tracking-wide text-sand-dark group-hover:text-forest">
                Learn more →
              </span>
            </Link>
          ))}
        </div>
      </Section>
    </>
  );
}
