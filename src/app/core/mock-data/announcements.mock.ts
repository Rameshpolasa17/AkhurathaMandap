import { APP_CONFIG } from '../config/app.config';
import { Announcement } from '../models/announcement';

/**
 * Notice board.
 *
 * These mirror the festival programme in `events.mock.ts` — Ganga Harathi,
 * Laddu Velam and the Lucky Draw — so the announcements never drift away from
 * what is actually happening. Only confirmed dates and timings appear here.
 *
 * Dates derive from `APP_CONFIG.festivalStartDate`, the same source the events
 * and schedule use.
 */
const start = new Date(APP_CONFIG.festivalStartDate);
const YEAR = start.getFullYear();
const MONTH = start.getMonth();

const on = (day: number, hour = 9) => new Date(YEAR, MONTH, day, hour, 0, 0).toISOString();

/** Published a week before the festival opens. */
const PUBLISHED = on(7);
/** Notices stay up until the day after Nimarjanam. */
const EXPIRES = on(26);

export const MOCK_ANNOUNCEMENTS: Announcement[] = [
  {
    announcementId: 1,
    title: 'Ganga Harathi — every evening',
    description:
      'Ganga Harathi at the mandap every evening, 7:30 to 8:30 PM. Everyone is welcome.',
    imageUrl: 'assets/images/ganaga harti.jpg',
    category: 'Ganga Harathi',
    publishDate: PUBLISHED,
    expiryDate: EXPIRES,
    isActive: true,
    createdBy: 1,
    createdOn: PUBLISHED,
    updatedBy: null,
    updatedOn: null,
  },
  {
    announcementId: 2,
    title: 'Laddu Velam',
    description:
      'Laddu auction at the mandap. To take part, register on WhatsApp from the Events page.',
    imageUrl: 'assets/images/laddu-velam-2026.jpg',
    category: 'Laddu Velam',
    publishDate: PUBLISHED,
    expiryDate: on(25),
    isActive: true,
    createdBy: 1,
    createdOn: PUBLISHED,
    updatedBy: null,
    updatedOn: null,
  },
  {
    announcementId: 3,
    title: 'Lucky Draw at the mandap',
    description:
      'Lucky Draw at the mandap. Register your entry on WhatsApp from the Events page.',
    imageUrl: 'assets/images/IMG_20250905_223932.jpg',
    category: 'Lucky Draw',
    publishDate: PUBLISHED,
    expiryDate: on(26),
    isActive: true,
    createdBy: 1,
    createdOn: PUBLISHED,
    updatedBy: null,
    updatedOn: null,
  },
];
