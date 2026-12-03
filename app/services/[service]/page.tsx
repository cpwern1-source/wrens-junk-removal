import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { business, fill } from "@/lib/brand";
import { site } from "@/site.config";
import { cities } from "@/lib/cities";
import { Section, SectionHeading, Container } from "@/components/ui/Section";
import { LinkButton } from "@/components/ui/Button";
import { JsonLd, serviceSchema, breadcrumbSchema } from "@/lib/seo";

const services = site.home.services.items;
const sp = site.servicePage;

/** "Bozeman, Belgrade & Big Sky" */
function areaList(): string {
  const a = business.serviceArea;
  if (a.length <= 1) return a.join("");
  return `${a.slice(0, -1).join(", ")} & ${a.slice(-1)}`;
}

function getService(slug: string) {
  return services.find((s) => s.slug === slug);
}

export function generateStaticParams() {
  return services.map((s) => ({ service: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ service: string }>;
}): Promise<Metadata> {
  const { service: slug } = await params;
  const svc = getService(slug);
  if (!svc) return {};
  const title = `${svc.title} in ${business.baseCity}, ${business.region}`;
  return {
    title,
    description: `${svc.long} ${business.name} serves ${areaList()}. ${business.tagline} Get a free quote.`,
    alternates: { canonical: `/services/${svc.slug}` },
  };
}

export default async function ServicePage({ params }: { params: Promise<{ service: string }> }) {
  const { service: slug } = await params;
  const svc = getService(slug);
  if (!svc) notFound();

  const areas = areaList();
  const t = (s: string) =>
    fill(s, { areas, keyword: svc.keyword, tagline: business.tagline });

  return (
    <>
      <JsonLd data={serviceSchema(svc.title, svc.long, svc.slug)} />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: svc.title, path: `/services/${svc.slug}` },
        ])}
      />

      {/* Hero */}
      <section className="bg-forest text-cream">
        <Container className="py-16 sm:py-20">
          <p className="mb-3 font-display text-sm font-semibold uppercase tracking-widest text-sand">
            <span className="text-2xl align-middle">{svc.icon}</span>{" "}
            <Link href="/services" className="align-middle hover:text-cream">
              {sp.eyebrow}
            </Link>
          </p>
          <h1 className="heading-xl max-w-3xl text-4xl sm:text-5xl lg:text-6xl">
            {svc.title} in {business.baseCity}
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-cream/85">{svc.long}</p>
          <p className="mt-2 max-w-2xl text-cream/70">{t(sp.heroSubhead)}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <LinkButton href="/quote" variant="primary" size="lg">
              Get a Free Quote →
            </LinkButton>
            <LinkButton href={`tel:${business.phoneHref}`} variant="outline" size="lg">
              Call {business.phone}
            </LinkButton>
          </div>
        </Container>
      </section>

      {/* Why us */}
      <Section className="bg-cream">
        <SectionHeading align="left" eyebrow="Upfront & Easy" title={t(sp.includesTitle)} />
        <ul className="grid gap-4 sm:grid-cols-2">
          {sp.includes.map((item) => (
            <li
              key={item}
              className="flex items-start gap-3 rounded-2xl border border-slate/20 bg-white p-5 shadow-card"
            >
              <span className="mt-0.5 text-forest">✅</span>
              <span className="text-ink-soft">{item}</span>
            </li>
          ))}
        </ul>
      </Section>

      {/* Areas served — internal links to the city pages */}
      <Section className="bg-cream-dark">
        <SectionHeading align="left" eyebrow="Proudly Local" title={sp.areasTitle} />
        <div className="flex flex-wrap gap-3">
          {cities.map((c) => (
            <Link
              key={c.slug}
              href={`/${c.slug}`}
              className="rounded-full bg-white px-5 py-2.5 font-display text-sm font-semibold uppercase tracking-wide text-forest shadow-card hover:text-sand-dark"
            >
              {svc.title} in {c.name} →
            </Link>
          ))}
        </div>
      </Section>

      {/* Other services — crawlable cross-links */}
      <Section className="bg-cream">
        <SectionHeading align="left" eyebrow="More We Haul" title="Other Services" />
        <div className="flex flex-wrap gap-3">
          {services
            .filter((s) => s.slug !== svc.slug)
            .map((s) => (
              <Link
                key={s.slug}
                href={`/services/${s.slug}`}
                className="rounded-full border border-slate/30 bg-white px-5 py-2.5 text-sm font-medium text-ink-soft hover:border-forest/50 hover:text-forest"
              >
                {s.icon} {s.title}
              </Link>
            ))}
        </div>
      </Section>

      {/* CTA */}
      <section className="bg-sand">
        <Container className="flex flex-col items-center gap-6 py-14 text-center">
          <h2 className="heading-xl text-3xl text-ink sm:text-4xl">{t(sp.ctaTitle)}</h2>
          <LinkButton href="/quote" variant="secondary" size="lg">
            Get My Free Quote →
          </LinkButton>
        </Container>
      </section>
    </>
  );
}
