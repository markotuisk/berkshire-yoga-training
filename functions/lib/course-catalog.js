/**
 * Course catalogue for email copy, calendar events, and Sheet enrichment.
 * Paths are absolute on thameswellnessacademy.co.uk.
 */

const SITE = 'https://thameswellnessacademy.co.uk';

/** @type {Record<string, {
 *   slug: string,
 *   title: string,
 *   url: string,
 *   summary: string,
 *   details: string[],
 *   startDate?: string,
 *   endDate?: string,
 *   startTime?: string,
 *   endTime?: string,
 *   venue?: string,
 *   locationLabel?: string
 * }>} */
const BY_SLUG = {
  'foundation-200': {
    slug: 'foundation-200',
    title: 'Foundation Training 200 hours',
    url: `${SITE}/yoga-teacher-training-course/200-hour-yoga-teacher-training/`,
    summary:
      '200-hour Foundation teacher training in twelve modules at Yoga Reading: 180 contact hours plus 20 non-contact hours.',
    details: [
      'Cohort: 12 February to 14 November 2027 (final weekend 13-14 November)',
      'Format: 12 modules across ten training weekends · training days 09:30-17:00',
      'Fees: Early Bird £2,925 · Standard £3,250 (deposit 30%)',
      'Lead teachers: Katia Major and Raili Maripuu, Senior Yoga Teachers',
      'Venue: Yoga Reading, Reading'
    ],
    startDate: '2027-02-12',
    endDate: '2027-11-14',
    startTime: '09:30',
    endTime: '17:00',
    venue: 'Yoga Reading, Reading',
    locationLabel: 'Berkshire, Reading, United Kingdom'
  },
  'open-day-foundation': {
    slug: 'open-day-foundation',
    title: 'Open Day | Foundation Training and CPD',
    url: `${SITE}/yoga-teacher-training-course/200-hour-yoga-teacher-training/open-day/`,
    summary: 'Free 2-hour Open Day covering Foundation Training and CPD courses.',
    details: [
      'Saturday 5 June 2027, 12:00-2pm',
      'Covers Foundation Training and CPD courses',
      'Free to attend',
      'Meet Raili Maripuu and Katia Major'
    ],
    startDate: '2027-06-05',
    endDate: '2027-06-05',
    startTime: '12:00',
    endTime: '14:00',
    venue: 'Berkshire / Reading (confirmed on registration)',
    locationLabel: 'Berkshire, Reading, United Kingdom'
  },
  'open-day-cpd': {
    slug: 'open-day-cpd',
    title: 'Open Day | CPD Courses',
    url: `${SITE}/yoga-teacher-training-course/cpd/open-day/`,
    summary: 'Free 2-hour Open Day for CPD pathways at Thames Wellness Academy.',
    details: [
      'Saturday 6 February 2027',
      'Free to attend',
      'A combined Foundation Training and CPD Open Day follows on Saturday 5 June 2027, 12:00-2pm'
    ],
    venue: 'Berkshire / Reading'
  },
  'pregnancy-yoga': {
    slug: 'pregnancy-yoga',
    title: 'Pregnancy Yoga Training (CPD)',
    url: `${SITE}/yoga-teacher-training-course/cpd/pregnancy-yoga/`,
    summary: 'CPD for teaching yoga safely in pregnancy.',
    details: [
      'Published studio days: Friday 10 to Sunday 12 September 2027, and Friday 24 to Sunday 26 September 2027.',
      'The 2-hour self-study date is confirmed with the Academy.',
      'Early Bird and Standard fees published on the course page.',
      'On-site delivery in Berkshire.'
    ],
    startDate: '2027-09-10',
    endDate: '2027-09-26',
    venue: 'Berkshire / Reading'
  },
  'yoga-nidra': {
    slug: 'yoga-nidra',
    title: 'Yoga Nidra Training (CPD)',
    url: `${SITE}/yoga-teacher-training-course/cpd/yoga-nidra/`,
    summary: 'CPD in Yoga Nidra teaching practice.',
    details: ['On-site CPD module in Berkshire.'],
    startDate: '2027-04-09',
    venue: 'Berkshire / Reading'
  },
  'functional-anatomy': {
    slug: 'functional-anatomy',
    title: 'Functional Anatomy Training (CPD)',
    url: `${SITE}/yoga-teacher-training-course/cpd/functional-anatomy/`,
    summary: 'Evidence-informed anatomy for yoga teachers.',
    details: ['On-site CPD module in Berkshire.'],
    startDate: '2027-06-20',
    venue: 'Berkshire / Reading'
  },
  soundbath: {
    slug: 'soundbath',
    title: 'SoundBath Training (CPD)',
    url: `${SITE}/yoga-teacher-training-course/cpd/soundbath/`,
    summary: 'CPD in sound practice for wellness teaching.',
    details: ['On-site CPD module in Berkshire.'],
    startDate: '2027-10-02',
    venue: 'Berkshire / Reading'
  },
  'ashtanga-assistant-tt': {
    slug: 'ashtanga-assistant-tt',
    title: 'Ashtanga Assistant Teacher Training 120hrs (invitation enquiry)',
    url: `${SITE}/yoga-teacher-training-course/ashtanga-assistant-teacher-training/`,
    summary:
      'Invitation-only Development Course (Level 1). Not open public enrolment. Foundation certificate required.',
    details: [
      'Cohort: from September 2027 · Exact module dates TBA',
      'Fees: £1,450 · Deposit £450 · Payment plans available',
      'Lead teacher: Raili Maripuu',
      'Venue: Yoga Reading or CCG (confirmed for invitees)',
      'Accreditation: Yoga Professionals Organisation Limited (YogaPros)'
    ],
    startDate: '2027-09-01',
    venue: 'Yoga Reading or CCG',
    locationLabel: 'Berkshire, Reading, United Kingdom'
  },
  cpd: {
    slug: 'cpd',
    title: 'CPD courses',
    url: `${SITE}/yoga-teacher-training-course/cpd/`,
    summary: 'Continuing professional development modules for qualified teachers.',
    details: ['Browse CPD pathways on the Academy site.']
  },
  workshops: {
    slug: 'workshops',
    title: 'Specialist workshops',
    url: `${SITE}/yoga-teacher-training-course/workshops/`,
    summary: 'Focused studio sessions on specialist teaching themes. Completers receive a studio diploma of attendance.',
    details: ['Half-day and day intensives · in studio · enquire for dates.']
  },
  retreats: {
    slug: 'retreats',
    title: 'Retreats',
    url: `${SITE}/yoga-teacher-training-course/retreats/`,
    summary: 'Immersive study away from daily teaching load.',
    details: ['See retreats page for upcoming dates.']
  }
};

// Aliases
BY_SLUG['foundation-training'] = BY_SLUG['foundation-200'];
BY_SLUG['foundation-yoga-training'] = BY_SLUG['foundation-200'];
BY_SLUG['200-hour'] = BY_SLUG['foundation-200'];
BY_SLUG.foundation = BY_SLUG['foundation-200'];
BY_SLUG['foundation-300'] = {
  slug: 'foundation-300',
  title: '300-Hour Advanced Yoga Teacher Training',
  url: `${SITE}/yoga-teacher-training-course/300-hour-yoga-teacher-training/`,
  summary:
    '200-hour Foundation plus 100-hour Advanced Extension. Broader teaching toolkit in styles, adjustments, applied anatomy, sequencing and practicum.',
  details: [
    'Full pathway fee: £3,850 (inclusive of TWA 200-hour Foundation TT)',
    'Hours: 200 Foundation + 80 advanced contact + 20 advanced non-contact',
    'Join at enrolment or upgrade during the Foundation, subject to space',
    'Lead trainers: Katia Major and Raili Maripuu',
    'Advanced module dates, Early Bird, deposit and upgrade fees: ask the Academy',
    'Location: Berkshire and Reading (venue in joining pack)'
  ],
  startDate: '2027-02-12',
  venue: 'Berkshire / Reading (venue confirmed in joining pack)',
  locationLabel: 'Berkshire, Reading, United Kingdom'
};
BY_SLUG['300-hour'] = BY_SLUG['foundation-300'];
BY_SLUG['open-day-200'] = BY_SLUG['open-day-foundation'];
BY_SLUG['ashtanga-assistant-teacher-training'] = BY_SLUG['ashtanga-assistant-tt'];
BY_SLUG['ashtanga-120'] = BY_SLUG['ashtanga-assistant-tt'];
BY_SLUG['assistant-teacher-training'] = BY_SLUG['ashtanga-assistant-tt'];

/**
 * @param {string} [slug]
 * @param {{ courseTitle?: string, courseStartDate?: string, venue?: string }} [overrides]
 */
export function resolveCourse(slug, overrides = {}) {
  const key = String(slug || '')
    .trim()
    .toLowerCase();
  const base = (key && BY_SLUG[key]) || null;
  const title = overrides.courseTitle || (base && base.title) || '';
  const startDate = overrides.courseStartDate || (base && base.startDate) || '';
  const venue = overrides.venue || (base && base.venue) || 'Berkshire / Reading';
  const url =
    (base && base.url) ||
    (key ? `${SITE}/yoga-teacher-training-course/` : `${SITE}/yoga-teacher-training-course/`);

  return {
    slug: (base && base.slug) || key || '',
    title: title || 'Thames Wellness Academy programme',
    url,
    summary: (base && base.summary) || 'Teacher-led wellness education at Thames Wellness Academy.',
    details: (base && base.details) || [],
    startDate,
    endDate: (base && base.endDate) || startDate || '',
    startTime: (base && base.startTime) || '09:30',
    endTime: (base && base.endTime) || '17:00',
    venue,
    locationLabel: (base && base.locationLabel) || venue
  };
}

export const ACADEMY_CONTACTS = {
  org: 'Thames Wellness Academy',
  email: 'contact@thameswellness.com',
  site: SITE,
  addressLines: ['Berkshire and Reading', 'United Kingdom'],
  founders: [
    {
      name: 'Katia Major',
      role: 'Co-Founder and Faculty Lead Teacher',
      email: 'Katia.major@thameswellness.com',
      profile: `${SITE}/team/katia-major`
    },
    {
      name: 'Raili Maripuu',
      role: 'Co-Founder and Faculty Lead Teacher',
      email: 'raili.maripuu@thameswellness.com',
      profile: `${SITE}/team/raili-maripuu`
    }
  ]
};

export { SITE as SITE_URL, BY_SLUG as COURSE_CATALOG };
