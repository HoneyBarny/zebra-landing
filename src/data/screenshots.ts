export const screenshots = {
  dailyCheckIn: {
    id: 'daily-check-in',
    src: '/screenshots/daily-tracking.png',
    alt: 'Zebra Today screen on iPhone: a one-tap check-in comparing today with your usual (better, about usual, worse, much worse or not sure), with symptoms to add below.',
    width: 1412,
    height: 2960,
    label: 'Daily check-in',
  },
  appointmentPreparation: {
    id: 'appointment-preparation',
    src: '/screenshots/appointment-preparation.png',
    alt: 'Zebra Prepare screen on iPhone: "Things I want to raise" with your Top 3 for the next appointment, and what changed most in the last 30 days.',
    width: 1412,
    height: 2960,
    label: 'Appointment preparation',
  },
  patternComparison: {
    id: 'pattern-comparison',
    src: '/screenshots/pattern-comparison.png',
    alt: 'Zebra symptom pattern comparison screen showing recent differences, time filters, and a forming picture of symptom activity over time.',
    width: 1530,
    height: 3036,
    label: 'Pattern comparison',
  },
  insightHistory: {
    id: 'insight-history',
    src: '/screenshots/insight-history.png',
    alt: 'Zebra symptom insight history screen showing possible patterns, evidence building progress, and saved insights over time.',
    width: 1530,
    height: 3036,
    label: 'Insight history',
  },
  evidenceCapture: {
    id: 'evidence-capture',
    src: '/screenshots/evidence-capture.png',
    alt: 'Zebra appointment preparation screen showing orthostatic test evidence, medication timeline details, and questions to ask before an appointment.',
    width: 1530,
    height: 3036,
    label: 'Evidence capture',
  },
  todaySummary: {
    id: 'today-summary',
    src: '/screenshots/today-summary.png',
    alt: 'Zebra symptom summary screen showing an overall pattern card, recent symptom activity graph, and current-day symptom chips.',
    width: 1530,
    height: 3036,
    label: 'Today summary',
  },
} as const;

export const heroShowcase = [
  {
    kind: 'video',
    src: '/videos/zebra-intro-2026-12.mp4',
    poster: '/videos/zebra-intro-2026-12.webp',
    alt: 'Zebra iPhone app intro video showing symptom tracking, appointment preparation, and doctor-ready report screens.',
    width: 720,
    height: 1226,
    label: 'Zebra intro',
    meta: 'See the app in motion',
  },
] as const;

export const screenshotStory = {
  doctorReport: {
    ...screenshots.appointmentPreparation,
    label: 'Doctor report preview',
    meta: '30-day summary',
  },
  dailyTracking: {
    ...screenshots.dailyCheckIn,
    meta: 'Symptoms, triggers, hydration, meds',
  },
  orthostaticTest: {
    ...screenshots.evidenceCapture,
    meta: 'Orthostatic test inside the report flow',
  },
  trends: {
    ...screenshots.insightHistory,
    meta: 'Patterns build into useful history',
  },
} as const;
