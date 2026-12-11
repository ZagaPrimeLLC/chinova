import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  CalendarCheck,
  Clock,
  Compass,
  HeartHandshake,
  Lock,
  Phone,
  ShieldCheck,
  Sparkles,
  Sprout,
  Sun,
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
import { Reveal } from "@/components/shared/Reveal";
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

function ServiceIcon({ name }: { name: string }) {
  const iconClass = "h-6 w-6 text-gold";
  switch (name) {
    case "compass":
      return <Compass className={iconClass} aria-hidden="true" />;
    case "heart-handshake":
      return <HeartHandshake className={iconClass} aria-hidden="true" />;
    case "sprout":
      return <Sprout className={iconClass} aria-hidden="true" />;
    case "sun":
      return <Sun className={iconClass} aria-hidden="true" />;
    default:
      return <Sparkles className={iconClass} aria-hidden="true" />;
  }
}

export default async function HomePage() {
  const [services, conditions, teamMembers, articles] = await Promise.all([
    getCachedServices(),
    getCachedConditions(),
    getCachedTeamMembers(),
    getCachedArticles(),
  ]);

  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "MedicalBusiness",
    name: siteConfig.name,
    description: siteConfig.description,
    url: siteConfig.url,
    telephone: siteConfig.contact.phoneDisplay,
    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.contact.addressLine1,
      addressLocality: "Short Hills",
      addressRegion: "NJ",
      postalCode: "07078",
      addressCountry: "US",
    },
    medicalSpecialty: "Psychiatric",
  };

  return (
    <>
      <JsonLd data={localBusinessSchema} />

      {/* SECTION 3: HERO */}
      <section className="relative bg-cream pt-12 pb-16 md:pt-20 md:pb-24 overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-sage/50 blur-3xl pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute bottom-0 right-1/4 w-[460px] h-[460px] rounded-full bg-gold-soft/20 blur-3xl pointer-events-none"
        />

        <Container className="relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            <div className="lg:col-span-7 flex flex-col items-start lg:pr-6">
              <Eyebrow className="mb-4">
                Chinova Psychiatry &amp; Wellness · Private Care
              </Eyebrow>
              <h1 className="font-serif text-[38px] sm:text-[50px] md:text-[62px] text-forest-deep font-normal leading-[1.12] tracking-[-0.02em] mb-6">
                Healing Minds. Restoring Balance.{" "}
                <span className="italic text-forest">Empowering Lives.</span>
              </h1>
              <p className="text-[17px] sm:text-[18px] text-ink-muted leading-[1.7] max-w-xl mb-9">
                {siteConfig.description}
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto mb-10">
                <Button href="/book-appointment" variant="primary" size="lg">
                  Book an Appointment
                </Button>
                <Button href="/services" variant="secondary" size="lg">
                  Our Services
                </Button>
              </div>

              <div className="pt-6 border-t border-sage w-full flex flex-wrap items-center gap-y-3 gap-x-6 text-ink-muted text-[13px] font-medium">
                <div className="flex items-center gap-2">
                  <Lock className="h-4 w-4 text-gold" aria-hidden="true" />
                  <span>Confidential Private Care</span>
                </div>
                <div className="flex items-center gap-2">
                  <Video className="h-4 w-4 text-gold" aria-hidden="true" />
                  <span>In-Person &amp; Telepsychiatry</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-gold" aria-hidden="true" />
                  <span>Unhurried Consultations</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 relative flex justify-center lg:justify-end">
              <div className="relative w-full max-w-[440px]">
                <div className="relative rounded-t-[200px] rounded-b-2xl overflow-hidden border border-gold/40 shadow-xl bg-sage aspect-[4/5]">
                  <Image
                    src="/images/home-hero.jpg"
                    alt="Warm, compassionate psychiatric consultation at Chinova Psychiatry & Wellness"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 440px"
                    className="object-cover object-center"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-forest-deep/25 via-transparent to-transparent pointer-events-none"
                  />
                </div>

                <div className="absolute -bottom-5 left-4 right-4 sm:right-auto sm:-left-6 bg-surface-card rounded-2xl p-4 sm:p-5 border border-sage shadow-lg flex items-center gap-4 max-w-[300px]">
                  <div className="w-11 h-11 rounded-full bg-sage flex items-center justify-center shrink-0">
                    <ShieldCheck className="h-5 w-5 text-gold" aria-hidden="true" />
                  </div>
                  <div>
                    <div className="font-serif text-[16px] text-forest-deep font-medium leading-snug">
                      Confidential, personalised care
                    </div>
                    <div className="flex items-center gap-1.5 mt-1 text-[12px] text-ink-muted">
                      <span className="w-2 h-2 rounded-full bg-gold" aria-hidden="true" />
                      <span>Discreet private suites &amp; online</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* SECTION 4: TRUST STRIP */}
      <section className="border-y border-sage bg-sage-low py-10">
        <Container>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-cream border border-sage flex items-center justify-center shrink-0">
                <Lock className="h-5 w-5 text-gold" aria-hidden="true" />
              </div>
              <div>
                <h2 className="font-serif text-[17px] text-forest-deep font-medium leading-snug">
                  Confidential Care
                </h2>
                <p className="text-ink-muted text-[13px] mt-1">
                  Private consultation suites and encrypted telehealth visits.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-cream border border-sage flex items-center justify-center shrink-0">
                <Compass className="h-5 w-5 text-gold" aria-hidden="true" />
              </div>
              <div>
                <h2 className="font-serif text-[17px] text-forest-deep font-medium leading-snug">
                  Personalised Plans
                </h2>
                <p className="text-ink-muted text-[13px] mt-1">
                  Care shaped around your history, values, and daily rhythm.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-cream border border-sage flex items-center justify-center shrink-0">
                <Clock className="h-5 w-5 text-gold" aria-hidden="true" />
              </div>
              <div>
                <h2 className="font-serif text-[17px] text-forest-deep font-medium leading-snug">
                  Unhurried Visits
                </h2>
                <p className="text-ink-muted text-[13px] mt-1">
                  Generous appointment times with space to be heard fully.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-cream border border-sage flex items-center justify-center shrink-0">
                <Sprout className="h-5 w-5 text-gold" aria-hidden="true" />
              </div>
              <div>
                <h2 className="font-serif text-[17px] text-forest-deep font-medium leading-snug">
                  Supportive Environment
                </h2>
                <p className="text-ink-muted text-[13px] mt-1">
                  Calm, trauma-informed, and grounded in clinical respect.
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* SECTION 5: A CALMER PATH FORWARD */}
      <section id="about" className="bg-sage py-16 md:py-24">
        <Container>
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-5 relative">
                <div className="relative rounded-3xl overflow-hidden border border-gold/30 shadow-md aspect-[4/3] bg-cream">
                  <Image
                    src="/images/sanctuary-hero.png"
                    alt="Quiet therapy suite bathed in soft natural light"
                    fill
                    sizes="(max-width: 1024px) 100vw, 480px"
                    className="object-cover"
                  />
                </div>
                <div className="mt-4 sm:mt-0 sm:absolute sm:-bottom-5 sm:-right-4 bg-cream p-4 rounded-2xl border border-sage shadow-md inline-flex items-center gap-3">
                  <Sprout className="h-6 w-6 text-gold shrink-0" aria-hidden="true" />
                  <div className="text-[12px] text-forest-deep">
                    <span className="font-semibold block">Whole-Person Philosophy</span>
                    <span className="text-ink-muted">Mind, Biology &amp; Balance</span>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7">
                <SectionHeading
                  eyebrow="Our Guiding Philosophy"
                  title="A calmer path forward."
                  description="At Chinova, we believe thoughtful psychiatric care should never feel rushed or impersonal. We offer a quiet sanctuary where your experience is met with deep listening, discretion, and clarity."
                  className="mb-8"
                />

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {[
                    {
                      title: "Compassionate",
                      desc: "Deep listening and genuine human warmth without judgment.",
                    },
                    {
                      title: "Personalized",
                      desc: "Biological, psychological, and lifestyle care integrated around you.",
                    },
                    {
                      title: "Excellence",
                      desc: "Evidence-grounded clinical rigor and unwavering confidentiality.",
                    },
                  ].map((pillar) => (
                    <div
                      key={pillar.title}
                      className="bg-cream p-5 rounded-2xl border border-sage-border"
                    >
                      <h3 className="font-serif text-[19px] text-forest-deep font-medium mb-1.5">
                        {pillar.title}
                      </h3>
                      <p className="text-[13px] text-ink-muted leading-relaxed">
                        {pillar.desc}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="mt-7">
                  <Button href="/about" variant="link">
                    Read more about our practice <ArrowRight className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* SECTION 6: SERVICES PREVIEW (DB-DRIVEN) */}
      <section id="services" className="bg-cream py-16 md:py-24">
        <Container>
          <SectionHeading
            eyebrow="Comprehensive Psychiatric Care"
            title="Thoughtful care tailored to you"
            description="We bring together careful psychiatric evaluation, conservative medication management, psychotherapy, and restorative lifestyle support."
            align="center"
            className="mb-14"
          />

          {services.length === 0 ? (
            <Card hoverable={false} className="text-center max-w-xl mx-auto">
              <CardHeader>
                <CardTitle>Services are being updated</CardTitle>
                <CardDescription>
                  Please contact our intake desk directly to discuss how we can support you.
                </CardDescription>
              </CardHeader>
              <Button href="/contact" variant="secondary">
                Contact Us
              </Button>
            </Card>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {services.map((service) => (
                <Card key={service.id} className="flex flex-col justify-between">
                  <div>
                    <div className="w-12 h-12 rounded-full bg-cream border border-sage flex items-center justify-center mb-5">
                      <ServiceIcon name={service.icon} />
                    </div>
                    <CardHeader className="mb-2">
                      <CardTitle>{service.title}</CardTitle>
                    </CardHeader>
                    <CardDescription className="mb-6">
                      {service.shortDescription}
                    </CardDescription>
                  </div>
                  <Link
                    href={`/services/${service.slug}`}
                    className="inline-flex items-center gap-1.5 text-forest-deep font-medium text-[14px] hover:text-gold transition-colors group"
                  >
                    <span>Learn more</span>
                    <ArrowRight
                      className="h-4 w-4 group-hover:translate-x-1 transition-transform"
                      aria-hidden="true"
                    />
                  </Link>
                </Card>
              ))}
            </div>
          )}

          <div className="mt-10 text-center">
            <Button href="/services" variant="secondary">
              Explore All Services
            </Button>
          </div>
        </Container>
      </section>

      {/* SECTION 7: CONDITIONS WE HELP WITH (DB-DRIVEN CHIP CLOUD) */}
      <section
        id="conditions"
        className="bg-sage py-16 md:py-24 border-y border-sage-border"
      >
        <Container className="text-center">
          <SectionHeading
            eyebrow="Areas of Clinical Focus"
            title="Specialized care for what you are experiencing"
            description="Every experience is unique. We offer thoughtful, non-stigmatizing support across a range of mood, anxiety, attention, and sleep concerns."
            align="center"
            className="mb-10"
          />

          {conditions.length === 0 ? (
            <p className="text-[15px] text-ink-muted">
              Areas of focus are currently being updated.
            </p>
          ) : (
            <div className="flex flex-wrap items-center justify-center gap-3.5 max-w-4xl mx-auto">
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
          )}

          <div className="mt-10 flex flex-col items-center gap-4">
            <p className="text-ink-muted text-[14px] italic">
              Not sure where your concerns fit? We welcome unhurried exploratory consultations.
            </p>
            <Button href="/conditions" variant="secondary" size="sm">
              Browse All Conditions
            </Button>
          </div>
        </Container>
      </section>

      {/* SECTION 8: GETTING STARTED (THREE SIMPLE STEPS + INSURANCE) */}
      <section className="bg-cream py-16 md:py-24">
        <Container>
          <SectionHeading
            eyebrow="Getting Started"
            title="Three simple steps"
            description="Accepting new patients — ask about appointments within 7 days, in person in Short Hills or via telehealth across New Jersey."
            align="center"
            className="mb-14"
          />

          <div className="relative">
            <div
              aria-hidden="true"
              className="hidden lg:block absolute top-7 left-12 right-12 h-px bg-gold/35"
            />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative z-10">
              {[
                {
                  step: "01",
                  title: "Call to schedule",
                  body: "Reach us at (908) 280-1337 or submit a confidential appointment request online.",
                },
                {
                  step: "02",
                  title: "Meet your provider",
                  body: "Ask about availability within 7 days, in person in Short Hills or via secure telehealth.",
                },
                {
                  step: "03",
                  title: "Create your care plan",
                  body: "Work with your provider to find a treatment plan that fits your life.",
                },
              ].map((item) => (
                <div
                  key={item.step}
                  className="flex flex-col items-center lg:items-start text-center lg:text-left"
                >
                  <div className="w-14 h-14 rounded-full bg-cream border-2 border-gold text-forest-deep font-serif text-[20px] flex items-center justify-center mb-5 shadow-sm">
                    {item.step}
                  </div>
                  <h3 className="font-serif text-[22px] text-forest-deep font-medium mb-2">
                    {item.title}
                  </h3>
                  <p className="text-[14px] text-ink-muted leading-relaxed max-w-xs">
                    {item.body}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <Card hoverable={false} className="mt-14 bg-sage-low border-sage-border">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div>
                <Eyebrow className="mb-2">Insurance &amp; Payment</Eyebrow>
                <h3 className="font-serif text-[22px] text-forest-deep font-medium mb-2">
                  Accepted Insurance Plans
                </h3>
                <p className="text-[14px] text-ink-muted max-w-2xl">
                  {siteConfig.acceptedInsurance.join(" · ")}. Please verify your
                  specific plan before scheduling. Self-pay available.
                </p>
              </div>
              <Button href="/book-appointment" variant="primary" className="shrink-0">
                Request Appointment
              </Button>
            </div>
          </Card>
        </Container>
      </section>

      {/* SECTION 9: MEET OUR PSYCHIATRIC HEALTH NURSE (2-COLUMN TEXT-IMAGE) */}
      <section
        id="team"
        className="bg-sage py-16 md:py-24 border-t border-sage-border"
      >
        <Container>
          <SectionHeading
            eyebrow="Clinical Leadership"
            title="Meet Our Psychiatric Health Nurse"
            description="Dedicated mental health care grounded in clinical excellence and quiet human empathy."
            align="center"
            className="mb-12"
          />

          {(() => {
            const featuredClinician =
              teamMembers.find((m) => m.slug === "ifeoma-nwafor") ??
              teamMembers[0];

            if (!featuredClinician) {
              return (
                <Card hoverable={false} className="max-w-2xl mx-auto text-center">
                  <div className="w-12 h-12 rounded-full bg-sage flex items-center justify-center mx-auto mb-4">
                    <UserCheck className="h-5 w-5 text-gold" aria-hidden="true" />
                  </div>
                  <CardTitle className="mb-2">Clinician Profile Coming Soon</CardTitle>
                  <CardDescription className="mb-6">
                    Verified clinician biographies and credentials are published here once
                    confirmed by the practice.
                  </CardDescription>
                  <Button href="/team" variant="secondary" size="sm">
                    View Team Page
                  </Button>
                </Card>
              );
            }

            return (
              <Card
                hoverable={false}
                padding="none"
                className="overflow-hidden max-w-5xl mx-auto bg-cream border-sage-border"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
                  {/* Text Column */}
                  <div className="lg:col-span-7 p-8 sm:p-10 lg:p-12 flex flex-col justify-center">
                    <Eyebrow className="mb-2">Lead Psychiatric Provider</Eyebrow>
                    <h3 className="font-serif text-[30px] sm:text-[36px] text-forest-deep font-normal leading-tight">
                      {featuredClinician.name}
                    </h3>
                    <p className="text-[14px] uppercase tracking-[0.14em] text-gold-muted font-semibold mt-2 mb-5">
                      {featuredClinician.title}
                    </p>
                    <p className="text-[16px] text-ink-muted leading-[1.75] mb-6">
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
                      >
                        View profile
                        <ArrowRight className="h-4 w-4 ml-2" aria-hidden="true" />
                      </Button>
                      <Button href="/team" variant="secondary">
                        Full Care Team
                      </Button>
                    </div>
                  </div>

                  {/* Image Column */}
                  <div className="lg:col-span-5 relative min-h-[320px] lg:min-h-[420px] bg-sage-low border-t lg:border-t-0 lg:border-l border-sage-border flex items-center justify-center">
                    {featuredClinician.photoUrl ? (
                      <Image
                        src={featuredClinician.photoUrl}
                        alt={featuredClinician.name}
                        fill
                        sizes="(max-width: 1024px) 100vw, 40vw"
                        className="object-cover"
                      />
                    ) : (
                      <div className="flex flex-col items-center justify-center text-center p-8">
                        <div className="w-24 h-24 rounded-full bg-cream border border-gold/40 flex items-center justify-center mb-4 shadow-sm">
                          <UserCheck
                            className="h-10 w-10 text-gold"
                            aria-hidden="true"
                          />
                        </div>
                        <p className="font-serif text-[20px] text-forest-deep">
                          {featuredClinician.name}
                        </p>
                        <p className="text-[12px] uppercase tracking-[0.12em] text-ink-muted mt-1">
                          {featuredClinician.title}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </Card>
            );
          })()}
        </Container>
      </section>

      {/* SECTION 10: PATIENT REFLECTIONS PLACEHOLDER (STRICTLY NO FABRICATED TESTIMONIALS) */}
      <section className="bg-cream py-16 md:py-20">
        <Container>
          <SectionHeading
            eyebrow="Sanctuary Charter"
            title="Privacy &amp; Patient Reflections"
            align="center"
            className="mb-8"
          />
          <Card hoverable={false} className="max-w-2xl mx-auto text-center border-dashed border-gold/50 bg-sage-low">
            <Badge variant="gold" className="mb-3">
              Privacy Commitment
            </Badge>
            <CardTitle className="mb-2">
              Confidentiality Comes First
            </CardTitle>
            <CardDescription>
              In keeping with our commitment to patient privacy, we never publish
              fabricated quotes or unverified testimonials. Verified, consented
              reflections will appear here when shared by patients.
            </CardDescription>
          </Card>
        </Container>
      </section>

      {/* SECTION 11: RESOURCES & JOURNAL + NEWSLETTER */}
      <section
        id="resources"
        className="bg-sage py-16 md:py-24 border-t border-sage-border"
      >
        <Container>
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <SectionHeading
              eyebrow="Reflections &amp; Insights"
              title="Mindful health resources"
              description="Plain-language guides on emotional balance, sleep, and navigating psychiatric care."
            />
            <Button href="/resources" variant="link">
              Explore all resources <ArrowRight className="h-4 w-4" />
            </Button>
          </div>

          {articles.length === 0 ? (
            <Card hoverable={false} className="mb-10 text-center">
              <CardHeader>
                <CardTitle>Journal Articles in Preparation</CardTitle>
                <CardDescription>
                  Our clinicians are preparing thoughtful, jargon-free essays. Subscribe
                  below to be notified when new resources are published.
                </CardDescription>
              </CardHeader>
            </Card>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-7 mb-12">
              {articles.slice(0, 3).map((article) => (
                <Card key={article.id} className="flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2 text-[12px] font-medium text-gold mb-2.5">
                      <span>{article.category}</span>
                    </div>
                    <h3 className="font-serif text-[20px] text-forest-deep font-medium leading-snug mb-3">
                      {article.title}
                    </h3>
                    <p className="text-[14px] text-ink-muted leading-relaxed mb-6">
                      {article.excerpt}
                    </p>
                  </div>
                  <Link
                    href={`/resources/${article.slug}`}
                    className="inline-flex items-center gap-1.5 text-forest-deep text-[14px] font-medium hover:text-gold transition-colors"
                  >
                    <span>Read Article</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </Card>
              ))}
            </div>
          )}

          <NewsletterSignup />
        </Container>
      </section>

      {/* SECTION 12: BIG CALL-TO-ACTION BAND */}
      <section className="bg-forest text-cream py-16 md:py-24 relative overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,222,169,0.08)_0%,transparent_70%)] pointer-events-none"
        />
        <Container className="relative z-10 text-center">
          <div className="flex justify-center mb-6">
            <div className="w-14 h-14 rounded-full bg-forest-soft border border-gold/40 flex items-center justify-center text-gold">
              <CalendarCheck className="h-6 w-6" aria-hidden="true" />
            </div>
          </div>
          <h2 className="font-serif text-[32px] sm:text-[42px] text-cream font-normal max-w-2xl mx-auto mb-4 leading-tight">
            You do not have to carry this alone.
          </h2>
          <p className="text-[17px] text-sage/90 max-w-xl mx-auto mb-10 leading-relaxed">
            Reach out in complete confidence. Our intake team reviews all inquiries
            promptly to help connect you with appropriate care.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button href="/book-appointment" variant="cream" size="lg">
              Book an Appointment
            </Button>
            <Button
              href={siteConfig.contact.phoneHref}
              variant="secondary"
              size="lg"
              className="border-gold/70 text-cream hover:bg-gold/15 hover:border-gold"
            >
              <Phone className="h-4 w-4 text-gold" aria-hidden="true" />
              <span>Direct Line: {siteConfig.contact.phoneDisplay}</span>
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}
