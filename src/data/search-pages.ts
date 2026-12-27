import { siteConfig, toAbsoluteUrl } from './site-config';

export interface SearchPage {
  slug: string;
  kind: 'condition' | 'feature' | 'comparison';
  lastReviewed: string;
  title: string;
  description: string;
  eyebrow: string;
  h1: string;
  directAnswer: string;
  summary: string[];
  whyTitle: string;
  why: string[];
  tracksTitle: string;
  tracks: string[];
  bestFor: string[];
  notFor: string[];
  trust: string;
  cta: string;
  related: Array<{ label: string; href: string }>;
  faqs: Array<{ question: string; answer: string }>;
  comparison?: {
    columns: [string, string];
    rows: Array<{ factor: string; first: string; second: string }>;
  };
}

export const trustedReferences = [
  {
    label: 'Johns Hopkins Medicine: POTS',
    href: 'https://www.hopkinsmedicine.org/health/conditions-and-diseases/postural-orthostatic-tachycardia-syndrome-pots',
  },
  {
    label: 'Dysautonomia International',
    href: 'https://dysautonomiainternational.org/',
  },
  {
    label: 'The Ehlers-Danlos Society: What is EDS?',
    href: 'https://www.ehlers-danlos.com/what-is-eds/',
  },
  {
    label: 'EDS UK: What is EDS?',
    href: 'https://ehlers-danlos.uk/who-we-are/what-is-eds-and-hsd/',
  },
  {
    label: 'CDC: Fibromyalgia',
    href: 'https://www.cdc.gov/chronic-disease/fibromyalgia/index.html',
  },
  {
    label: 'NIAMS: Fibromyalgia',
    href: 'https://www.niams.nih.gov/health-topics/fibromyalgia',
  },
  {
    label: 'CDC: Long COVID symptoms',
    href: 'https://www.cdc.gov/long-covid/signs-symptoms/index.html',
  },
  {
    label: 'NICE ME/CFS guideline',
    href: 'https://www.nice.org.uk/guidance/ng206/chapter/recommendations',
  },
] as const;

const lastReviewed = 'July 25, 2026';

const defaultFaqs = [
  {
    question: 'Does Zebra diagnose POTS, EDS, Fibromyalgia, or dysautonomia?',
    answer:
      'No. Zebra does not diagnose, treat, prevent, or cure any condition. It helps you track patient-entered history so you can prepare for care conversations.',
  },
  {
    question: 'Can I use Zebra before I am diagnosed?',
    answer:
      'Yes. Zebra can help you track flares, symptoms, notes, and appointment questions before or after a diagnosis. It is not a substitute for professional medical care.',
  },
  {
    question: 'Is Zebra available on Android?',
    answer: 'Not yet. Zebra is currently available for iPhone on the Apple App Store.',
  },
  {
    question: 'Is Zebra a fitness or wellness app?',
    answer:
      'No. Zebra is built for invisible illness tracking, brain fog, flare days, orthostatic vitals, and doctor report preparation. It is not a fitness app or streak-based wellness app.',
  },
] as const;

const commonTracks = [
  'Daily flares, severity, and notes',
  'Symptoms, triggers, notes, and appointment context',
  'Medications, salt, water, and questions to bring up',
  'Orthostatic vitals with lying, standing, and recovery observations',
  'Optional HealthKit heart-rate support for the orthostatic flow',
  'Gentle daily reminders users can control',
  'Doctor-ready PDF report export with Premium',
];

const commonRelated = [
  { label: 'POTS tracker', href: '/pots-tracker/' },
  { label: 'Orthostatic vitals test', href: '/orthostatic-vitals-test/' },
  { label: 'Flare tracker', href: '/flare-tracker/' },
  { label: 'EDS tracker', href: '/eds-tracker/' },
  { label: 'Fibromyalgia tracker', href: '/fibromyalgia-tracker/' },
  { label: 'Doctor report', href: '/doctor-report/' },
  { label: 'Zebra vs Bearable', href: '/zebra-vs-bearable/' },
  { label: 'Zebra vs Visible', href: '/zebra-vs-visible/' },
  { label: 'Best POTS tracker apps', href: '/blog/best-symptom-tracker-apps-for-pots-2026/' },
  { label: 'Invisible illness tracker', href: '/symptom-tracker-for-invisible-illness/' },
];

function withDefaults(page: SearchPage): SearchPage {
  return {
    ...page,
    lastReviewed: page.lastReviewed || lastReviewed,
    bestFor:
      page.bestFor.length > 0
        ? page.bestFor
        : [
            'You want POTS, EDS/hEDS, Fibromyalgia, dysautonomia, and overlap symptoms in one iPhone app.',
            'You are preparing for a doctor appointment and need a clearer history than memory or scattered notes.',
            'You need low-energy flare tracking with symptoms, meds, salt, water, triggers, and orthostatic vitals together.',
          ],
    notFor:
      page.notFor.length > 0
        ? page.notFor
        : [
            'You are looking for diagnosis, treatment advice, urgent care, or medication recommendations.',
            'You primarily want fitness goals, habit streaks, workouts, or a generic wellness dashboard.',
            'You need Android support today.',
          ],
    faqs: [...page.faqs, ...defaultFaqs],
    related: page.related.length > 0 ? page.related : commonRelated,
  };
}

export const searchPages: SearchPage[] = [
  withDefaults({
    slug: 'appointment-prep-checklist',
    kind: 'feature',
    lastReviewed: 'September 1, 2026',
    title: 'Symptom Tracker for Doctor Appointments | Zebra',
    description:
      'Prepare for a doctor appointment with a short symptom history: flares, changes, medications, daily impact, questions, and a doctor-ready report.',
    eyebrow: 'Appointment prep checklist',
    h1: 'Organize your symptom history before a doctor appointment.',
    directAnswer:
      'Before a doctor appointment, use Zebra to organize what changed, which symptoms or flares mattered, how daily life was affected, what medications or routines changed, and the questions you want to ask.',
    summary: [
      'Appointment preparation is often a memory problem: searching Notes, screenshots, portals, and other apps while trying to remember which flare was worse and what you meant to ask.',
      'This is a practical way to prepare a recent, reviewable history for an appointment. It supports invisible illness, POTS, EDS/hEDS, Fibromyalgia, dysautonomia, and overlapping symptoms without turning preparation into a diagnostic checklist.',
    ],
    whyTitle: 'Why a focused history is easier to use in the room',
    why: [
      'A short recent record is easier to review than a perfect month-long reconstruction.',
      'Changes, flares, medications, relevant context, and functional impact are more useful when they stay connected.',
      'A small checklist still works when brain fog, pain, dizziness, or fatigue makes detailed tracking unrealistic.',
    ],
    tracksTitle: 'What to organize before the visit',
    tracks: [
      'Recent flares: severity, daily impact, and what changed',
      'Top symptoms: the few symptoms you most need to explain',
      'Medication changes: timing, dose notes, side effects, and questions',
      'Salt and water context when relevant to your care plan',
      'Orthostatic vitals: lying, standing, and recovery observations if relevant',
      'Functional impact: standing, work, school, errands, sleep, and recovery',
      'Questions for the room so stress or brain fog does not erase them',
    ],
    bestFor: [
      'People preparing for a specialist, cardiology, primary care, pain, rheumatology, or follow-up appointment.',
      'People in diagnostic limbo who need to explain what is happening without pretending they already know why.',
      'People who missed days and still want a useful recent summary instead of giving up on tracking.',
    ],
    notFor: [
      'People looking for a diagnostic checklist, treatment plan, medication advice, or urgent medical guidance.',
      'People who need a clinician-directed test instead of an organizing aid.',
      'People who need Android support today.',
    ],
    trust:
      'This checklist helps organize patient-entered history for care conversations. It does not diagnose, treat, interpret symptoms, or promise what a clinician will conclude.',
    cta: 'Download Zebra and prepare your history',
    related: [
      { label: 'Doctor report', href: '/doctor-report/' },
      { label: 'Sample doctor report PDF', href: '/sample-doctor-report.pdf' },
      { label: 'What to track before a specialist appointment', href: '/blog/what-to-track-before-a-specialist-appointment/' },
      { label: 'POTS cardiology appointment prep', href: '/blog/what-to-bring-to-a-pots-cardiology-appointment/' },
      { label: 'How to track functional impact', href: '/blog/how-to-track-functional-impact-for-a-doctor-appointment/' },
      { label: 'Zebra vs Notes', href: '/zebra-vs-apple-notes/' },
    ],
    faqs: [
      {
        question: 'Can I use this checklist before I am diagnosed?',
        answer:
          'Yes. The checklist is useful before or after diagnosis because it tracks what happened, not what caused it. Zebra does not diagnose or replace medical care.',
      },
      {
        question: 'What if I missed most of the week?',
        answer:
          'Missed days are normal with chronic illness. Start with today, add the flare or medication note you remember, and use the report as a clearer recent record rather than a perfect archive.',
      },
      {
        question: 'Will a checklist make my doctor believe me?',
        answer:
          'No checklist can guarantee how a clinician responds. A clearer history can reduce memory pressure and make the conversation easier to review than scattered notes.',
      },
      {
        question: 'What should POTS or dysautonomia patients track before cardiology?',
        answer:
          'Commonly useful context includes upright symptoms, orthostatic observations, salt and water context, medication changes, flares, and questions for the visit. Ask your care team what they specifically want you to track.',
      },
      {
        question: 'What should EDS or Fibromyalgia patients track before an appointment?',
        answer:
          'Start with pain or flare changes, fatigue, brain fog, instability or function changes, medications, notes, and the daily impact you want the clinician to understand.',
      },
    ],
  }),
  withDefaults({
    slug: 'pots-tracker',
    kind: 'condition',
    lastReviewed: 'September 1, 2026',
    title: 'POTS Symptom Tracker App for iPhone | Zebra',
    description:
      'Track POTS symptoms, flares, orthostatic vitals, salt, water, medications, and appointment notes in one iPhone app.',
    eyebrow: 'POTS tracker',
    h1: 'POTS symptom tracker app for flares, vitals, and appointment prep.',
    directAnswer:
      'Zebra is an iPhone POTS symptom tracker for people who need symptoms, salt, water, medications, orthostatic vitals, and flare notes in one place before a cardiology or specialist appointment.',
    summary: [
      'POTS symptoms often connect to upright posture, heart-rate changes, fatigue, dizziness, palpitations, and brain fog. Zebra keeps that context together instead of splitting symptoms, vitals, and notes across different apps.',
      'Use Zebra to track what happened, when it happened, and what you want to bring up before the appointment: daily check-in → history → patterns → doctor-ready report.',
    ],
    whyTitle: 'Why POTS tracking needs more than a blank note',
    why: [
      'Orthostatic symptoms can change with standing, heat, illness, skipped fluids, medication changes, and daily context.',
      'A structured tracker reduces the memory load when brain fog makes it hard to explain the last month.',
      'Keeping salt, water, medications, symptoms, and orthostatic vitals together makes the report easier to review.',
    ],
    tracksTitle: 'What Zebra helps you track for POTS',
    tracks: commonTracks,
    bestFor: [],
    notFor: [],
    trust:
      'Talk with a clinician before changing salt, fluids, medications, compression, or activity. Zebra helps organize your history; it does not interpret symptoms or provide medical advice.',
    cta: 'Get Zebra for iPhone',
    related: [
      { label: 'Orthostatic vitals tracker', href: '/orthostatic-vitals-test/' },
      { label: 'Doctor-ready symptom report', href: '/doctor-report/' },
      { label: 'Flare tracker', href: '/flare-tracker/' },
      { label: 'How to track POTS symptoms', href: '/blog/how-to-track-pots-symptoms-and-orthostatic-changes/' },
    ],
    faqs: [
      {
        question: 'Can Zebra track orthostatic vitals for POTS?',
        answer:
          'Yes. Zebra includes a guided lying, standing, and recovery orthostatic vitals flow so those observations stay connected to symptoms and daily context.',
      },
      {
        question: 'Can Zebra help before a POTS cardiology appointment?',
        answer:
          'Yes. Zebra helps organize recent flares, symptoms, medications, salt, water, orthostatic vitals, and notes into a doctor-ready report you can review before the visit.',
      },
      {
        question: 'What can I track with a POTS symptom tracker?',
        answer:
          'You can track symptoms, flare severity, medications, salt, water, notes, and patient-entered orthostatic observations, then review the history before an appointment.',
      },
    ],
  }),
  withDefaults({
    slug: 'eds-tracker',
    kind: 'condition',
    lastReviewed: 'September 1, 2026',
    title: 'EDS Symptom Tracker App for iPhone | Zebra',
    description:
      'Track EDS and hEDS symptoms, flares, instability, fatigue, medications, notes, and appointment history in one iPhone app.',
    eyebrow: 'EDS / hEDS tracker',
    h1: 'EDS symptom tracker for Ehlers-Danlos history and appointment prep.',
    directAnswer:
      'Zebra is an iPhone EDS and hEDS symptom tracker for keeping pain, fatigue, instability, dysautonomia overlap, flares, medications, and notes in one patient-entered history.',
    summary: [
      'EDS and HSD histories can include symptoms across many body systems, while the most important changes may be difficult to explain from memory. Zebra gives those entries one place to land.',
      'The goal is not to prove a diagnosis or interpret symptoms. It is to reduce appointment memory work and keep a clearer record of what you experienced.',
    ],
    whyTitle: 'Why EDS symptom tracking needs context',
    why: [
      'Pain, fatigue, dizziness, palpitations, digestive symptoms, mobility limits, and brain fog are harder to review when they are split across apps.',
      'Keeping changes, flares, function, and questions together creates a more useful recent history for an appointment.',
      'Zebra is built around invisible illness and specialist preparation, not exercise goals or wellness streaks.',
    ],
    tracksTitle: 'What Zebra helps track for EDS and hEDS',
    tracks: [
      'Pain, fatigue, dizziness, palpitations, brain fog, and other selected symptoms',
      'Flares, severity, notes, triggers, and functional impact',
      'Instability or mobility changes in the context of your day',
      'Medications, salt, water, and questions to bring to care conversations',
      'Orthostatic vitals with lying, standing, and recovery observations when relevant',
      'A doctor-ready PDF report from the history you entered with Premium',
    ],
    bestFor: [
      'People who want an EDS or hEDS symptom diary that also keeps dysautonomia overlap in view.',
      'People preparing for an EDS, rheumatology, pain, or other specialist appointment.',
      'People who need a low-energy way to preserve symptom history without building a custom medical database.',
    ],
    notFor: [
      'People looking for EDS diagnosis, subtype assessment, treatment advice, or medical interpretation.',
      'People who want fitness goals, mobility challenges, or wellness streaks.',
      'People who need Android support today.',
    ],
    trust:
      'EDS and HSD care decisions belong with qualified healthcare professionals. Zebra helps you track what you experience and prepare questions for care conversations.',
    cta: 'Start tracking EDS symptoms',
    related: [
      { label: 'Flare tracker', href: '/flare-tracker/' },
      { label: 'Doctor-ready symptom report', href: '/doctor-report/' },
      { label: 'Appointment prep checklist', href: '/appointment-prep-checklist/' },
      { label: 'Track EDS and dysautonomia overlap', href: '/blog/how-to-track-eds-symptoms-when-they-overlap-with-dysautonomia/' },
      { label: 'What to track before an EDS specialist appointment', href: '/blog/what-to-track-before-an-eds-specialist-appointment/' },
    ],
    faqs: [
      {
        question: 'Can Zebra track EDS and dysautonomia overlap?',
        answer:
          'Yes. Zebra keeps pain, fatigue, orthostatic symptoms, medications, triggers, notes, and appointment context in one timeline so overlap is easier to review.',
      },
      {
        question: 'Is Zebra only for hypermobile EDS?',
        answer:
          'No. Zebra is not subtype-specific or diagnostic. It is a tracker for patient-entered symptoms, flares, context, and appointment preparation.',
      },
      {
        question: 'What can I track with an EDS symptom tracker?',
        answer:
          'You can track patient-entered symptoms, flares, severity, notes, functional impact, medications, triggers, orthostatic observations, and appointment questions in one history.',
      },
    ],
  }),
  withDefaults({
    slug: 'fibromyalgia-tracker',
    kind: 'condition',
    lastReviewed: 'September 1, 2026',
    title: 'Fibromyalgia Symptom Tracker App for iPhone | Zebra',
    description:
      'Track fibromyalgia symptoms, flares, pain, fatigue, brain fog, medications, triggers, and appointment notes in one iPhone app.',
    eyebrow: 'Fibromyalgia tracker',
    h1: 'Fibromyalgia symptom tracker for flares, pain, fatigue, and brain fog.',
    directAnswer:
      'Zebra is an iPhone fibromyalgia symptom tracker for keeping flares, pain, fatigue, brain fog, medications, triggers, functional impact, and appointment notes in one history.',
    summary: [
      'Fibromyalgia symptom history can be difficult to summarize when pain, fatigue, sleep problems, and brain fog change together. Zebra keeps those changes in one dated record for review.',
      'On a hard day, one quick check-in is enough. Add context later if you have the energy, then use the history to prepare questions for an appointment.',
    ],
    whyTitle: 'Why a low-energy fibromyalgia tracker matters',
    why: [
      'Flares are easy to notice in the moment and hard to summarize weeks later.',
      'Pain, fatigue, brain fog, medications, daily impact, and notes are more useful when they stay connected.',
      'A doctor-ready report can reduce the need to rebuild recent history from perfect recall.',
    ],
    tracksTitle: 'What Zebra helps track for fibromyalgia',
    tracks: commonTracks,
    bestFor: [
      'People who want a fibromyalgia symptom diary that remains usable during a flare or brain-fog day.',
      'People who want pain, fatigue, brain fog, function, and medication context in one dated history.',
      'People preparing a clearer recent summary for a primary care, pain, rheumatology, or follow-up appointment.',
    ],
    notFor: [
      'People looking for a diagnosis, treatment recommendation, medication advice, or symptom interpretation.',
      'People who want a fitness score, activity challenge, or streak-based wellness app.',
      'People who need Android support today.',
    ],
    trust:
      'Zebra does not interpret pain or recommend treatment. Talk with a healthcare professional about diagnosis, medication, therapy, concerning symptoms, and care decisions.',
    cta: 'Track fibromyalgia flares',
    related: [
      { label: 'Flare tracker', href: '/flare-tracker/' },
      { label: 'Doctor-ready symptom report', href: '/doctor-report/' },
      { label: 'Appointment prep checklist', href: '/appointment-prep-checklist/' },
      { label: 'What to log during a fibromyalgia flare', href: '/blog/fibromyalgia-flare-tracker-what-to-log/' },
    ],
    faqs: [
      {
        question: 'Can Zebra track fibro fog?',
        answer:
          'Yes. Zebra is built for brain fog and low-energy days, with short check-ins and doctor reports that reduce memory work before appointments.',
      },
      {
        question: 'Can I note sleep problems beside pain and fatigue?',
        answer:
          'Yes. Zebra can keep symptoms, flare severity, sleep-related notes, medications, triggers, and appointment context in one timeline. It is not a dedicated sleep tracker.',
      },
      {
        question: 'What can I track with a fibromyalgia symptom tracker?',
        answer:
          'You can track patient-entered symptoms, flare severity, pain, fatigue, brain fog, sleep-related notes, medications, triggers, functional impact, and appointment questions.',
      },
    ],
  }),
  withDefaults({
    slug: 'orthostatic-vitals-test',
    kind: 'feature',
    lastReviewed: 'September 1, 2026',
    title: 'Orthostatic Vitals Tracker for iPhone | Zebra',
    description:
      'Use Zebra to track lying, standing, and recovery orthostatic vitals beside symptoms, flares, salt, water, medications, and doctor reports.',
    eyebrow: 'Orthostatic vitals',
    h1: 'Track orthostatic vitals with symptoms, heart rate, and daily context.',
    directAnswer:
      'Zebra records patient-entered orthostatic vitals in a guided lying, standing, and recovery flow, then keeps those observations beside symptoms, medications, salt, water, flares, and notes.',
    summary: [
      'Orthostatic testing is often used in POTS and orthostatic intolerance evaluation, but numbers alone can lose the surrounding context.',
      'Zebra keeps the position-based observations with the rest of the timeline so they are easier to review before a clinician visit: lie down → record → stand and recover as supported by the product → save → review in history or report.',
    ],
    whyTitle: 'Why orthostatic vitals need daily context',
    why: [
      'Standing symptoms, heart-rate changes, hydration, salt, medications, heat, and illness can all be relevant context to discuss with a clinician.',
      'Keeping the test inside the same app as symptoms reduces the need to reconcile screenshots and notes.',
      'The report can include orthostatic observations alongside flares and daily context.',
    ],
    tracksTitle: 'What the Zebra orthostatic flow helps preserve',
    tracks: ['Lying observations', 'Standing observations', 'Recovery observations', ...commonTracks.slice(1)],
    bestFor: [
      'People who want a guided place to record lying, standing, and recovery observations.',
      'People who want orthostatic vitals connected to symptoms, meds, salt, water, triggers, and notes.',
      'People preparing for a cardiology or specialist visit who do not want vitals stuck in screenshots.',
    ],
    notFor: [
      'People looking for Zebra to diagnose POTS or interpret whether a test result is normal.',
      'People who need clinician-directed testing, emergency care, or treatment advice.',
      'People who need Android support today.',
    ],
    trust:
      'Zebra tracks observations you enter. It does not diagnose POTS, determine whether a test is normal, or replace clinician-directed testing.',
    cta: 'Track orthostatic vitals',
    related: [
      { label: 'POTS symptom tracker', href: '/pots-tracker/' },
      { label: 'Doctor-ready symptom report', href: '/doctor-report/' },
      { label: 'Track POTS symptoms and orthostatic changes', href: '/blog/how-to-track-pots-symptoms-and-orthostatic-changes/' },
      { label: 'POTS home test notes', href: '/blog/pots-home-test-notes-heart-rate-blood-pressure/' },
    ],
    faqs: [
      {
        question: 'Does Zebra run a medical test?',
        answer:
          'No. Zebra provides a guided tracking flow for patient-entered orthostatic observations. A clinician decides what testing means.',
      },
      {
        question: 'Can orthostatic vitals appear in the doctor report?',
        answer:
          'Yes. Zebra can include orthostatic vitals history in the doctor-ready report with symptoms and daily context.',
      },
      {
        question: 'Does Zebra diagnose POTS from orthostatic vitals?',
        answer:
          'No. Zebra records patient-entered observations. It does not diagnose POTS, determine whether a result is normal, or interpret measurements as a clinician.',
      },
      {
        question: 'What if I feel unwell during the test?',
        answer:
          'You can stop the test at any time. The app asks you to stop if you feel faint, unwell, or unsafe. Any observations you already entered can still be saved.',
      },
    ],
  }),
  withDefaults({
    slug: 'doctor-report',
    kind: 'feature',
    lastReviewed: 'November 22, 2026',
    title: 'Doctor Report App: 30-Day Symptom Summary PDF | Zebra',
    description:
      'What is in Zebra’s doctor report: a 30-day summary of flares, symptoms that changed, triggers, the standing heart-rate test, medications and your questions, as a 3-page PDF.',
    eyebrow: 'Doctor report',
    h1: 'A 30-day doctor report from what you tracked.',
    directAnswer:
      'Zebra’s doctor report is a PDF of your last 30 days: a short clinical summary, flare averages against the 30 days before, the symptoms that became more or less frequent, your most-noted triggers, your lying-to-standing test results, medications, recent notes and the questions you marked for your next visit. Exporting and sharing it is part of Premium.',
    summary: [
      'Doctors often have a few minutes and no time to read a diary. The report puts the changes first, so the conversation can start with what is different, then has the day-by-day detail on the last page if they want it.',
      'Everything in it is what you entered. Zebra does not interpret it, and days you did not log are not counted as symptom-free.',
    ],
    whyTitle: 'What is in the report, page by page',
    why: [
      'Page 1. Clinical summary: up to seven short points, such as the symptoms that became more frequent, your most-noted trigger and any medication changes. Appointment snapshot: days logged, average and highest flare (with the change from the previous 30 days), high-symptom days, salt and water if you logged them, and your latest standing heart-rate rise. Biggest changes: up to eight symptoms marked more frequent, less frequent or no clear change, by share of check-ins.',
      'Page 2. Most-noted context (triggers), functional changes, your latest standing test, treatment (medication changes, how you responded, medications taken and other supports you noted), your three most recent notes, the questions you marked to raise at your visit (your Top 3 first), and a safety section.',
      'Page 3. Your last five standing tests, with lying, standing and recovery heart rate and blood pressure and the rise from lying to standing, then a daily history table: date, flare, function, water, salt, symptoms, triggers, medications, response and notes.',
    ],
    tracksTitle: 'Where the report gets its information',
    tracks: commonTracks,
    bestFor: [
      'People with POTS, EDS or Fibromyalgia who want to show a doctor what changed over the last month without rebuilding it from memory.',
      'People who want their standing heart-rate tests and symptoms in the same document.',
      'People who want their own questions printed in the report, so they do not forget them in the room.',
    ],
    notFor: [
      'Anyone looking for a diagnosis or an interpretation of their readings. The report shows what you entered; your clinician decides what it means.',
      'A report longer than 30 days. The PDF always covers the last 30 days and compares them with the 30 before.',
      'Android users. Zebra is iPhone only.',
    ],
    trust:
      'A report can make an appointment easier to start. It cannot guarantee being believed, a diagnosis or any treatment.',
    cta: 'Create your first doctor report',
    related: [
      { label: 'What is a doctor-ready symptom report?', href: '/blog/what-is-a-doctor-ready-symptom-report/' },
      { label: 'Appointment prep checklist', href: '/appointment-prep-checklist/' },
      { label: 'Orthostatic vitals test', href: '/orthostatic-vitals-test/' },
      { label: 'Flare tracker', href: '/flare-tracker/' },
    ],
    faqs: [
      {
        question: 'How long a period does the report cover?',
        answer:
          'The last 30 days, compared with the 30 days before them. Premium also lets you look back further inside the app, but the PDF is always a 30-day report.',
      },
      {
        question: 'Is the doctor report free?',
        answer:
          'You can see the summary in the app for free. Exporting or sharing the PDF is part of Premium ($4.99 a month or $39.99 a year with a 7-day free trial, or $59.99 once).',
      },
      {
        question: 'Can I choose what goes in it?',
        answer:
          'Yes, with Premium. You can turn optional sections such as triggers, functional changes and treatment on or off before you export.',
      },
      {
        question: 'Does the report include my questions for the doctor?',
        answer:
          'Yes. Items you add to “Raise at my next visit” appear as questions for the appointment, with the three you marked as Top 3 first.',
      },
    ],
  }),
  withDefaults({
    slug: 'flare-tracker',
    kind: 'feature',
    lastReviewed: 'September 1, 2026',
    title: 'Flare Tracker App for Chronic Illness | Zebra',
    description:
      'Track chronic illness flares, severity, symptoms, triggers, medications, and notes with a one-tap check-in, then create a doctor-ready report.',
    eyebrow: 'Flare tracker',
    h1: 'A flare tracker for symptoms, triggers, and hard days.',
    directAnswer:
      'Zebra is an iPhone flare tracker that helps people quickly track severity, symptoms, medications, triggers, and notes, then use that history for a doctor report.',
    summary: [
      'A flare tracker only works if it is usable during the flare. Zebra keeps the check-in short so a dizzy, exhausted, foggy, or painful day can still be captured.',
      'Later, those short check-ins become a clearer timeline for appointments.',
    ],
    whyTitle: 'Why flare tracking fails on hard days',
    why: [
      'Blank notes ask you to decide what matters while you are already low on energy.',
      'Long forms create guilt when symptoms are worst.',
      'Zebra lets one quick check-in be enough, then organizes the history for later.',
    ],
    tracksTitle: 'What Zebra helps track during a flare',
    tracks: commonTracks,
    bestFor: [],
    notFor: [],
    trust:
      'Zebra is not an emergency tool. Seek urgent care or emergency services for concerning, severe, or rapidly worsening symptoms.',
    cta: 'Start tracking flares',
    related: [
      { label: 'POTS symptom tracker', href: '/pots-tracker/' },
      { label: 'Doctor-ready symptom report', href: '/doctor-report/' },
      { label: 'Fibromyalgia tracker', href: '/fibromyalgia-tracker/' },
      { label: 'Track medication changes during a flare', href: '/blog/how-to-track-medication-changes-during-a-flare/' },
    ],
    faqs: [
      {
        question: 'Can I track only one thing on a bad day?',
        answer:
          'Yes. Zebra is designed so one quick check-in can still preserve the day without requiring a full diary.',
      },
      {
        question: 'Can flare history help with appointments?',
        answer:
          'Yes. Flare history can make it easier to review what changed, what repeated, and what questions you want to bring to a clinician.',
      },
      {
        question: 'What can I record during a flare?',
        answer:
          'You can record severity, symptoms, triggers or surrounding context, medications, function changes, and notes, then review the history later.',
      },
      {
        question: 'Does Zebra predict flares?',
        answer:
          'No. Zebra records and organizes the history you enter. It does not predict, detect, diagnose, or interpret flares.',
      },
    ],
  }),
  withDefaults({
    slug: 'symptom-tracker-for-invisible-illness',
    kind: 'feature',
    lastReviewed,
    title: 'Symptom Tracker for Invisible Illness | Zebra',
    description:
      'Zebra is an iPhone symptom tracker for invisible illness, brain fog, flare days, orthostatic vitals, and doctor-ready reports.',
    eyebrow: 'Invisible illness tracker',
    h1: 'A symptom tracker for invisible illness that does not feel like homework.',
    directAnswer:
      'Zebra is an iPhone symptom tracker for invisible illness, built for people who need low-energy tracking, brain fog support, flare history, orthostatic vitals, and a doctor-ready report.',
    summary: [
      'Invisible illness can make the hardest part of care feel like proving what happened when nobody else saw it.',
      'Zebra helps you track your own history calmly and bring clearer proof to the appointment without turning your body into a wellness project.',
    ],
    whyTitle: 'Why invisible illness tracking needs to feel different',
    why: [
      'Symptoms may not be visible during the visit, even when they affected your whole month.',
      'Brain fog can make recall unreliable at the exact moment you need clarity.',
      'A tracker built for flare days should save taps, decisions, typing, time, and energy.',
    ],
    tracksTitle: 'What Zebra keeps in one place',
    tracks: commonTracks,
    bestFor: [],
    notFor: [],
    trust:
      'Zebra supports self-organization and care conversations. It is not a diagnostic tool, treatment plan, or replacement for medical advice.',
    cta: 'Download Zebra',
    related: [],
    faqs: [
      {
        question: 'Can Zebra help if my symptoms are invisible during the appointment?',
        answer:
          'Zebra can help you bring a clearer patient-entered history of what happened between appointments, but it cannot control how any clinician will respond.',
      },
      {
        question: 'Is Zebra built for brain fog?',
        answer:
          'Yes. Zebra uses short, structured check-ins and report summaries so you do not have to rebuild everything from memory.',
      },
    ],
  }),
  withDefaults({
    slug: 'zebra-vs-bearable',
    kind: 'comparison',
    lastReviewed: 'November 22, 2026',
    title: 'Zebra vs Bearable for POTS, EDS & Fibromyalgia (2026)',
    description:
      'Zebra vs Bearable, checked November 2026: platforms, price, custom tracking, a guided standing heart-rate test, doctor reports and where your data is stored.',
    eyebrow: 'Comparison',
    h1: 'Zebra vs Bearable: which fits POTS, EDS and Fibromyalgia?',
    directAnswer:
      'Bearable lets you build your own tracker (any symptom, mood or factor) and looks for correlations, on iPhone and Android. Zebra is iPhone-only, uses a set list built for POTS, EDS and Fibromyalgia, adds a guided lying-to-standing heart-rate test, and turns your history into a PDF doctor report. If you want to customise everything, Bearable fits better. If you want less setup and something to hand your doctor, Zebra does.',
    summary: [
      'Bearable facts below come from bearable.app and its US App Store listing, read on November 22, 2026. Prices and features change, so check before you buy.',
    ],
    whyTitle: 'The real differences',
    why: [
      'Platforms: Bearable runs on iPhone and Android, and on Apple silicon Macs. Zebra is iPhone only.',
      'Setup: Bearable lets you add unlimited custom symptoms, moods and factors on the free plan. Zebra uses a set list of POTS, EDS and Fibromyalgia symptoms, so there is less to set up and less to decide on a bad day.',
      'Standing test: Zebra has a guided lying, standing and recovery test that records heart rate and blood pressure at each stage. We did not find a guided standing test on Bearable’s site or App Store listing. You can still log heart rate and blood pressure there as measurements.',
      'Patterns: Bearable’s paid plan adds correlation reports and experiments. Zebra’s Premium compares periods and keeps insight history, without trying to tell you what causes what.',
      'Doctor report: Zebra’s Premium exports a PDF report built for an appointment. Bearable offers exports (its changelog mentions CSV) and timeline views; we did not find a PDF doctor report described.',
      'Data: Zebra has no account and no health-data server; entries stay on your iPhone and your own iCloud. Bearable says health data is encrypted and backed up on its servers.',
    ],
    tracksTitle: 'What Zebra tracks',
    tracks: commonTracks,
    bestFor: [
      'Choose Zebra if you have POTS, EDS or Fibromyalgia and want a set list instead of building your own tracker.',
      'Choose Zebra if you want to record a lying-to-standing heart-rate test with symptoms at each stage.',
      'Choose Zebra if you want a PDF report to bring to an appointment and no account.',
    ],
    notFor: [
      'Choose Bearable if you use Android.',
      'Choose Bearable if you want to track anything you like, including mood, and look for correlations.',
      'Choose Bearable if price matters most: its FAQ lists $34.99 for Premium; Zebra Premium is $39.99 a year, $4.99 a month or $59.99 once.',
    ],
    trust:
      'Neither app diagnoses anything. This comparison describes features, not medical value. Bearable facts were read from its public pages on November 22, 2026, and may have changed since.',
    cta: 'Try Zebra for appointment prep',
    related: [
      { label: 'Zebra vs Bearable for POTS tracking (guide)', href: '/blog/zebra-vs-bearable-for-pots-tracking/' },
      { label: 'Orthostatic vitals test', href: '/orthostatic-vitals-test/' },
      { label: 'Doctor report', href: '/doctor-report/' },
      { label: 'Best symptom tracker apps for POTS', href: '/blog/best-symptom-tracker-apps-for-pots-2026/' },
    ],
    faqs: [
      {
        question: 'Is Bearable or Zebra better for POTS?',
        answer:
          'It depends on what you need. Zebra has a guided lying-to-standing heart-rate test and a PDF doctor report, and needs little setup. Bearable is more flexible, works on Android, and looks for correlations across anything you track.',
      },
      {
        question: 'Does Bearable have a standing heart-rate test?',
        answer:
          'We did not find one on Bearable’s website or App Store listing (checked November 22, 2026). You can log heart rate and blood pressure as health measurements, and it syncs heart rate from Apple Health.',
      },
      {
        question: 'Which is cheaper?',
        answer:
          'Bearable’s FAQ lists Premium at $34.99 and says it is often discounted. Zebra Premium is $39.99 a year or $4.99 a month with a 7-day free trial, or $59.99 once. Both have free plans. Zebra’s free plan keeps every entry and exports them as CSV; Premium adds the 90-day and 6-month views and the PDF report.',
      },
      {
        question: 'Should I switch if Bearable already works for me?',
        answer:
          'No need. If Bearable fits your routine, keep it. Zebra is for people who want less setup, a standing test and a report for their doctor.',
      },
    ],
    comparison: {
      columns: ['Bearable', 'Zebra'],
      rows: [
        { factor: 'Platforms', first: 'iPhone, Android (also Apple silicon Mac)', second: 'iPhone only' },
        { factor: 'What you track', first: 'Unlimited custom symptoms, moods, factors', second: 'Set list for POTS, EDS, Fibromyalgia, plus salt, water, meds, triggers' },
        { factor: 'Guided standing test', first: 'Not found', second: 'Lying, standing, recovery with HR and BP' },
        { factor: 'Patterns', first: 'Correlation reports and experiments (paid)', second: 'Period comparison and insight history (Premium)' },
        { factor: 'Doctor report', first: 'Data exports; PDF report not described', second: 'PDF doctor report (Premium)' },
        { factor: 'Account and storage', first: 'Backed up on Bearable’s servers', second: 'No account; your iPhone and your iCloud' },
        { factor: 'Paid price (US)', first: '$34.99 per its FAQ', second: '$4.99/month, $39.99/year, $59.99 once' },
      ],
    },
  }),
  withDefaults({
    slug: 'zebra-vs-visible',
    kind: 'comparison',
    lastReviewed,
    title: 'Zebra vs Visible for Chronic Illness Tracking',
    description:
      'Compare Zebra vs Visible for POTS, EDS, Fibromyalgia, pacing, flare tracking, orthostatic vitals, and doctor appointment reports.',
    eyebrow: 'Comparison',
    h1: 'Zebra vs Visible: pacing support or appointment-ready symptom tracking?',
    directAnswer:
      'Visible is known for pacing support, especially in energy-limiting illness. Zebra is built for symptom tracking, POTS/EDS/Fibromyalgia overlap, orthostatic vitals, flare context, and doctor reports.',
    summary: [
      'Both tools can matter to chronic illness users, but they solve different jobs. Zebra is for keeping the record you want before an appointment.',
    ],
    whyTitle: 'The real decision',
    why: [
      'Do you need pacing support, or do you need a symptom history and report?',
      'Do you need POTS, EDS, Fibromyalgia, salt, water, medication, and orthostatic context in one app?',
      'Do you want a report that helps you prepare for a clinician visit?',
    ],
    tracksTitle: 'Where Zebra is strongest',
    tracks: commonTracks,
    bestFor: [
      'Choose Zebra if you need symptom tracking, orthostatic context, medications, salt, water, and appointment reports in one place.',
      'Choose Zebra if your next job is preparing a clearer history for a doctor visit.',
      'Choose Zebra if you want an iPhone app without separate Zebra hardware.',
    ],
    notFor: [
      'Visible may be a better fit if your primary need is pacing support for energy-limiting illness.',
      'Visible may be a better fit if you specifically want a pacing-first workflow rather than appointment-prep tracking.',
      'Zebra is not a pacing coach, diagnosis tool, or treatment plan.',
    ],
    trust:
      'This comparison is about use case fit. Zebra does not replace pacing guidance, clinical care, or medical advice.',
    cta: 'Download Zebra for iPhone',
    related: [],
    faqs: [
      {
        question: 'Is Zebra a Visible alternative?',
        answer:
          'Zebra may be an alternative if your main need is symptom tracking and doctor reports. Visible may fit better if your main need is pacing support.',
      },
      {
        question: 'Does Zebra require extra hardware?',
        answer:
          'No. Zebra is an iPhone app and does not require a separate armband or dedicated hardware.',
      },
    ],
    comparison: {
      columns: ['Visible', 'Zebra'],
      rows: [
        { factor: 'Best fit', first: 'Pacing and energy management support', second: 'Symptom tracking and appointment reports' },
        { factor: 'Condition focus', first: 'Energy-limiting chronic illness', second: 'POTS, EDS, Fibromyalgia, dysautonomia overlap' },
        { factor: 'Hardware', first: 'Pacing workflows may use additional wearable context', second: 'iPhone app; no separate Zebra hardware required' },
        { factor: 'Doctor report', first: 'Not the primary promise', second: 'Core workflow and Premium payoff' },
      ],
    },
  }),
  withDefaults({
    slug: 'zebra-vs-apple-notes',
    kind: 'comparison',
    lastReviewed,
    title: 'Zebra vs Apple Notes for Symptom Tracking',
    description:
      'Compare Zebra vs Apple Notes for tracking POTS, EDS, Fibromyalgia, flares, orthostatic vitals, and doctor reports.',
    eyebrow: 'Comparison',
    h1: 'Zebra vs Apple Notes: structured symptom tracking or scattered notes?',
    directAnswer:
      'Apple Notes is flexible but blank. Zebra gives symptoms, flares, meds, salt, water, orthostatic vitals, triggers, notes, and doctor reports a structure built for invisible illness.',
    summary: [
      'Notes can work for quick thoughts. Zebra is better when the goal is a consistent history you can review before an appointment.',
    ],
    whyTitle: 'The real decision',
    why: [
      'Can you find the important detail when the appointment starts?',
      'Do your notes connect symptoms with meds, salt, water, and orthostatic vitals?',
      'Can you turn the month into a report without rebuilding it manually?',
    ],
    tracksTitle: 'Where Zebra is strongest',
    tracks: commonTracks,
    bestFor: [
      'Choose Zebra if Notes have become too scattered to review before appointments.',
      'Choose Zebra if you want structured fields for flares, symptoms, meds, salt, water, triggers, notes, and orthostatic vitals.',
      'Choose Zebra if you want Premium PDF report export instead of manually summarizing a note.',
    ],
    notFor: [
      'Apple Notes may be enough if you only need occasional free-form thoughts.',
      'Apple Notes may be better if you want a completely unstructured writing space.',
      'Zebra is not a replacement for emergency care, diagnosis, or treatment advice.',
    ],
    trust: 'Zebra helps organize information you enter. It does not decide what your symptoms mean.',
    cta: 'Replace scattered notes',
    related: [],
    faqs: [
      {
        question: 'Is Apple Notes enough for symptom tracking?',
        answer:
          'It can be enough for simple notes. Zebra is built for people who need structure, repeatable check-ins, orthostatic context, and a doctor-ready report.',
      },
      {
        question: 'Can I still use Notes with Zebra?',
        answer:
          'Yes. Zebra can hold the structured health history while Notes can still hold general thoughts or questions.',
      },
    ],
    comparison: {
      columns: ['Apple Notes', 'Zebra'],
      rows: [
        { factor: 'Structure', first: 'Blank page', second: 'Condition-aware tracking fields' },
        { factor: 'Bad-day effort', first: 'Requires writing', second: 'Short guided check-in' },
        { factor: 'Orthostatic vitals', first: 'Manual and disconnected', second: 'Guided flow in the same timeline' },
        { factor: 'Report', first: 'Manual summary', second: 'Doctor-ready PDF export with Premium' },
      ],
    },
  }),
  withDefaults({
    slug: 'zebra-vs-spreadsheet',
    kind: 'comparison',
    lastReviewed,
    title: 'Zebra vs Spreadsheet for Symptom Tracking',
    description:
      'Compare Zebra vs spreadsheets for chronic illness symptom tracking, POTS, EDS, Fibromyalgia, flares, and doctor reports.',
    eyebrow: 'Comparison',
    h1: 'Zebra vs spreadsheet: symptom tracking that works on flare days.',
    directAnswer:
      'Spreadsheets can store anything, but they ask you to design and maintain the system. Zebra gives invisible illness tracking structure and a doctor-ready report without spreadsheet upkeep.',
    summary: [
      'A spreadsheet is powerful on a good day. Zebra is built for the day when you are dizzy, foggy, exhausted, or in pain.',
    ],
    whyTitle: 'The real decision',
    why: [
      'Do you want to maintain formulas and columns during a flare?',
      'Do you need phone-first tracking that still works on a bad day?',
      'Do you want the report to be ready without formatting work?',
    ],
    tracksTitle: 'Where Zebra is strongest',
    tracks: commonTracks,
    bestFor: [
      'Choose Zebra if spreadsheet upkeep falls apart on dizzy, foggy, painful, or exhausted days.',
      'Choose Zebra if you want iPhone-first check-ins and a Premium doctor-ready PDF report.',
      'Choose Zebra if you want less setup and more appointment-prep structure.',
    ],
    notFor: [
      'A spreadsheet may be better if you want custom formulas, custom charts, or full control over every column.',
      'A spreadsheet may be better if you want raw data modeling more than low-energy tracking.',
      'Zebra is not a medical calculator or diagnostic spreadsheet.',
    ],
    trust: 'Zebra is not a medical spreadsheet or diagnostic calculator. It is a patient-entered tracking and report tool.',
    cta: 'Track without spreadsheet upkeep',
    related: [],
    faqs: [
      {
        question: 'Is a spreadsheet more flexible than Zebra?',
        answer:
          'Yes, a spreadsheet can be more flexible. Zebra trades some flexibility for lower effort, condition-aware structure, and report preparation.',
      },
      {
        question: 'Can Zebra export everything?',
        answer:
          'Yes. You can export all your entries as a CSV file on the free plan, and open it in a spreadsheet. The doctor-ready PDF report is part of Premium.',
      },
    ],
    comparison: {
      columns: ['Spreadsheet', 'Zebra'],
      rows: [
        { factor: 'Setup', first: 'Build your own columns', second: 'Ready-to-use tracking structure' },
        { factor: 'Mobile use', first: 'Can be fiddly on phone', second: 'Built for iPhone check-ins' },
        { factor: 'Brain fog', first: 'High decision load', second: 'Short guided flow' },
        { factor: 'Appointment output', first: 'Manual formatting', second: 'Doctor-ready PDF report with Premium' },
      ],
    },
  }),
  withDefaults({
    slug: 'best-chronic-illness-symptom-tracker-apps',
    kind: 'comparison',
    lastReviewed,
    title: 'Best Chronic Illness Symptom Tracker Apps | Zebra',
    description:
      'Compare chronic illness symptom tracker apps for invisible illness, brain fog, flares, POTS, EDS, Fibromyalgia, and doctor reports.',
    eyebrow: 'Best apps',
    h1: 'Best chronic illness symptom tracker apps for invisible illness and doctor reports.',
    directAnswer:
      'The best chronic illness symptom tracker app should work on bad days, reduce memory work, track overlap symptoms, and help create a clear appointment summary rather than another wellness dashboard.',
    summary: [
      'This page is for people comparing tracker categories and deciding what kind of app is worth trying. For invisible illness, tracking has to respect energy, which is why Zebra is built around quick check-ins, overlap symptoms, orthostatic vitals, and doctor-ready reports.',
    ],
    whyTitle: 'What matters for chronic illness tracking',
    why: [
      'Low-energy check-ins matter more than complex dashboards.',
      'Overlap symptoms should stay together instead of living in separate apps.',
      'A doctor report gives the tracking a practical appointment payoff.',
    ],
    tracksTitle: 'Why Zebra is a strong fit',
    tracks: commonTracks,
    bestFor: [
      'People comparing chronic illness symptom trackers for invisible illness, brain fog, flares, and appointment reports.',
      'People who want POTS, EDS/hEDS, Fibromyalgia, dysautonomia, Long COVID, and ME/CFS context in one iPhone app.',
      'People who need a lower-effort alternative to scattered notes or complex trackers.',
    ],
    notFor: [
      'People who need Android support today.',
      'People who want a broad fitness, wellness, or workout app.',
      'People looking for diagnosis, treatment advice, or guaranteed medical outcomes.',
    ],
    trust:
      'Zebra helps organize patient-entered history. It does not replace care, diagnose conditions, or tell you what symptoms mean.',
    cta: 'Download Zebra for iPhone',
    related: [
      { label: 'Symptom tracker for invisible illness', href: '/symptom-tracker-for-invisible-illness/' },
      { label: 'Flare tracker', href: '/flare-tracker/' },
      { label: 'Doctor report', href: '/doctor-report/' },
      { label: 'Zebra vs Visible', href: '/zebra-vs-visible/' },
    ],
    faqs: [
      {
        question: 'What is the best symptom tracker for invisible illness?',
        answer:
          'The best tracker is one you can keep using on hard days. Zebra is built for low-energy chronic illness tracking, brain fog, flares, and doctor report preparation.',
      },
      {
        question: 'Can one app track POTS, EDS, and Fibromyalgia together?',
        answer:
          'Yes. Zebra is built specifically around POTS, EDS/hEDS, Fibromyalgia, dysautonomia, and overlapping invisible illness symptoms.',
      },
    ],
    comparison: {
      columns: ['Generic chronic illness apps', 'Zebra'],
      rows: [
        { factor: 'Main framing', first: 'Often broad wellness or routine tracking', second: 'Invisible illness and appointment prep' },
        { factor: 'Overlap support', first: 'May require custom setup', second: 'POTS, EDS, Fibromyalgia together' },
        { factor: 'Bad-day use', first: 'Can become too much', second: 'Under-60-second check-ins' },
        { factor: 'Report payoff', first: 'Varies by app', second: 'Doctor-ready PDF report with Premium' },
      ],
    },
  }),
];

export const searchPageRoutes = searchPages.map((page) => `/${page.slug}/`);

export function getSearchPageUrl(page: SearchPage) {
  return toAbsoluteUrl(`/${page.slug}/`);
}

export function getSoftwareApplicationSchema(page: SearchPage) {
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: siteConfig.brand.productName,
    applicationCategory: 'HealthApplication',
    applicationSubCategory: 'Symptom tracker',
    operatingSystem: 'iOS',
    url: getSearchPageUrl(page),
    downloadUrl: siteConfig.appStore.url,
    installUrl: siteConfig.appStore.url,
    description: page.directAnswer,
    featureList: page.tracks,
    offers: [
      {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD',
        availability: 'https://schema.org/InStock',
        url: siteConfig.appStore.url,
        description: 'Free tracking tier with core tracking features, all your entries, CSV export, and the last 30 days in Understand.',
      },
      {
        '@type': 'Offer',
        price: '4.99',
        priceCurrency: 'USD',
        availability: 'https://schema.org/InStock',
        url: siteConfig.appStore.url,
        description:
          'Monthly Premium adds longer history views and doctor-ready PDF report export.',
      },
      {
        '@type': 'Offer',
        price: '39.99',
        priceCurrency: 'USD',
        availability: 'https://schema.org/InStock',
        url: siteConfig.appStore.url,
        description:
          'Annual Premium adds longer history views and doctor-ready PDF report export.',
      },
      {
        '@type': 'Offer',
        price: '59.99',
        priceCurrency: 'USD',
        availability: 'https://schema.org/InStock',
        url: siteConfig.appStore.url,
        description: 'Lifetime Premium unlocks Premium with a one-time purchase and no subscription renewal.',
      },
    ],
  };
}
