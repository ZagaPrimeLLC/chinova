/**
 * Central content dataset for Chinova Psychiatry & Wellness.
 * Sourced from the official Chinova Psychiatry & Wellness brochure PDF
 * and editorial wellness resources. Used by `npm run db:seed`.
 */

export const placeholderServices = [
  {
    slug: "psychiatric-evaluation",
    title: "Psychiatric Evaluation",
    shortDescription:
      "A thorough assessment of symptoms, history, needs, and treatment goals.",
    body: `## Care That Sees the Whole You

Your initial psychiatric evaluation at Chinova is a thorough, unhurried assessment of your symptoms, medical and personal history, current stressors, and treatment goals.

### What to Expect
- Available in-person at our Short Hills, NJ office or via secure telehealth across New Jersey
- Careful review of prior treatments, medications, and whole-person health context
- Collaborative discussion of diagnosis and clear next steps tailored to your life`,
    icon: "compass",
    imageUrl: "/images/service-evaluation.jpg",
    sortOrder: 1,
    isPublished: true,
    seoTitle: "Psychiatric Evaluation | Chinova Psychiatry & Wellness",
    seoDescription:
      "A thorough psychiatric assessment of symptoms, history, needs, and treatment goals in Short Hills, NJ and via NJ telehealth.",
  },
  {
    slug: "medication-management",
    title: "Medication Management",
    shortDescription:
      "Personalized treatment and regular follow-ups to monitor progress and adjust care.",
    body: `## Careful Prescribing & Ongoing Follow-Up

Led by board-certified psychiatric mental health nurse practitioner Ifeoma Nwafor, APRN, PMHNP-BC, LSW, our medication management combines clinical precision with an understanding of family, work, and life stress.

### Our Approach
- Personalized treatment plans with clear explanations of benefits and potential side effects
- Regular follow-up appointments to monitor progress and adjust care thoughtfully
- Close coordination with your therapist and referring providers when you consent`,
    icon: "heart-handshake",
    imageUrl: "/images/service-medication.jpg",
    sortOrder: 2,
    isPublished: true,
    seoTitle: "Medication Management | Chinova Psychiatry & Wellness",
    seoDescription:
      "Personalized psychiatric medication management and regular follow-ups in Short Hills, NJ and online.",
  },
  {
    slug: "therapy-and-counseling",
    title: "Therapy & Counseling",
    shortDescription:
      "Individual sessions with our licensed therapist to build coping skills and support emotional wellness.",
    body: `## Supportive, Coordinated Counseling

Individual therapy sessions with our Licensed Clinical Social Worker (LCSW) give you a confidential space to build practical coping skills, process life transitions, and strengthen emotional wellness.

### Working Together Under One Roof
Because therapy and psychiatric care are offered together at Chinova, your treatment and counseling can work seamlessly in alignment with your goals.`,
    icon: "sprout",
    imageUrl: "/images/service-therapy.jpg",
    sortOrder: 3,
    isPublished: true,
    seoTitle: "Therapy & Counseling | Chinova Psychiatry & Wellness",
    seoDescription:
      "Individual therapy and counseling sessions with a licensed clinical social worker at Chinova Psychiatry & Wellness.",
  },
  {
    slug: "telehealth-visits",
    title: "Telehealth Visits",
    shortDescription:
      "Secure video appointments from the comfort of your home across New Jersey.",
    body: `## Flexible Care Wherever You Are in New Jersey

We offer secure, confidential video appointments from the comfort of your home—ideal for busy schedules, caregiving responsibilities, or preferring care from your own quiet space.

### Availability Within 7 Days
Ask about new patient appointments within 7 days, either in-person at 51 JFK Parkway in Short Hills or via telehealth across New Jersey.`,
    icon: "sun",
    imageUrl: "/images/service-telehealth.jpg",
    sortOrder: 4,
    isPublished: true,
    seoTitle: "Telehealth Visits | Chinova Psychiatry & Wellness",
    seoDescription:
      "Secure online telepsychiatry and therapy appointments across New Jersey.",
  },
  {
    slug: "coordinated-care",
    title: "Coordinated Care",
    shortDescription:
      "Psychiatric and therapy services working together around your needs.",
    body: `## Psychiatric Care & Therapy Under One Roof

At Chinova, you don't have to coordinate fragmented providers on your own. Our psychiatric provider and licensed therapist collaborate around your needs so medication management and counseling reinforce each other.

### For Referring Providers
Physicians, therapists, and hospitals can fax referrals to **(908) 280-2064** or call **(908) 280-1337** for care coordination.`,
    icon: "users",
    imageUrl: "/images/service-coordinated.jpg",
    sortOrder: 5,
    isPublished: true,
    seoTitle: "Coordinated Care | Chinova Psychiatry & Wellness",
    seoDescription:
      "Integrated psychiatric and therapy services working together around your needs in Short Hills, NJ.",
  },
];

export const placeholderConditions = [
  {
    slug: "depression-and-anxiety",
    title: "Depression and Anxiety",
    shortDescription:
      "Compassionate evaluation, therapy, and medication support for persistent sadness, worry, panic, or overwhelm.",
    body: `## Steady Support for Mood & Anxiety

Depression and anxiety often overlap—making sleep, concentration, work, and relationships feel heavier than they should. At Chinova, we take time to understand the full picture of what you are carrying.

### How We Help
- Thorough psychiatric evaluation to clarify mood and anxiety patterns
- Coordinated medication management and individual counseling under one roof`,
    signs: [
      "Persistent sadness, emptiness, or loss of interest in daily life",
      "Constant worry, restlessness, or racing thoughts",
      "Changes in sleep, appetite, or daily energy",
      "Difficulty concentrating or feeling overwhelmed by routine tasks",
    ],
    whenToSeekHelp:
      "You don't have to carry it alone. Reach out at (908) 280-1337 or request an appointment online. Need immediate help? Call or text 988 for crisis support, or call 911 in an emergency.",
    relatedServiceIds: [] as string[],
    sortOrder: 1,
    isPublished: true,
    seoTitle: "Depression & Anxiety Care | Chinova Psychiatry & Wellness",
    seoDescription:
      "Psychiatric care and therapy for depression and anxiety in Short Hills, NJ and via NJ telehealth.",
  },
  {
    slug: "adhd-and-behavioral-concerns",
    title: "ADHD and Behavioral Concerns",
    shortDescription:
      "Thoughtful assessment and personalized treatment for attention differences, impulsivity, and executive function.",
    body: `## Clarity & Practical Support

Attention and behavioral concerns can affect school, career momentum, and family dynamics. We look closely at your history and daily context to build a balanced, sustainable care plan.`,
    signs: [
      "Ongoing difficulty focusing, organizing, or completing tasks",
      "Restlessness, impulsivity, or feeling mentally scattered",
      "Time management challenges and chronic overwhelm",
      "Behavioral or emotional regulation difficulties",
    ],
    whenToSeekHelp:
      "If attention or behavioral challenges are interfering with work, school, or relationships, schedule an evaluation to explore your options.",
    relatedServiceIds: [] as string[],
    sortOrder: 2,
    isPublished: true,
    seoTitle: "ADHD & Behavioral Concerns | Chinova Psychiatry & Wellness",
    seoDescription:
      "Evaluation and coordinated treatment for ADHD and behavioral concerns in Short Hills, NJ.",
  },
  {
    slug: "bipolar-disorder",
    title: "Bipolar Disorder",
    shortDescription:
      "Careful diagnostic clarity, mood stabilization, and ongoing partnership for long-term balance.",
    body: `## Personalized Care for Mood Stability

Managing bipolar disorder requires attentive follow-up, clear communication, and respect for your daily life. We work alongside you to support steadier mood rhythms and protect sleep and routine.`,
    signs: [
      "Distinct periods of unusually high energy, racing thoughts, or decreased need for sleep",
      "Alternating episodes of deep low mood, fatigue, or withdrawal",
      "Shifts in mood or activity that disrupt work or relationships",
    ],
    whenToSeekHelp:
      "An accurate, unhurried evaluation can help clarify mood patterns and establish a safe, sustainable treatment plan.",
    relatedServiceIds: [] as string[],
    sortOrder: 3,
    isPublished: true,
    seoTitle: "Bipolar Disorder Care | Chinova Psychiatry & Wellness",
    seoDescription:
      "Compassionate psychiatric evaluation and medication management for bipolar disorder.",
  },
  {
    slug: "trauma-and-ptsd",
    title: "Trauma and PTSD",
    shortDescription:
      "Trauma-informed psychiatric care and counseling paced to your sense of safety and readiness.",
    body: `## Healing at a Respectful Pace

Past trauma can leave the nervous system on high alert long after an event has passed. Our coordinated care pairs trauma-informed counseling with thoughtful clinical support.`,
    signs: [
      "Intrusive memories, flashbacks, or distressing dreams",
      "Feeling constantly on guard, startled, or emotionally numb",
      "Avoiding reminders, places, or conversations tied to past events",
    ],
    whenToSeekHelp:
      "Your story matters. Reach out when you are ready for supportive, confidential care.",
    relatedServiceIds: [] as string[],
    sortOrder: 4,
    isPublished: true,
    seoTitle: "Trauma & PTSD Care | Chinova Psychiatry & Wellness",
    seoDescription:
      "Trauma-informed psychiatric care and therapy in Short Hills, NJ and via telehealth.",
  },
  {
    slug: "ocd",
    title: "OCD",
    shortDescription:
      "Non-judgmental clinical care and therapy for intrusive thoughts and repetitive compulsive patterns.",
    body: `## Relief from Exhausting Cycles

Obsessive-compulsive disorder can take up hours of your day through distressing, unwanted thoughts and exhausting rituals. We offer respectful, evidence-grounded care free of judgment.`,
    signs: [
      "Unwanted, repetitive thoughts or images that trigger intense distress",
      "Compulsive checking, counting, cleaning, or mental reassurance",
      "Avoidance of triggers to prevent anxiety",
    ],
    whenToSeekHelp:
      "When intrusive thoughts or rituals begin crowding out your peace of mind or daily routine, specialized support can help.",
    relatedServiceIds: [] as string[],
    sortOrder: 5,
    isPublished: true,
    seoTitle: "OCD Care | Chinova Psychiatry & Wellness",
    seoDescription:
      "Confidential psychiatric and therapeutic support for OCD in Short Hills, NJ.",
  },
  {
    slug: "sleep-problems",
    title: "Sleep Problems",
    shortDescription:
      "Addressing insomnia, disrupted sleep cycles, and nighttime restlessness alongside overall mental wellness.",
    body: `## Restoring Restorative Sleep

Sleep difficulties and mental health closely influence each other. We evaluate underlying contributors—including stress, mood, anxiety, and daily rhythms—to help you reclaim restful nights.`,
    signs: [
      "Difficulty falling asleep or waking frequently during the night",
      "Waking early and feeling unable to return to sleep",
      "Daytime fatigue, irritability, or brain fog",
    ],
    whenToSeekHelp:
      "If sleep disruption persists for weeks or affects your mood and focus, a clinical evaluation can identify safe, effective next steps.",
    relatedServiceIds: [] as string[],
    sortOrder: 6,
    isPublished: true,
    seoTitle: "Sleep Problems | Chinova Psychiatry & Wellness",
    seoDescription:
      "Thoughtful evaluation and care for insomnia and sleep problems at Chinova.",
  },
  {
    slug: "postpartum-mood-disorders",
    title: "Postpartum Mood Disorders",
    shortDescription:
      "Warm, stigma-free psychiatric and therapeutic support for new parents navigating postpartum mood or anxiety.",
    body: `## Supporting Parents in a Vulnerable Season

Postpartum depression, anxiety, and mood shifts are common and treatable—never a sign of weakness. We provide compassionate, flexible in-person and telehealth care designed around new-parent schedules.`,
    signs: [
      "Persistent sadness, tearfulness, or feeling disconnected after birth",
      "Overwhelming worry or intrusive fears about your baby's safety",
      "Exhaustion beyond normal sleep deprivation, irritability, or guilt",
    ],
    whenToSeekHelp:
      "Please reach out early if postpartum emotions feel heavy or unmanageable. Call (908) 280-1337 or request a telehealth visit.",
    relatedServiceIds: [] as string[],
    sortOrder: 7,
    isPublished: true,
    seoTitle: "Postpartum Mood Disorders | Chinova Psychiatry & Wellness",
    seoDescription:
      "Compassionate psychiatric and counseling care for postpartum mood disorders in NJ.",
  },
  {
    slug: "schizophrenia-and-psychotic-disorders",
    title: "Schizophrenia and Psychotic Disorders",
    shortDescription:
      "Respectful, steady psychiatric management and coordinated family-inclusive support.",
    body: `## Grounded, Consistent Clinical Partnership

We provide attentive psychiatric evaluation, careful medication management, and coordinated counseling to support stability, dignity, and daily functioning.`,
    signs: [
      "Changes in perception, hearing or seeing things others do not",
      "Unusual or fixed beliefs, disorganized thinking, or social withdrawal",
      "Difficulty maintaining daily routines, sleep, or self-care",
    ],
    whenToSeekHelp:
      "Early, consistent psychiatric care makes a meaningful difference. Referring providers may also fax referrals to (908) 280-2064.",
    relatedServiceIds: [] as string[],
    sortOrder: 8,
    isPublished: true,
    seoTitle: "Schizophrenia & Psychotic Disorders | Chinova Psychiatry & Wellness",
    seoDescription:
      "Steady, respectful psychiatric care for schizophrenia and psychotic disorders.",
  },
  {
    slug: "stress-grief-and-life-transitions",
    title: "Stress, Grief and Life Transitions",
    shortDescription:
      "Supportive counseling and clinical care through bereavement, caregiving, career shifts, and family stress.",
    body: `## Space to Process Change & Loss

Major life transitions, grief, and prolonged caregiving or work stress can leave you feeling untethered. Our clinicians help you process change and rebuild steadiness.`,
    signs: [
      "Prolonged grief, heaviness, or feeling stuck after a loss or major change",
      "Chronic stress affecting sleep, patience, or physical well-being",
      "Feeling overwhelmed by family, work, or caregiving responsibilities",
    ],
    whenToSeekHelp:
      "You don't have to navigate heavy transitions alone. Schedule an in-person or telehealth conversation when you're ready.",
    relatedServiceIds: [] as string[],
    sortOrder: 9,
    isPublished: true,
    seoTitle: "Stress, Grief & Life Transitions | Chinova Psychiatry & Wellness",
    seoDescription:
      "Compassionate therapy and psychiatric support for stress, grief, and life transitions.",
  },
  {
    slug: "substance-use-disorders",
    title: "Substance Use Disorders",
    shortDescription:
      "Non-judgmental, confidential outpatient evaluation and coordinated dual-diagnosis support.",
    body: `## Compassionate, Confidential Outpatient Care

Substance use often co-occurs with anxiety, depression, trauma, or stress. We offer respectful, non-stigmatizing outpatient support focused on whole-person recovery.`,
    signs: [
      "Using alcohol or substances to cope with stress, sleep, or difficult emotions",
      "Difficulty cutting back despite wanting to",
      "Substance use affecting relationships, work, or health",
    ],
    whenToSeekHelp:
      "Confidential help is available. Call (908) 280-1337 to discuss outpatient care options.",
    relatedServiceIds: [] as string[],
    sortOrder: 10,
    isPublished: true,
    seoTitle: "Substance Use Disorders | Chinova Psychiatry & Wellness",
    seoDescription:
      "Confidential, non-judgmental outpatient care for substance use disorders in Short Hills, NJ.",
  },
];

export const placeholderTeamMembers = [
  {
    slug: "ifeoma-nwafor",
    name: "Ifeoma Nwafor",
    title: "APRN · PMHNP-BC · LSW",
    bio: "Board-certified psychiatric mental health nurse practitioner and licensed social worker with more than 20 years in social work. Ifeoma combines careful medication management with an understanding of family, work and life stress.",
    specialties: [
      "Psychiatric Evaluation",
      "Medication Management",
      "Coordinated Care",
      "Telehealth Across NJ",
    ],
    photoUrl: "/images/clinician-ifeoma.jpg",
    sortOrder: 1,
    isPublished: true,
  },
  {
    slug: "licensed-clinical-social-worker",
    name: "Licensed Clinical Social Worker (LCSW)",
    title: "Individual Therapy & Coordinated Counseling",
    bio: "Our licensed therapist provides counseling alongside psychiatric care, supporting a coordinated approach to mental wellness.",
    specialties: [
      "Therapy & Counseling",
      "Coping Skills",
      "Emotional Wellness",
      "Coordinated Care",
    ],
    photoUrl: null,
    sortOrder: 2,
    isPublished: true,
  },
];

export const placeholderFaqs = [
  {
    category: "Appointments & Getting Started",
    question: "How quickly can I get an appointment?",
    answer:
      "We are accepting new patients! Call us at (908) 280-1337 or request an appointment online, and ask about availability within 7 days—in person at our Short Hills, NJ office or via telehealth.",
    sortOrder: 1,
    isPublished: true,
  },
  {
    category: "Appointments & Getting Started",
    question: "What are the three steps to get started?",
    answer:
      "1) Call to schedule at (908) 280-1337 (or request a visit through our patient portal). 2) Meet your provider within 7 days, in person or online. 3) Create your care plan together so your treatment fits your life.",
    sortOrder: 2,
    isPublished: true,
  },
  {
    category: "Appointments & Getting Started",
    question: "Where is your office located, and do you offer telehealth?",
    answer:
      "Our office is located at 51 JFK Parkway, First Floor West, Short Hills, NJ 07078. We also provide secure video telehealth visits across New Jersey.",
    sortOrder: 3,
    isPublished: true,
  },
  {
    category: "Insurance & Payment",
    question: "Which insurance plans do you accept?",
    answer:
      "We accept Medicare, NJ Medicaid, UnitedHealthcare / Optum, Oxford, AARP (UHC), Cigna, Oscar, UMR, Blue Cross Blue Shield, and Horizon. Please contact us at (908) 280-1337 to verify your specific plan before scheduling.",
    sortOrder: 4,
    isPublished: true,
  },
  {
    category: "Insurance & Payment",
    question: "Do you offer self-pay options?",
    answer:
      "Yes, self-pay options are available. Contact our office at (908) 280-1337 to review benefits, coverage, and self-pay details.",
    sortOrder: 5,
    isPublished: true,
  },
  {
    category: "Coordinated Care & Referrals",
    question: "How do psychiatric care and therapy work together at Chinova?",
    answer:
      "Chinova offers psychiatric care and therapy under one roof. Our board-certified PMHNP and licensed clinical social worker (LCSW) coordinate around your needs so medication management and counseling work together.",
    sortOrder: 6,
    isPublished: true,
  },
  {
    category: "Coordinated Care & Referrals",
    question: "How can referring providers send a referral?",
    answer:
      "Referring providers can fax referrals to (908) 280-2064 or call our main line at (908) 280-1337 for coordination.",
    sortOrder: 7,
    isPublished: true,
  },
  {
    category: "Privacy & Urgent Support",
    question: "How is my privacy protected?",
    answer:
      "Confidentiality is foundational to our practice. This website does not collect your personal or health details; scheduling happens in our secure patient portal, and clinical care is delivered in strict accordance with medical privacy standards.",
    sortOrder: 8,
    isPublished: true,
  },
  {
    category: "Privacy & Urgent Support",
    question: "What should I do if I need immediate or emergency help?",
    answer:
      "Need immediate help? Call or text 988 for crisis support. In an emergency, call 911. Chinova is an outpatient private practice and does not provide 24/7 emergency services.",
    sortOrder: 9,
    isPublished: true,
  },
];

export const placeholderArticleDrafts = [
  {
    slug: "understanding-and-managing-depression-and-anxiety",
    title: "Understanding Depression and Anxiety: Signs, Diagnosis, and Care",
    excerpt:
      "How clinicians evaluate overlapping mood and worry symptoms—plus evidence-based therapy, medication management, and daily protective habits.",
    body: `Depression and anxiety are among the most common reasons adults seek psychiatric support, and they frequently appear together. Understanding what is happening in your mind and body is the first step toward steadier ground.

### How Clinicians Evaluate & Diagnose
An accurate diagnosis begins with an unhurried psychiatric evaluation rather than a rushed checklist. At Chinova, your provider reviews:
- **Symptom duration and patterns:** How mood, worry, sleep, appetite, and concentration have shifted over weeks or months.
- **Medical contributors:** Thyroid changes, vitamin deficiencies, sleep disorders, or medications that can mimic mood or anxiety symptoms.
- **Life context:** Family, work, grief, and caregiving stressors that shape what you are carrying.

### Prevention & Daily Protective Habits
While clinical depression and anxiety disorders are not caused by a lack of willpower, daily foundations help protect emotional resilience:
- Keeping consistent wake and meal times to steady circadian and stress hormones
- Limiting late-day caffeine and alcohol, both of which heighten nighttime anxiety and fragment sleep
- Maintaining gentle movement and social connection, even in small doses

### Treatment & Long-Term Management
Most people respond best to a personalized combination of **individual therapy** (such as CBT or ACT to untangle worry cycles) and **thoughtful medication management** when clinically helpful. Regular follow-ups allow your provider to adjust care gently as your life evolves.`,
    category: "Conditions & Care",
    coverImageUrl: "/images/blog-depression-anxiety.jpg",
    publishedAt: new Date("2026-10-12T10:00:00Z"),
    isPublished: true,
    seoTitle: "Understanding Depression & Anxiety | Chinova Journal",
    seoDescription:
      "How depression and anxiety are evaluated, managed, and supported with coordinated psychiatric care and therapy.",
  },
  {
    slug: "adult-adhd-evaluation-and-daily-strategies",
    title: "Adult ADHD & Focus: Evaluation, Treatment, and Practical Management",
    excerpt:
      "Recognizing attention and executive-function patterns in adults, how comprehensive diagnosis works, and how treatment supports clarity.",
    body: `Many adults spend years blaming themselves for missed deadlines, mental exhaustion, or feeling perpetually scattered before realizing attention differences may be part of the picture.

### How Adult ADHD Is Diagnosed
Because anxiety, burnout, and sleep deprivation can all impair focus, careful differential diagnosis is essential. A thorough evaluation examines:
- **Developmental and adult history:** When focus, organization, or restlessness challenges first appeared across school, work, and home life.
- **Executive functioning:** Working memory, task initiation, time perception, and emotional regulation.
- **Co-occurring concerns:** Ruling in or out overlapping anxiety, depression, or sleep problems.

### Treatment & Practical Management
Effective ADHD care combines **personalized medication management** (when appropriate and carefully monitored) with **behavioral and organizational strategies**:
- Breaking multi-step projects into visible, 15-minute starting blocks
- Externalizing reminders rather than relying on mental strain
- Protecting sleep and nutrition so medication and focus strategies work smoothly

### Coordinated Follow-Up
With regular follow-up visits—in person in Short Hills or via telehealth across New Jersey—your provider fine-tunes your plan around your real work and family demands.`,
    category: "Conditions & Care",
    coverImageUrl: "/images/blog-adhd-focus.jpg",
    publishedAt: new Date("2026-10-20T10:00:00Z"),
    isPublished: true,
    seoTitle: "Adult ADHD Evaluation & Management | Chinova Journal",
    seoDescription:
      "How adult ADHD is assessed, diagnosed, and managed through personalized psychiatric care.",
  },
  {
    slug: "understanding-sleep-architecture-and-mood",
    title: "Sleep Problems & Mental Health: Prevention, Assessment, and Recovery",
    excerpt:
      "Why insomnia and mood reinforce one another—and how structured sleep care and daily rhythm habits restore deeper rest.",
    body: `Restorative sleep is one of the quietest yet most powerful pillars of mental health. When sleep becomes fragmented, emotional resilience narrows—and anxiety or low mood can further disrupt the night.

### Identifying What Is Disrupting Sleep
During a psychiatric evaluation for sleep problems, your clinician looks closely at:
- **Sleep onset vs. maintenance:** Trouble falling asleep often points toward heightened evening arousal or circadian delay, while early-morning waking can accompany mood shifts or stress.
- **Lifestyle & medical factors:** Caffeine timing, evening screen light, shift work, or underlying sleep apnea.

### Preventing & Managing Insomnia Naturally
- **Anchor your wake time:** Waking within the same 30-minute window daily is the strongest signal for your circadian clock.
- **Protect a 30-minute wind-down:** Dim overhead lights and step away from work messages before bed.
- **Reserve the bed for sleep:** If you are wide awake after 20 minutes, step into a dimly lit room until drowsiness returns.

### Clinical Care When Habits Aren't Enough
When chronic insomnia persists, **therapy and counseling** (including CBT-I principles) alongside **careful medication review** can help rebuild lasting sleep without relying on habit-forming shortcuts.`,
    category: "Sleep & Wellness",
    coverImageUrl: "/images/blog-sleep-restoration.jpg",
    publishedAt: new Date("2026-10-28T10:00:00Z"),
    isPublished: true,
    seoTitle: "Sleep Problems & Mental Health Recovery | Chinova Journal",
    seoDescription:
      "How sleep problems are assessed, prevented, and managed alongside mental wellness.",
  },
  {
    slug: "trauma-ptsd-and-stress-recovery-guide",
    title: "Trauma, PTSD, and Chronic Stress: How Coordinated Care Helps You Heal",
    excerpt:
      "Recognizing nervous system responses after trauma or loss, and how trauma-informed therapy and psychiatry work together safely.",
    body: `Unresolved trauma and prolonged stress can leave the nervous system stuck in high alert—long after the immediate danger has passed. Healing happens best when safety, pacing, and trust come first.

### Recognizing Trauma & Stress Responses
Trauma and PTSD do not look the same for everyone. Common signs include:
- Intrusive memories, nightmares, or sudden emotional distress around reminders
- Hypervigilance, difficulty relaxing, or feeling easily startled
- Emotional numbness, withdrawal, or exhaustion from carrying grief and transitions alone

### Trauma-Informed Evaluation & Treatment
At Chinova, you never have to share more than feels safe in a first visit. Our **coordinated care** pairs:
- **Individual counseling (LCSW):** Building grounding, nervous-system regulation, and coping skills before processing painful memories.
- **Psychiatric medication management:** Thoughtful support when sleep disruption, panic, or severe mood symptoms make daily functioning overwhelming.

### Supporting Recovery Day to Day
Predictable routines, gentle boundaries, and safe social support help signal to your body that the present moment is secure.`,
    category: "Conditions & Care",
    coverImageUrl: "/images/blog-trauma-healing.jpg",
    publishedAt: new Date("2026-11-04T10:00:00Z"),
    isPublished: true,
    seoTitle: "Trauma, PTSD & Coordinated Care | Chinova Journal",
    seoDescription:
      "How trauma and PTSD are gently evaluated and treated through coordinated psychiatric care and therapy.",
  },
  {
    slug: "coordinated-psychiatric-and-therapy-care",
    title: "Medication Management & Therapy Under One Roof: What to Expect",
    excerpt:
      "How coordinated care between your psychiatric provider and licensed therapist simplifies treatment and improves continuity.",
    body: `Too often, patients are left to coordinate between separate clinics for medication and counseling. At Chinova Psychiatry & Wellness, psychiatric care and therapy work together under one roof.

### How Coordinated Care Works
1. **Comprehensive Psychiatric Evaluation:** Meet with our board-certified PMHNP to review your symptoms, medical history, and goals.
2. **Personalized Medication Management:** When medication is helpful, options are explained clearly, started conservatively, and monitored through regular follow-ups.
3. **Individual Therapy & Counseling:** Work with our Licensed Clinical Social Worker (LCSW) to build practical coping skills, process stress, and strengthen emotional wellness.

### In-Person in Short Hills & Telehealth Across NJ
Whether you prefer visiting our Short Hills office or connecting via secure video telehealth from home, your care team stays aligned—and referring providers can coordinate seamlessly via **(908) 280-2064**.`,
    category: "Our Services",
    coverImageUrl: "/images/blog-coordinated-care.jpg",
    publishedAt: new Date("2026-11-10T10:00:00Z"),
    isPublished: true,
    seoTitle: "Coordinated Psychiatric & Therapy Care | Chinova Journal",
    seoDescription:
      "What to expect from integrated medication management and therapy under one roof at Chinova.",
  },
  {
    slug: "postpartum-mood-disorders-recognition-and-support",
    title: "Postpartum Mood Disorders: Early Signs, Prevention, and Treatment",
    excerpt:
      "Distinguishing common baby blues from postpartum depression or anxiety—and how flexible telehealth care supports new parents.",
    body: `Welcoming a baby brings profound physical, hormonal, and emotional shifts. While brief tearfulness ("baby blues") often eases within two weeks, persistent sadness, panic, or intrusive worries deserve attentive clinical care.

### Recognizing Postpartum Mood & Anxiety
Signs that warrant speaking with a psychiatric provider include:
- Persistent overwhelm, sadness, or feeling detached from yourself or your baby beyond two weeks
- Racing, intrusive "what if" fears that make it hard to rest even when your baby sleeps
- Severe irritability, guilt, or feeling unable to cope with daily care

### Protective Steps & Early Prevention
- Protecting even one uninterrupted 4- to 5-hour stretch of sleep with partner or family support
- Scheduling a proactive mental health check-in during pregnancy or early postpartum if you have a prior history of mood or anxiety shifts

### Compassionate, Accessible Treatment
Postpartum mood disorders respond very well to **individual counseling** and, when needed, **carefully selected medication**. Our **telehealth visits across New Jersey** let you receive care without packing up a newborn for a commute.`,
    category: "Conditions & Care",
    coverImageUrl: "/images/blog-postpartum-care.jpg",
    publishedAt: new Date("2026-11-15T10:00:00Z"),
    isPublished: true,
    seoTitle: "Postpartum Mood Disorders Guide | Chinova Journal",
    seoDescription:
      "Early signs, prevention, and compassionate treatment for postpartum mood and anxiety disorders.",
  },
];

export const placeholderSiteSettings = [
  {
    key: "clinic_details",
    value: {
      name: "Chinova Psychiatry & Wellness",
      tagline: "Healing Minds · Restoring Balance · Empowering Lives",
      phone: "(908) 280-1337",
      whatsapp: "(908) 280-1337",
      fax: "(908) 280-2064",
      email: "talktosupport@chinovapsychiatry.com",
      addressLine1: "51 JFK Parkway, First Floor West",
      addressLine2: "Short Hills, NJ 07078",
    },
  },
  {
    key: "opening_hours",
    value: {
      weekdays: "Accepting new patients · Appointments within 7 days",
      weekend: "In-person in Short Hills, NJ & telehealth across NJ",
    },
  },
  {
    key: "socials",
    value: {
      linkedin: "https://linkedin.com", // [PLACEHOLDER]
      instagram: "https://instagram.com", // [PLACEHOLDER]
    },
  },
  {
    key: "crisis_text",
    value: {
      lifeline: "988",
      emergency: "911",
      notice:
        "Need immediate help? Call or text 988 for crisis support. In an emergency, call 911. Chinova is an outpatient private practice.",
    },
  },
];
