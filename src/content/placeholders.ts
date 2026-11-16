/**
 * Central content dataset for Chinova Psychiatry & Wellness.
 * Used by `npm run db:seed` to populate initial database records.
 *
 * All content is warm, respectful, non-alarmist, and free of diagnostic guarantees.
 * Sample team bios and contact details can be edited anytime in /admin.
 */

export const placeholderServices = [
  {
    slug: "psychiatric-evaluation",
    title: "Comprehensive Psychiatric Evaluation",
    shortDescription:
      "An unhurried 60–90 minute initial consultation to understand your history, goals, and whole-person context.",
    body: `## Thoughtful Assessment, Never Rushed

Your first visit at Chinova is designed to feel calm and unhurried. Rather than a checklist, we take time to listen to your story, life context, sleep, physical health, and personal priorities.

### What to Expect
- A private, confidential conversation in-person or via secure video
- Careful review of medical history, previous treatments, and current stressors
- A collaborative care plan tailored to your goals—never a one-size-fits-all protocol

### After Your Evaluation
You will leave with a clear summary of our clinical impressions, practical options to consider, and space to ask every question on your mind before deciding on next steps.`,
    icon: "compass",
    imageUrl: null,
    sortOrder: 1,
    isPublished: true,
    seoTitle: "Comprehensive Psychiatric Evaluation | Chinova Psychiatry & Wellness",
    seoDescription:
      "Unhurried, confidential psychiatric evaluations in-person and online at Chinova Psychiatry & Wellness.",
  },
  {
    slug: "medication-management",
    title: "Thoughtful Medication Management",
    shortDescription:
      "Evidence-grounded prescribing with careful attention to comfort, side effects, and long-term balance.",
    body: `## Precision Prescribing & Ongoing Support

When medication is part of your care plan, we take a conservative, transparent approach—explaining options clearly and monitoring progress closely.

### Our Approach
- Clear discussion of benefits, alternatives, and potential side effects
- Regular follow-up appointments to adjust gently over time
- Coordination with your primary care physician or therapist when you consent

### Deprescribing & Second Opinions
If you are currently taking medication that no longer feels helpful or causes unwanted side effects, we also offer careful medication reviews and supported tapering plans.`,
    icon: "heart-handshake",
    imageUrl: null,
    sortOrder: 2,
    isPublished: true,
    seoTitle: "Medication Management | Chinova Psychiatry & Wellness",
    seoDescription:
      "Personalized, conservative psychiatric medication management with ongoing follow-up care.",
  },
  {
    slug: "individual-psychotherapy",
    title: "Individual Psychotherapy",
    shortDescription:
      "Supportive, structured therapy to build emotional resilience, clarity, and sustainable daily rhythms.",
    body: `## A Safe Space for Reflection & Growth

Therapy at Chinova integrates evidence-based modalities—including cognitive behavioural therapy (CBT), acceptance and commitment therapy (ACT), psychodynamic insight, and mindfulness-informed approaches—paced to your comfort.

### Focus Areas
- Navigating anxiety, low mood, grief, and life transitions
- Building practical coping tools and healthier boundaries
- Developing self-compassion without clinical jargon

### Continuity of Care
Therapy can stand alone or work seamlessly alongside psychiatric medication management under one coordinated roof.`,
    icon: "sprout",
    imageUrl: null,
    sortOrder: 3,
    isPublished: true,
    seoTitle: "Individual Psychotherapy | Chinova Psychiatry & Wellness",
    seoDescription:
      "Warm, confidential individual psychotherapy tailored to your pace and personal goals.",
  },
  {
    slug: "adolescent-care",
    title: "Adolescent & Young Adult Care",
    shortDescription:
      "Gentle, developmentally attuned psychiatric and therapeutic support for teens, university students, and families.",
    body: `## Supporting Emerging Independence

Adolescence and early adulthood bring intense academic, social, and identity transitions. We partner with young people (ages 14+) and their families with warmth, discretion, and respect.

### How We Help
- Careful evaluation of mood, anxiety, school stress, and attention differences
- Collaborative family check-ins that honour a young person's growing autonomy
- Coordination with school counsellors or university support services when helpful`,
    icon: "users",
    imageUrl: null,
    sortOrder: 4,
    isPublished: true,
    seoTitle: "Adolescent & Young Adult Care | Chinova Psychiatry & Wellness",
    seoDescription:
      "Compassionate mental health care for adolescents, young adults, and families.",
  },
  {
    slug: "integrative-wellness",
    title: "Integrative Lifestyle Medicine",
    shortDescription:
      "Whole-person support connecting nervous system regulation, nutrition, movement, and sustainable daily rhythm.",
    body: `## Supporting Mind and Body Together

Mental well-being is deeply connected to stress physiology, nutrition, movement, and daily habits. Our integrative care complements clinical treatment with practical, realistic lifestyle guidance.

### Areas We Explore
- Nervous system regulation and stress recovery practices
- Nutritional and metabolic factors that influence mood and energy
- Sustainable routines that fit real work and family life`,
    icon: "sun",
    imageUrl: null,
    sortOrder: 5,
    isPublished: true,
    seoTitle: "Integrative Lifestyle Medicine | Chinova Psychiatry & Wellness",
    seoDescription:
      "Holistic psychiatric wellness focusing on stress recovery, mind-body balance, and sustainable habits.",
  },
  {
    slug: "sleep-restoration",
    title: "Sleep Architecture Restoration",
    shortDescription:
      "Targeted, non-habit-forming strategies and clinical care for insomnia, circadian disruption, and chronic fatigue.",
    body: `## Rebuilding Restorative Sleep

Sleep is often the first pillar to suffer during prolonged stress—and one of the most powerful levers for emotional recovery.

### Our Sleep Care Includes
- Cognitive Behavioural Therapy for Insomnia (CBT-I), the gold-standard non-medication approach
- Circadian rhythm assessment for shift work, travel, or delayed sleep schedules
- Careful review of medical or medication factors affecting sleep quality`,
    icon: "moon",
    imageUrl: null,
    sortOrder: 6,
    isPublished: true,
    seoTitle: "Sleep Architecture Restoration | Chinova Psychiatry & Wellness",
    seoDescription:
      "Evidence-based care for insomnia, circadian disruption, and restorative sleep recovery.",
  },
];

export const placeholderConditions = [
  {
    slug: "anxiety-and-worry",
    title: "Anxiety & Persistent Worry",
    shortDescription:
      "Gentle, structured support when worry, tension, or overwhelm begins to interfere with rest and daily life.",
    body: `## Understanding Anxiety with Compassion

Anxiety can show up as racing thoughts, physical restlessness, panic episodes, or an exhausting sense of always being on alert. You deserve care that addresses both the mind and the nervous system.

### How Chinova Supports You
We combine calm diagnostic clarity—ruling out medical contributors like thyroid or sleep issues—with practical therapy and, when appropriate, thoughtfully paced medication options.`,
    signs: [
      "Persistent worry that feels difficult to quiet",
      "Muscle tension, restlessness, or trouble unwinding",
      "Difficulty concentrating or feeling easily fatigued",
      "Disrupted sleep or waking up already feeling on edge",
    ],
    whenToSeekHelp:
      "Consider reaching out if worry is consistently affecting your sleep, work, relationships, or sense of peace. If you are in immediate crisis, please dial 988 or contact local emergency services.",
    relatedServiceIds: [] as string[],
    sortOrder: 1,
    isPublished: true,
    seoTitle: "Anxiety Support | Chinova Psychiatry & Wellness",
    seoDescription:
      "Compassionate, personalized psychiatric and therapeutic care for anxiety and persistent worry.",
  },
  {
    slug: "depression-and-mood",
    title: "Depression & Low Mood",
    shortDescription:
      "Respectful, steady care for persistent sadness, emotional numbness, or loss of energy and interest.",
    body: `## Finding Footing Again

Low mood and depression can make even small daily tasks feel heavy. At Chinova, we work alongside you at a steady, manageable pace—without pressure or judgment.

### Our Perspective
Depression is not a personal failing. Whether it arrived gradually or after a major life change, thoughtful clinical support can help restore energy, clarity, and connection.`,
    signs: [
      "Ongoing heaviness, sadness, or emotional flatness",
      "Loss of interest in activities you usually care about",
      "Changes in sleep patterns, appetite, or energy",
      "Feelings of guilt, overwhelm, or difficulty making decisions",
    ],
    whenToSeekHelp:
      "Reaching out early can make support feel less daunting. If you ever experience thoughts of self-harm, please seek immediate help by dialing 988 or visiting the nearest emergency room.",
    relatedServiceIds: [] as string[],
    sortOrder: 2,
    isPublished: true,
    seoTitle: "Depression & Mood Care | Chinova Psychiatry & Wellness",
    seoDescription:
      "Private, individualized care for depression and mood concerns in a calm clinical setting.",
  },
  {
    slug: "adult-adhd",
    title: "Adult ADHD & Focus",
    shortDescription:
      "Clear, thorough evaluation and practical strategies for attention, executive function, and mental fatigue.",
    body: `## Clarity Beyond Labels

Many adults navigate years of chronic overwhelm, missed details, or burnout before exploring whether attention differences play a role. Our evaluations look at your full developmental and current history carefully.

### What Care Looks Like
We pair structured diagnostic assessment with executive-function coaching strategies and, if desired, carefully monitored medication options.`,
    signs: [
      "Chronic difficulty starting, prioritizing, or finishing tasks",
      "Time blindness, forgetfulness, or feeling mentally scattered",
      "Emotional overwhelm or frustration from constant masking",
      "Cycling between hyperfocus and exhaustion",
    ],
    whenToSeekHelp:
      "If focus and organization challenges are impacting your career, studies, or relationships, a comprehensive evaluation can bring helpful clarity.",
    relatedServiceIds: [] as string[],
    sortOrder: 3,
    isPublished: true,
    seoTitle: "Adult ADHD Care | Chinova Psychiatry & Wellness",
    seoDescription:
      "Thorough evaluation and tailored support for adult ADHD and executive functioning.",
  },
  {
    slug: "sleep-and-burnout",
    title: "Sleep & Burnout Recovery",
    shortDescription:
      "Restoring deep rest and emotional capacity after prolonged stress, caregiving, or professional exhaustion.",
    body: `## Restoring Your Foundation

Chronic stress and poor sleep reinforce one another. We help untangle the cycle with calm, practical clinical and lifestyle support—especially for caregivers, healthcare workers, founders, and high-responsibility professionals.`,
    signs: [
      "Trouble falling asleep, staying asleep, or waking unrefreshed",
      "Emotional exhaustion, cynicism, or feeling depleted",
      "Brain fog and heightened sensitivity to everyday stressors",
      "Difficulty disconnecting from work or responsibilities",
    ],
    whenToSeekHelp:
      "When rest no longer feels restorative for weeks at a time, speaking with a clinician can help you rebuild sustainable balance.",
    relatedServiceIds: [] as string[],
    sortOrder: 4,
    isPublished: true,
    seoTitle: "Sleep & Burnout Recovery | Chinova Psychiatry & Wellness",
    seoDescription:
      "Supportive care for insomnia, circadian disruption, and chronic burnout.",
  },
  {
    slug: "trauma-and-life-transitions",
    title: "Trauma & Life Transitions",
    shortDescription:
      "Trauma-informed, pacing-first care for processing difficult experiences, grief, relocation, or major life shifts.",
    body: `## Healing at Your Own Pace

Unresolved trauma and sudden life changes can leave the nervous system feeling stuck in survival mode. Our trauma-informed approach prioritizes safety, consent, and emotional steadiness before delving into painful memories.`,
    signs: [
      "Feeling easily startled, guarded, or emotionally detached",
      "Intrusive memories, nightmares, or avoiding certain reminders",
      "Deep grief or disorientation after loss, career change, or relocation",
      "Feeling disconnected from yourself or loved ones",
    ],
    whenToSeekHelp:
      "You do not have to carry heavy experiences alone. If past events or recent changes continue to disrupt your sense of safety or daily rhythm, we are here to help.",
    relatedServiceIds: [] as string[],
    sortOrder: 5,
    isPublished: true,
    seoTitle: "Trauma & Life Transitions | Chinova Psychiatry & Wellness",
    seoDescription:
      "Trauma-informed psychiatric and therapeutic care paced to your sense of safety.",
  },
  {
    slug: "womens-and-perinatal-mental-health",
    title: "Women's & Perinatal Mental Health",
    shortDescription:
      "Attentive support through pregnancy, postpartum adjustment, PMDD, and perimenopause mood shifts.",
    body: `## Care Across Every Chapter

Hormonal transitions—including pregnancy, postpartum recovery, premenstrual dysphoric disorder (PMDD), and perimenopause—can profoundly affect mood, sleep, and anxiety. We offer nuanced, stigma-free care tailored to your reproductive and life stage.`,
    signs: [
      "Persistent overwhelm, tearfulness, or intrusive worries during pregnancy or postpartum",
      "Predictable mood or irritability shifts tied to your menstrual cycle",
      "New-onset anxiety, brain fog, or sleep disruption during perimenopause",
      "Guilt or hesitation around asking for support while caring for others",
    ],
    whenToSeekHelp:
      "If emotional shifts around pregnancy, postpartum, or hormonal transitions feel heavier than expected, early support makes a meaningful difference for both you and your family.",
    relatedServiceIds: [] as string[],
    sortOrder: 6,
    isPublished: true,
    seoTitle: "Women's & Perinatal Mental Health | Chinova Psychiatry & Wellness",
    seoDescription:
      "Specialized, compassionate care for perinatal, postpartum, PMDD, and perimenopausal mental health.",
  },
  {
    slug: "ocd-and-intrusive-thoughts",
    title: "OCD & Intrusive Thoughts",
    shortDescription:
      "Non-judgmental, evidence-based care for unwanted intrusive thoughts, compulsive checking, or mental rituals.",
    body: `## Quietening the Cycle of Doubt

Obsessive-compulsive patterns often involve distressing, unwanted thoughts followed by exhausting mental or physical rituals to seek certainty. At Chinova, we understand how isolating this can feel—and we treat it with warmth and specialized care.`,
    signs: [
      "Unwanted, repetitive thoughts or images that cause sharp distress",
      "Feeling compelled to check, count, wash, or seek reassurance repeatedly",
      "Spending significant time each day managing mental doubt",
      "Avoiding places, objects, or responsibilities to prevent anxiety",
    ],
    whenToSeekHelp:
      "When repetitive thoughts or rituals begin stealing hours of your day or peace of mind, targeted therapy (such as ERP-informed care) and clinical support can help.",
    relatedServiceIds: [] as string[],
    sortOrder: 7,
    isPublished: true,
    seoTitle: "OCD & Intrusive Thoughts | Chinova Psychiatry & Wellness",
    seoDescription:
      "Respectful, evidence-based psychiatric and therapeutic support for OCD and intrusive thoughts.",
  },
  {
    slug: "bipolar-and-mood-stability",
    title: "Mood Stability & Bipolar Spectrum",
    shortDescription:
      "Thoughtful long-term partnership for navigating high-energy periods, depressive lows, and steady daily rhythm.",
    body: `## Steady Partnership for Long-Term Balance

Navigating mood spectrum conditions requires careful diagnostic precision, respect for your lived experience, and consistent follow-up. We work collaboratively to protect sleep, recognize early shifts, and support sustainable stability.`,
    signs: [
      "Distinct periods of unusually high energy, reduced need for sleep, or racing ideas",
      "Alternating stretches of deep exhaustion, low mood, or withdrawal",
      "Mood shifts that feel out of proportion to current circumstances",
      "Past treatments for depression that felt unhelpful or destabilizing",
    ],
    whenToSeekHelp:
      "A careful, unhurried diagnostic consultation can clarify what you have been experiencing and establish a steadier, safer path forward.",
    relatedServiceIds: [] as string[],
    sortOrder: 8,
    isPublished: true,
    seoTitle: "Mood Stability & Bipolar Care | Chinova Psychiatry & Wellness",
    seoDescription:
      "Collaborative, long-term psychiatric care for bipolar spectrum and mood stability.",
  },
];

export const placeholderTeamMembers = [
  {
    slug: "dr-amara-okafor",
    name: "Dr. Amara Okafor, MD",
    title: "Medical Director & Consultant Psychiatrist",
    bio: "Dr. Okafor brings over 12 years of experience in adult outpatient psychiatry, mood and anxiety disorders, and integrative lifestyle medicine. Known for her calm, unhurried consultations, she partners with patients to build clear, sustainable care plans.",
    specialties: [
      "Comprehensive Evaluations",
      "Anxiety & Mood Disorders",
      "Integrative Psychiatry",
      "Medication Management",
    ],
    photoUrl: null,
    sortOrder: 1,
    isPublished: true,
  },
  {
    slug: "dr-elena-rostova",
    name: "Dr. Elena Rostova, PsyD",
    title: "Lead Clinical Psychologist",
    bio: "Dr. Rostova specializes in evidence-based psychotherapy for burnout, trauma recovery, and sleep architecture restoration. Her work blends CBT, ACT, and nervous-system-informed practices in a warm, non-judgmental space.",
    specialties: [
      "Individual Psychotherapy",
      "CBT-I & Sleep Recovery",
      "Trauma-Informed Care",
      "Burnout & Transitions",
    ],
    photoUrl: null,
    sortOrder: 2,
    isPublished: true,
  },
  {
    slug: "marcus-vance-pmhnp",
    name: "Marcus Vance, MSN, PMHNP-BC",
    title: "Psychiatric Mental Health Nurse Practitioner",
    bio: "Marcus focuses on adult ADHD evaluations, young adult mental health, and thoughtful medication follow-up. Patients appreciate his practical, collaborative style and clear explanations free of clinical jargon.",
    specialties: [
      "Adult ADHD & Focus",
      "Young Adult Care",
      "Medication Follow-Up",
      "Telepsychiatry",
    ],
    photoUrl: null,
    sortOrder: 3,
    isPublished: true,
  },
  {
    slug: "nadia-chen-lmft",
    name: "Nadia Chen, LMFT",
    title: "Integrative Therapist & Family Specialist",
    bio: "Nadia supports adolescents, women navigating perinatal and hormonal transitions, and families seeking healthier communication. She brings gentle curiosity and cultural sensitivity to every session.",
    specialties: [
      "Adolescent & Family Care",
      "Perinatal Mental Health",
      "Mindfulness-Informed Therapy",
      "Grief & Transitions",
    ],
    photoUrl: null,
    sortOrder: 4,
    isPublished: true,
  },
];

export const placeholderFaqs = [
  {
    category: "Appointments & Care",
    question: "What happens during my first appointment?",
    answer:
      "Your initial consultation is an unhurried 60–90 minute conversation focused on understanding your history, current concerns, sleep, physical health, and personal goals. Together, we outline clear next steps in plain, transparent language—never a rushed checklist.",
    sortOrder: 1,
    isPublished: true,
  },
  {
    category: "Appointments & Care",
    question: "Do I need a physician referral to book an appointment?",
    answer:
      "No referral is required. You can request an initial consultation directly through our online booking form, by phone, or via WhatsApp. With your consent, we are also happy to coordinate with your primary care doctor or existing therapist.",
    sortOrder: 2,
    isPublished: true,
  },
  {
    category: "Appointments & Care",
    question: "What happens after I submit an appointment request online?",
    answer:
      "Our intake coordinator reviews your request within one business day and reaches out via your preferred contact method (phone, WhatsApp, or email) to confirm an exact time slot and share brief, confidential intake forms.",
    sortOrder: 3,
    isPublished: true,
  },
  {
    category: "Telepsychiatry & Online Visits",
    question: "Do you offer both in-person and online visits?",
    answer:
      "Yes. You can choose calm, private in-person visits at our clinic suites or secure, encrypted video telepsychiatry sessions from home—or alternate between both as your schedule requires.",
    sortOrder: 4,
    isPublished: true,
  },
  {
    category: "Telepsychiatry & Online Visits",
    question: "Are online consultations as thorough as in-person visits?",
    answer:
      "Yes. Online consultations follow the exact same 60–90 minute evaluation structure and clinical standards as in-person visits, conducted over a private, encrypted video link.",
    sortOrder: 5,
    isPublished: true,
  },
  {
    category: "Fees & Insurance",
    question: "How do fees, superbills, and insurance work?",
    answer:
      "Chinova operates as a private, out-of-network practice so your care is guided by clinical need rather than insurance time limits. We provide transparent fee schedules upfront and issue detailed superbills you can submit to your insurer for potential out-of-network reimbursement.",
    sortOrder: 6,
    isPublished: true,
  },
  {
    category: "Fees & Insurance",
    question: "What is your cancellation or rescheduling policy?",
    answer:
      "We kindly ask for at least 48 hours notice if you need to reschedule or cancel an appointment so we can offer that unhurried time to another patient.",
    sortOrder: 7,
    isPublished: true,
  },
  {
    category: "Privacy & Confidentiality",
    question: "How is my privacy protected?",
    answer:
      "Confidentiality is foundational to our practice. Our online inquiry forms collect only essential contact details, we never share or sell patient data, and clinical records are maintained in strict accordance with applicable medical privacy standards.",
    sortOrder: 8,
    isPublished: true,
  },
  {
    category: "Privacy & Confidentiality",
    question: "Will you contact my family or employer without my permission?",
    answer:
      "Never. Information is only shared with third parties when you provide explicit written consent—or in the rare legal circumstance where there is an immediate threat to safety.",
    sortOrder: 9,
    isPublished: true,
  },
  {
    category: "Urgent Support",
    question: "Is Chinova an emergency or crisis clinic?",
    answer:
      "No. Chinova is an outpatient private practice and does not provide 24/7 emergency care. If you are in immediate danger or experiencing an acute crisis, please call 911 (or your local emergency number) or dial/text 988 for the 24/7 Suicide & Crisis Lifeline.",
    sortOrder: 10,
    isPublished: true,
  },
];

export const placeholderArticleDrafts = [
  {
    slug: "understanding-sleep-architecture-and-mood",
    title: "The Role of Sleep Architecture in Emotional Resilience",
    excerpt:
      "Exploring how deep sleep and REM cycles support emotional regulation, focus, and daily steadiness—and gentle ways to protect them.",
    body: `Restorative sleep is one of the quietest yet most powerful pillars of mental health. When sleep becomes fragmented, emotional resilience often narrows—making everyday stressors feel much heavier than usual.

### Why Sleep Stages Matter
During a healthy night, your brain cycles between **slow-wave (deep) sleep**, which restores physical energy and clears metabolic waste, and **REM sleep**, which helps process emotional memories and regulate next-day mood.

### Gentle Foundations for Better Sleep
- **Anchor your wake time:** Consistent morning wake times stabilize circadian rhythms more reliably than forcing an early bedtime.
- **Create a 30-minute wind-down:** Dim overhead lights, step away from work email, and signal safety to your nervous system.
- **Seek tailored support when needed:** Persistent insomnia responds very well to structured, non-medication care such as CBT-I.`,
    category: "Integrative Wellness",
    coverImageUrl: null,
    publishedAt: new Date("2026-10-12T10:00:00Z"),
    isPublished: true,
    seoTitle: "Sleep Architecture & Emotional Resilience | Chinova Journal",
    seoDescription:
      "How deep sleep and REM cycles support emotional regulation, focus, and daily steadiness.",
  },
  {
    slug: "preparing-for-your-first-psychiatric-consultation",
    title: "A Calm Guide to Your First Psychiatric Consultation",
    excerpt:
      "Demystifying the initial intake: what we talk about, how confidentiality works, and what comes next at Chinova.",
    body: `Stepping into a first psychiatric appointment can feel vulnerable—especially if you have never spoken with a specialist before, or if past appointments felt rushed. Knowing what to expect helps make the experience calmer and more grounded.

### Before You Arrive
- **You do not need to have everything figured out.** You do not need a neat summary or clinical vocabulary—plain words about how you have been feeling are more than enough.
- **Bring your questions.** Whether you are curious about therapy, hesitant about medication, or simply want clarity on what you are experiencing, every question is welcome.

### What Happens During the Visit
We spend 60 to 90 minutes listening to your story, health background, sleep, daily stressors, and personal goals. Together, we shape a thoughtful next step at a pace that feels respectful to you.`,
    category: "Practice Insights",
    coverImageUrl: null,
    publishedAt: new Date("2026-10-20T10:00:00Z"),
    isPublished: true,
    seoTitle: "Your First Psychiatric Consultation | Chinova Journal",
    seoDescription:
      "What to expect during your first unhurried psychiatric consultation at Chinova.",
  },
  {
    slug: "gentle-boundaries-during-burnout-recovery",
    title: "Gentle Boundaries When Recovering from Burnout",
    excerpt:
      "Practical, non-perfectionist ways to protect your energy and rebuild nervous system capacity after prolonged exhaustion.",
    body: `Recovery from burnout rarely happens through willpower or a single weekend off. It often begins with small, compassionate shifts in how we pace our days and protect our attention.

### Signs Your Nervous System Needs Margin
Burnout often looks like emotional flatness, brain fog, irritability over small tasks, and feeling exhausted even after sleeping.

### Starting Small
- **Audit energy leaks:** Notice where obligations quietly exceed your current bandwidth.
- **Separate rest from earning:** Treat downtime as a clinical necessity for recovery, not a reward you only receive once every list is empty.
- **Ask for steady support:** Working with a clinician or therapist can help untangle perfectionism, workplace stress, and sleep disruption together.`,
    category: "Mind & Balance",
    coverImageUrl: null,
    publishedAt: new Date("2026-10-28T10:00:00Z"),
    isPublished: true,
    seoTitle: "Burnout Recovery & Gentle Boundaries | Chinova Journal",
    seoDescription:
      "Practical, compassionate ways to protect your energy and recover from chronic burnout.",
  },
  {
    slug: "recognizing-adult-adhd-beyond-stereotypes",
    title: "Recognizing Adult ADHD Beyond Common Stereotypes",
    excerpt:
      "Why attention differences in adults often look like chronic overwhelm, masking, and mental fatigue rather than hyperactivity.",
    body: `Many thoughtful, capable adults spend years wondering why everyday organization feels twice as exhausting for them as it seems for others.

### How Adult ADHD Often Shows Up
Instead of visible restlessness, adult attention differences frequently appear as:
- Internal restlessness or a mind that rarely shifts out of high gear
- Paralysis when facing multi-step tasks without clear structure
- Deep exhaustion from constantly compensating or "masking" at work

### Why Thorough Evaluation Matters
Anxiety, sleep deprivation, and burnout can mimic attention challenges. A careful, unhurried evaluation helps distinguish what is truly going on so support actually fits.`,
    category: "Care Guidance",
    coverImageUrl: null,
    publishedAt: new Date("2026-11-04T10:00:00Z"),
    isPublished: true,
    seoTitle: "Recognizing Adult ADHD | Chinova Journal",
    seoDescription:
      "Understanding how adult ADHD presents beyond stereotypes and why careful evaluation matters.",
  },
  {
    slug: "nervous-system-reset-between-busy-days",
    title: "Five Quiet Minutes: Simple Ways to Steady Your Nervous System",
    excerpt:
      "Evidence-informed micro-practices to help your body shift out of chronic high alert during demanding workdays.",
    body: `You do not need an hour-long meditation routine to support your nervous system. Brief, consistent signals of safety throughout the day can meaningfully lower baseline tension.

### Three Simple Practices
1. **Extended exhale breathing:** Inhale gently for 4 seconds, and exhale slowly for 6 to 8 seconds for four cycles to activate your parasympathetic response.
2. **Visual horizon shift:** Step away from screens and look toward a distant point or natural greenery for 60 seconds.
3. **Transition rituals:** Close your workday with a short walk, a glass of water, or changing clothes so your mind registers that the workday has ended.`,
    category: "Integrative Wellness",
    coverImageUrl: null,
    publishedAt: new Date("2026-11-10T10:00:00Z"),
    isPublished: true,
    seoTitle: "Steady Your Nervous System | Chinova Journal",
    seoDescription:
      "Simple, evidence-informed micro-practices to calm your nervous system during busy days.",
  },
];

export const placeholderSiteSettings = [
  {
    key: "clinic_details",
    value: {
      name: "Chinova Psychiatry & Wellness",
      tagline: "Healing Minds · Restoring Balance · Empowering Lives",
      phone: "(415) 890-4122",
      whatsapp: "+1 (415) 890-4123",
      fax: "(415) 890-4125",
      email: "care@chinovapsychiatry.example",
      addressLine1: "450 Sutter St, Suite 1800",
      addressLine2: "San Francisco, CA 94108",
    },
  },
  {
    key: "opening_hours",
    value: {
      weekdays: "Mon – Fri: 8:30 AM – 6:00 PM",
      weekend: "Weekend: By prior appointment",
    },
  },
  {
    key: "socials",
    value: {
      linkedin: "https://linkedin.com",
      instagram: "https://instagram.com",
    },
  },
  {
    key: "crisis_text",
    value: {
      lifeline: "988",
      emergency: "911",
      notice:
        "If you are in immediate danger or experiencing an acute mental health crisis, please contact your local emergency services (911 in the US) or dial/text 988 for the 24/7 Suicide & Crisis Lifeline immediately. Chinova is an outpatient private practice.",
    },
  },
];
