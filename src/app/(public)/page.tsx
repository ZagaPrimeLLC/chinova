import type { Metadata } from "next";
import { FALLBACK_IMAGE, focusFor, loopFor } from "@/config/media";
import { PhotoBand } from "@/components/motion/HeroMedia";
import { MotionVideo } from "@/components/motion/MotionVideo";
import { Float, Parallax } from "@/components/motion/Parallax";
import { Stagger } from "@/components/motion/Stagger";
import { HeroMedia } from "@/components/motion/HeroMedia";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  FileText,
  HeartHandshake,
  Lock,
  Mail,
  MapPin,
  Phone,
  Stethoscope,
  UserCheck,
  Video,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import {
  getCachedArticles,
  getCachedConditions,
  getCachedServices,
  getCachedTeamMembers,
} from "@/lib/db/cached";
import {
  Badge,
  Button,
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
  Container,
  Eyebrow,
  SectionHeading,
} from "@/components/ui";
import { JsonLd } from "@/components/shared/JsonLd";
import { NewsletterSignup } from "@/components/shared/NewsletterSignup";

export const metadata: Metadata = {
  title: `${siteConfig.name} — Private Mental Healthcare Sanctuary`,
  description: siteConfig.description,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: `${siteConfig.name} — Private Mental Healthcare Sanctuary`,
    description: siteConfig.description,
    url: "/",
  },
};

function estimateReadingTime(body: string): number {
  const words = body.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 200));
}

export default async function HomePage() {
  const [services, conditions, teamMembers, articles] = await Promise.all([
    getCachedServices(),
    getCachedConditions(),
    getCachedTeamMembers(),
    getCachedArticles(),
  ]);

  const featuredClinician =
    teamMembers.find((m) => m.slug === "ifeoma-nwafor") ?? teamMembers[0];

  const baseUrl = siteConfig.url.replace(/\/$/, "");
  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": ["MedicalClinic", "LocalBusiness"],
    name: siteConfig.name,
    description: siteConfig.description,
    url: baseUrl,
    logo: `${baseUrl}/images/chinova-logo-square.png`,
    image: `${baseUrl}/opengraph-image.png`,
    telephone: siteConfig.contact.phoneDisplay,
    faxNumber: siteConfig.contact.faxDisplay,
    email: siteConfig.contact.email,
    areaServed: "New Jersey",
    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.contact.addressLine1,
      addressLocality: "Short Hills",
      addressRegion: "NJ",
      postalCode: "07078",
      addressCountry: "US",
    },
    medicalSpecialty: "Psychiatric",
    availableService: services.map((s) => ({
      "@type": "MedicalTherapy",
      name: s.title,
      description: s.shortDescription,
      url: `${baseUrl}/services/${s.slug}`,
    })),
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.name,
    url: baseUrl,
    description: siteConfig.description,
  };

  return (
    <>
      <JsonLd data={localBusinessSchema} />
      <JsonLd data={websiteSchema} />

      {/* SECTION 1: FULL-BLEED PHOTO HERO */}
      <section className="relative w-full min-h-[640px] lg:min-h-[760px] flex items-end md:items-center bg-forest-deep text-cream overflow-hidden pt-72 pb-32 md:pt-20 md:pb-36 lg:pt-28 lg:pb-44">
        <HeroMedia
          image="/images/home-hero.webp"
          alt="A woman talks comfortably with her clinician in a bright, calm office"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-forest-deep from-32% via-forest-deep/80 via-56% to-transparent to-72% md:bg-gradient-to-r md:from-forest-deep/90 md:from-0% md:via-forest-deep/45 md:via-40% md:to-transparent md:to-70%"
        />

        <Container size="wide" className="relative z-10">
          <Stagger immediate delay={0.15} className="max-w-3xl">
            <p className="text-[12px] uppercase tracking-[0.2em] text-gold-soft font-semibold mb-4">
              Short Hills, NJ · In-Person &amp; Telehealth Across New Jersey
            </p>
            <h1 className="font-serif text-[40px] sm:text-[54px] lg:text-[66px] text-cream font-normal leading-[1.08] tracking-[-0.02em] mb-6">
              Healing Minds. Restoring Balance.{" "}
              <span className="italic text-gold-soft">Empowering Lives.</span>
            </h1>
            <p className="text-[17px] sm:text-[19px] text-cream/90 leading-[1.7] max-w-2xl mb-10">
              Psychiatric care and therapy under one roof, so your treatment and
              counseling work together. Accepting new patients with appointments
              within 7 days.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <Button href="/book-appointment" variant="cream" size="lg">
                Book an Appointment
              </Button>
              <a
                href={siteConfig.contact.phoneHref}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-cream/40 px-7 py-3.5 text-[15px] font-medium text-cream hover:bg-cream hover:text-forest-deep transition-colors"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>Call {siteConfig.contact.phoneDisplay}</span>
              </a>
            </div>
          </Stagger>
        </Container>
      </section>

      {/* SECTION 2: OVERLAPPING PRACTICE HIGHLIGHT BAR */}
      <section className="relative z-20 -mt-16 sm:-mt-20 pb-8">
        <Container size="wide">
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-sage-border rounded-2xl bg-surface-card shadow-xl border border-sage-border overflow-hidden">
            {[
              {
                value: "Within 7 Days",
                label: "New Patient Appointments",
              },
              {
                value: "10+ Plans",
                label: "Major Insurance & Self-Pay",
              },
              {
                value: "NJ-Wide",
                label: "Short Hills & Telehealth",
              },
              {
                value: "100%",
                label: "Confidential Private Care",
              },
            ].map((stat) => (
              <div key={stat.label} className="px-6 py-7 text-center">
                <div className="font-serif text-[26px] sm:text-[32px] text-forest-deep font-normal leading-tight">
                  {stat.value}
                </div>
                <div className="text-[13px] text-ink-muted font-medium mt-1">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* SECTION 3: GETTING STARTED (THREE SIMPLE STEPS) */}
      <section className="bg-cream py-16 sm:py-24">
        <Container size="wide">
          <SectionHeading
            eyebrow="Getting Started"
            title="Three simple steps"
            description="A calm, straightforward intake process designed to ease uncertainty from your very first inquiry."
            align="center"
            className="mb-14"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                step: "01",
                title: "Call to schedule",
                body: "Call us at (908) 280-1337 or request a visit through our secure patient portal.",
              },
              {
                step: "02",
                title: "Meet your provider",
                body: "Ask about availability within 7 days, in person in Short Hills or via secure telehealth.",
              },
              {
                step: "03",
                title: "Create your care plan",
                body: "Work with your provider to find a personalized treatment plan that fits your life.",
              },
            ].map((item) => (
              <Card key={item.step} hoverable={false} className="bg-surface-card p-8">
                <div className="w-12 h-12 rounded-full bg-sage-low border border-gold/40 text-forest-deep font-serif text-[20px] flex items-center justify-center mb-5">
                  {item.step}
                </div>
                <h3 className="font-serif text-[24px] text-forest-deep font-medium mb-2">
                  {item.title}
                </h3>
                <p className="text-[15px] text-ink-muted leading-relaxed">
                  {item.body}
                </p>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      {/* SECTION 4: WHY CHOOSE CHINOVA (2-COL INTRO + LARGE PHOTO + 6-CARD GRID) */}
      <section className="bg-sage/60 border-y border-sage-border py-20 sm:py-28">
        <Container size="wide">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <SectionHeading
                eyebrow="Why Choose Chinova"
                title="Care that sees the whole you"
                description="Mental wellness is deeply connected to your family, work, physical health, and daily rhythm. We bring psychiatric expertise and compassionate counseling together in one place."
                className="mb-6"
              />
              <div className="flex flex-wrap gap-4">
                <Button href="/about" variant="primary" size="lg">
                  About Our Practice
                </Button>
                <Button href="/book-appointment" variant="secondary" size="lg">
                  Request Appointment
                </Button>
              </div>
            </div>

            <Float className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl shadow-xl border border-gold/30 bg-cream">
              <MotionVideo
                video={loopFor("/images/home-whole-you.webp")}
                poster="/images/home-whole-you.webp"
                alt="A family walks through a sunlit park, a child riding on her father's shoulders"
                sizes="(max-width: 1024px) 100vw, 640px"
              />
            </Float>
          </div>

          <Stagger className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: HeartHandshake,
                title: "Psychiatric & Therapy Together",
                body: "Medication management and counseling coordinated under one roof around your needs.",
              },
              {
                icon: Clock,
                title: "Unhurried Evaluations",
                body: "Thorough assessments of your symptoms, history, and personal goals—never rushed.",
              },
              {
                icon: Stethoscope,
                title: "Thoughtful Prescribing",
                body: "Evidence-based medication plans with regular follow-ups to monitor progress safely.",
              },
              {
                icon: Video,
                title: "Flexible Telehealth",
                body: "In-person visits in Short Hills, NJ and secure video appointments across New Jersey.",
              },
              {
                icon: Lock,
                title: "Strict Confidentiality",
                body: "Discreet handling from your first inquiry through ongoing clinical care.",
              },
              {
                icon: FileText,
                title: "Provider Coordination",
                body: "Seamless referral intake for physicians and therapists via fax at (908) 280-2064.",
              },
            ].map((item) => (
              <Card key={item.title} hoverable={false} className="bg-surface-card p-8">
                <div className="w-11 h-11 rounded-2xl bg-sage-low border border-gold/30 flex items-center justify-center mb-4">
                  <item.icon className="h-5 w-5 text-gold" aria-hidden="true" />
                </div>
                <CardHeader>
                  <CardTitle>{item.title}</CardTitle>
                </CardHeader>
                <CardDescription>{item.body}</CardDescription>
              </Card>
            ))}
          </Stagger>
        </Container>
      </section>

      {/* SECTION 5: OUR SERVICES (3-COLUMN PHOTO CARDS) */}
      <section className="bg-cream py-20 sm:py-28">
        <Container size="wide">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <SectionHeading
              eyebrow="Our Services"
              title="Everything you need, in one place"
              description="Comprehensive outpatient psychiatric care and therapy tailored to your life."
            />
            <Button href="/services" variant="secondary" className="shrink-0">
              Explore All Services
            </Button>
          </div>

          <Stagger className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service) => (
              <Card
                key={service.id}
                padding="none"
                className="overflow-hidden flex flex-col justify-between bg-surface-card"
              >
                <div>
                  <div className="relative aspect-[3/2] bg-sage-low border-b border-sage">
                    <MotionVideo
                      video={loopFor(service.imageUrl)}
                      poster={service.imageUrl ?? FALLBACK_IMAGE}
                      alt={service.title}
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                  </div>
                  <div className="p-7 pb-5">
                    <CardHeader>
                      <CardTitle>{service.title}</CardTitle>
                    </CardHeader>
                    <CardDescription>{service.shortDescription}</CardDescription>
                  </div>
                </div>
                <div className="px-7 py-4 border-t border-sage bg-sage-low/40 flex items-center justify-between">
                  <Link
                    href={`/services/${service.slug}`}
                    className="inline-flex items-center gap-1.5 text-[14px] font-medium text-forest-deep hover:text-gold transition-colors"
                  >
                    <span>Learn more</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <Button href="/book-appointment" variant="secondary" size="sm">
                    Book Visit
                  </Button>
                </div>
              </Card>
            ))}
          </Stagger>
        </Container>
      </section>

      {/* SECTION 6: CONDITIONS WE HELP TREAT */}
      <section className="bg-sage py-20 sm:py-24 border-y border-sage-border">
        <Container size="wide" className="text-center">
          <PhotoBand
            image="/images/home-not-alone.webp"
            alt="Two friends sit side by side on a bench by a lake at sunrise, one with a hand on the other's shoulder"
            className="mx-auto mb-12 aspect-[21/9] max-w-5xl"
          />
          <SectionHeading
            eyebrow="Conditions We Help Treat"
            title="You don’t have to carry it alone"
            description="Thoughtful, non-judgmental support across mood, anxiety, attention, sleep, trauma, and recovery."
            align="center"
            className="mb-10"
          />

          <div className="flex flex-wrap items-center justify-center gap-3.5 max-w-5xl mx-auto">
            {conditions.map((condition) => (
              <Link
                key={condition.id}
                href={`/conditions/${condition.slug}`}
                className="px-6 py-3 rounded-full bg-cream text-forest-deep border border-gold/30 hover:border-gold hover:bg-surface-card transition-all duration-200 text-[14px] font-medium shadow-sm"
              >
                {condition.title}
              </Link>
            ))}
          </div>

          <div className="mt-10">
            <Button href="/conditions" variant="secondary">
              Explore All Conditions
            </Button>
          </div>
        </Container>
      </section>

      {/* SECTION 7: MEET OUR PSYCHIATRIC HEALTH NURSE (TALL 2-COL PORTRAIT FEATURE) */}
      <section id="team" className="bg-cream py-20 sm:py-28">
        <Container size="wide">
          {!featuredClinician ? (
            <Card hoverable={false} className="max-w-2xl mx-auto text-center">
              <CardTitle className="mb-2">Clinician Profile Coming Soon</CardTitle>
              <CardDescription className="mb-6">
                Verified clinician biographies and credentials are published here once
                confirmed by the practice.
              </CardDescription>
              <Button href="/team" variant="secondary" size="sm">
                View Team Page
              </Button>
            </Card>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
              <div className="relative w-full h-[460px] sm:h-[580px] rounded-2xl overflow-hidden shadow-2xl border border-gold/30 bg-sage-low">
                {featuredClinician.photoUrl ? (
                  <Image
                    src={featuredClinician.photoUrl}
                    alt={featuredClinician.name}
                    fill
                    sizes="(max-width: 1024px) 100vw, 640px"
                    className="object-cover object-top"
                  />
                ) : (
                  <div className="h-full flex items-center justify-center">
                    <UserCheck className="h-16 w-16 text-gold" aria-hidden="true" />
                  </div>
                )}
              </div>

              <div className="flex flex-col items-start">
                <Eyebrow className="mb-3">Clinical Leadership</Eyebrow>
                <h2 className="font-serif text-[34px] sm:text-[44px] text-forest-deep font-normal leading-tight mb-3">
                  Meet Our Psychiatric Health Nurse
                </h2>
                <h3 className="font-serif text-[26px] text-forest font-medium">
                  {featuredClinician.name}
                </h3>
                <p className="text-[13px] uppercase tracking-[0.16em] text-gold-muted font-semibold mt-1 mb-6">
                  {featuredClinician.title}
                </p>
                <p className="text-[16px] sm:text-[17px] text-ink-muted leading-[1.8] mb-6">
                  {featuredClinician.bio}
                </p>

                {featuredClinician.specialties.length > 0 && (
                  <div className="flex flex-wrap gap-2 mb-8">
                    {featuredClinician.specialties.map((specialty) => (
                      <Badge key={specialty} variant="sage">
                        {specialty}
                      </Badge>
                    ))}
                  </div>
                )}

                <div className="flex flex-wrap items-center gap-4">
                  <Button
                    href={`/team/${featuredClinician.slug}`}
                    variant="primary"
                    size="lg"
                  >
                    View profile
                    <ArrowRight className="h-4 w-4 ml-1" aria-hidden="true" />
                  </Button>
                  <Button href="/book-appointment" variant="secondary" size="lg">
                    Book with Ifeoma
                  </Button>
                </div>
              </div>
            </div>
          )}
        </Container>
      </section>

      {/* SECTION 8: FULL-BLEED INSURANCE & ACCESSIBILITY BANNER */}
      <section className="relative w-full overflow-hidden bg-forest-deep text-cream py-24 sm:py-36">
        <Parallax className="absolute inset-0" strength={4}>
          <MotionVideo
            video={loopFor("/images/home-story-matters.webp")}
            poster="/images/home-story-matters.webp"
            focus={focusFor("/images/home-story-matters.webp")}
            alt="A woman holds a warm mug by the window with a quiet, reflective smile"
            sizes="100vw"
          />
        </Parallax>
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-forest-deep/80 via-forest-deep/60 to-forest-deep/85"
        />
        <Container size="wide" className="relative z-10 text-center">
          <div className="max-w-4xl mx-auto">
            <p className="text-[12px] uppercase tracking-[0.2em] text-gold-soft font-semibold mb-4">
              Insurance &amp; Payment Options
            </p>
            <h2 className="font-serif text-[34px] sm:text-[46px] text-cream font-normal leading-tight mb-6">
              Your story matters. Your mental wellness matters.
            </h2>
            <p className="text-[16px] sm:text-[18px] text-cream/90 leading-relaxed mb-7">
              We accept the plans below. Please verify your specific plan before
              scheduling. Self-pay is also available.
            </p>
            <ul
              aria-label="Accepted insurance plans"
              className="flex flex-wrap justify-center gap-2.5 mb-9"
            >
              {siteConfig.acceptedInsurance.map((plan) => (
                <li
                  key={plan}
                  className="rounded-full border border-gold-soft/40 bg-cream/10 px-4 py-2 text-[14px] font-medium text-gold-soft"
                >
                  {plan}
                </li>
              ))}
            </ul>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button href="/book-appointment" variant="cream" size="lg">
                Verify Benefits &amp; Book
              </Button>
              <Button
                href="/insurance"
                variant="secondary"
                size="lg"
                className="border-cream/40 text-cream hover:bg-cream hover:text-forest-deep"
              >
                Insurance Details
              </Button>
            </div>
          </div>
        </Container>
      </section>

      {/* SECTION 9: LATEST RESOURCES (3-COLUMN PHOTO BLOG GRID) */}
      <section className="bg-sage/50 py-20 sm:py-28 border-b border-sage-border">
        <Container size="wide">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <SectionHeading
              eyebrow="From the Blog"
              title="Guides for your mental wellness"
              description="In-depth articles on recognizing symptoms, prevention, and evidence-based care."
            />
            <Button href="/blog" variant="secondary" className="shrink-0">
              View All Articles
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {articles.slice(0, 3).map((article) => (
              <Card
                key={article.id}
                padding="none"
                className="overflow-hidden flex flex-col justify-between bg-surface-card"
              >
                <div>
                  <div className="relative aspect-[3/2] bg-sage-low border-b border-sage">
                    <MotionVideo
                      video={loopFor(article.coverImageUrl ?? FALLBACK_IMAGE)}
                      poster={article.coverImageUrl ?? FALLBACK_IMAGE}
                      alt={article.title}
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                  </div>
                  <div className="p-7 pb-5">
                    <div className="flex items-center gap-2 text-[12px] font-medium text-gold-muted mb-2.5">
                      <span>{article.category}</span>
                      <span aria-hidden="true">·</span>
                      <span className="text-ink-muted">
                        {estimateReadingTime(article.body)} min read
                      </span>
                    </div>
                    <CardHeader>
                      <CardTitle>{article.title}</CardTitle>
                    </CardHeader>
                    <CardDescription>{article.excerpt}</CardDescription>
                  </div>
                </div>
                <div className="px-7 py-4 border-t border-sage bg-sage-low/40">
                  <Link
                    href={`/blog/${article.slug}`}
                    className="inline-flex items-center gap-1.5 text-[14px] font-medium text-forest-deep hover:text-gold transition-colors"
                  >
                    <span>Read Full Article</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      {/* SECTION 10: SPLIT STICKY QUICK-INQUIRY SECTION */}
      <section className="bg-cream py-20 sm:py-28">
        <Container size="wide">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
              <SectionHeading
                eyebrow="Contact Us"
                title="We’re here when you’re ready"
                description="Have a question about insurance, availability within 7 days, or whether Chinova is the right fit? Call the office and we will help."
              />

              <div className="space-y-4 text-[15px] text-ink-muted pt-2">
                <div className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 text-gold shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <div className="font-medium text-forest-deep">
                      {siteConfig.contact.addressLine1}
                    </div>
                    <div>{siteConfig.contact.addressLine2}</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="h-5 w-5 text-gold shrink-0" aria-hidden="true" />
                  <a
                    href={siteConfig.contact.phoneHref}
                    className="font-medium text-forest-deep hover:text-gold transition-colors"
                  >
                    {siteConfig.contact.phoneDisplay}
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="h-5 w-5 text-gold shrink-0" aria-hidden="true" />
                  <a
                    href={`mailto:${siteConfig.contact.email}`}
                    className="min-w-0 break-all text-ink-muted hover:text-forest-deep transition-colors"
                  >
                    {siteConfig.contact.email}
                  </a>
                </div>
              </div>

              <div className="pt-4 border-t border-sage-border space-y-2.5 text-[14px] text-ink-muted">
                {[
                  "Appointments often available within 7 days",
                  "In-person in Short Hills & telehealth across NJ",
                  "Provider referrals accepted via fax: (908) 280-2064",
                ].map((point) => (
                  <div key={point} className="flex items-center gap-2.5">
                    <CheckCircle2
                      className="h-4 w-4 text-gold shrink-0"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-2xl border border-sage-border bg-white p-7 sm:p-10 space-y-5">
                <h3 className="font-serif text-[26px] text-forest-deep font-medium">
                  Ready to book, or have a question?
                </h3>
                <p className="text-[15px] leading-[1.75] text-ink-muted">
                  Appointments and messages about your care go through our secure patient
                  portal or the office phone, so your details never pass through this website.
                </p>
                <div className="flex flex-col sm:flex-row gap-3">
                  <Button href="/book-appointment" variant="primary" size="lg">
                    Book an Appointment
                  </Button>
                  <Button href={siteConfig.contact.phoneHref} variant="secondary" size="lg">
                    Call {siteConfig.contact.phoneDisplay}
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* SECTION 11: NEWSLETTER */}
      <section className="bg-sage-low py-14 border-t border-sage-border">
        <Container size="wide">
          <NewsletterSignup />
        </Container>
      </section>
    </>
  );
}
