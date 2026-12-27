import type { APIRoute } from 'astro';

import { siteConfig, toAbsoluteUrl } from '../data/site-config';

export const GET: APIRoute = () => {
  const body = `# Zebra Pricing

Last updated: 2026-11-22

Zebra is available for iPhone on the Apple App Store: ${siteConfig.appStore.url}

## Free

- Core tracking features
- Every entry you make, with CSV export
- The last 30 days in the Understand tab
- Track flares, symptoms, medications, salt, water, triggers, notes, appointment context, and orthostatic vitals

## Premium

- $4.99/month, $39.99/year, or $59.99 once (lifetime, no renewal)
- Longer history views (90-day and 6-month)
- Doctor-ready PDF report export
- 7-day free trial on the monthly and annual plans for eligible new subscribers. The lifetime purchase has no trial. Confirm the current Apple purchase sheet before subscribing

## Important Notes

- Pricing may vary by region through Apple.
- Zebra does not diagnose, treat, prevent, or cure any condition.
- Zebra does not replace medical care or professional medical advice.

Related: ${toAbsoluteUrl('/features.md')}
`;

  return new Response(body, {
    headers: {
      'Content-Type': 'text/markdown; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  });
};
