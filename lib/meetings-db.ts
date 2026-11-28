
import { neon } from '@neondatabase/serverless';
import type { SacramentMeeting } from './types';

const databaseUrl = process.env.DATABASE_URL;

if (!databaseUrl) {
  throw new Error(
    'DATABASE_URL is missing. Check your .env.local file.'
  );
}

const sql = neon(databaseUrl);

const ITEMS_PER_PAGE = 5;

// GET ALL MEETINGS
export async function getMeetings(
  query: string = '',
  currentPage: number = 1
): Promise<SacramentMeeting[]> {
  const searchTerm = `%${query}%`;
  const offset = (currentPage - 1) * ITEMS_PER_PAGE;

  const rows = await sql`
    SELECT
      id,
      to_char(date, 'YYYY-MM-DD') AS "date",
      meeting_type AS "meetingType",
      presiding,
      conducting,
      announcements,
      opening_hymn AS "openingHymn",
      opening_prayer AS "openingPrayer",
      ward_business AS "wardBusiness",
      stake_business AS "stakeBusiness",
      sacrament_hymn AS "sacramentHymn",
      speakers,
      closing_hymn AS "closingHymn",
      closing_prayer AS "closingPrayer"
    FROM meetings
    WHERE
      presiding ILIKE ${searchTerm}
      OR conducting ILIKE ${searchTerm}
      OR meeting_type ILIKE ${searchTerm}
      OR speakers::text ILIKE ${searchTerm}
    ORDER BY date DESC
    LIMIT ${ITEMS_PER_PAGE} OFFSET ${offset}
  `;

  return rows as unknown as SacramentMeeting[];
}

// GET TOTAL NUMBER OF PAGES
export async function getMeetingsTotalPages(
  query: string = ''
): Promise<number> {
  const searchTerm = `%${query}%`;

  const rows = await sql`
    SELECT COUNT(*) FROM meetings
    WHERE
      presiding ILIKE ${searchTerm}
      OR conducting ILIKE ${searchTerm}
      OR meeting_type ILIKE ${searchTerm}
      OR speakers::text ILIKE ${searchTerm}
  `;

  return Math.ceil(Number(rows[0].count) / ITEMS_PER_PAGE);
}

// GET ONE MEETING BY ID
export async function getMeetingById(
  id: number
): Promise<SacramentMeeting | null> {
  const rows = await sql`
    SELECT
      id,
      to_char(date, 'YYYY-MM-DD') AS "date",
      meeting_type AS "meetingType",
      presiding,
      conducting,
      announcements,
      opening_hymn AS "openingHymn",
      opening_prayer AS "openingPrayer",
      ward_business AS "wardBusiness",
      stake_business AS "stakeBusiness",
      sacrament_hymn AS "sacramentHymn",
      speakers,
      closing_hymn AS "closingHymn",
      closing_prayer AS "closingPrayer"
    FROM meetings
    WHERE id = ${id}
  `;

  return (rows[0] as unknown as SacramentMeeting) ?? null;
}

// GET MEETING BY DATE
export async function getMeetingByDate(
  date: string
): Promise<SacramentMeeting | null> {
  const rows = await sql`
    SELECT
      id,
      to_char(date, 'YYYY-MM-DD') AS "date",
      meeting_type AS "meetingType",
      presiding,
      conducting,
      announcements,
      opening_hymn AS "openingHymn",
      opening_prayer AS "openingPrayer",
      ward_business AS "wardBusiness",
      stake_business AS "stakeBusiness",
      sacrament_hymn AS "sacramentHymn",
      speakers,
      closing_hymn AS "closingHymn",
      closing_prayer AS "closingPrayer"
    FROM meetings
    WHERE date = ${date}::date
    LIMIT 1
  `;

  return (rows[0] as unknown as SacramentMeeting) ?? null;
}

// CREATE MEETING
export async function addMeeting(
  data: Omit<SacramentMeeting, 'id'>
): Promise<SacramentMeeting> {
  const rows = await sql`
    INSERT INTO meetings (
      date,
      meeting_type,
      presiding,
      conducting,
      announcements,
      opening_hymn,
      opening_prayer,
      ward_business,
      stake_business,
      sacrament_hymn,
      speakers,
      closing_hymn,
      closing_prayer
    )
    VALUES (
      ${data.date}::date,
      ${data.meetingType},
      ${data.presiding},
      ${data.conducting},
      ${JSON.stringify(data.announcements ?? [])}::jsonb,
      ${data.openingHymn ? JSON.stringify(data.openingHymn) : null}::jsonb,
      ${data.openingPrayer},
      ${data.wardBusiness ? JSON.stringify(data.wardBusiness) : null}::jsonb,
      ${data.stakeBusiness},
      ${data.sacramentHymn ? JSON.stringify(data.sacramentHymn) : null}::jsonb,
      ${data.speakers ? JSON.stringify(data.speakers) : null}::jsonb,
      ${data.closingHymn ? JSON.stringify(data.closingHymn) : null}::jsonb,
      ${data.closingPrayer}
    )
    RETURNING
      id,
      to_char(date, 'YYYY-MM-DD') AS "date",
      meeting_type AS "meetingType",
      presiding,
      conducting,
      announcements,
      opening_hymn AS "openingHymn",
      opening_prayer AS "openingPrayer",
      ward_business AS "wardBusiness",
      stake_business AS "stakeBusiness",
      sacrament_hymn AS "sacramentHymn",
      speakers,
      closing_hymn AS "closingHymn",
      closing_prayer AS "closingPrayer"
  `;

  return rows[0] as unknown as SacramentMeeting;
}

// UPDATE MEETING
export async function updateMeeting(
  id: number,
  updates: Partial<Omit<SacramentMeeting, 'id'>>
): Promise<SacramentMeeting | null> {
  const rows = await sql`
    UPDATE meetings
    SET
      date = COALESCE(${updates.date ?? null}::date, date),
      meeting_type = COALESCE(${updates.meetingType ?? null}, meeting_type),
      presiding = COALESCE(${updates.presiding ?? null}, presiding),
      conducting = COALESCE(${updates.conducting ?? null}, conducting),

      announcements = COALESCE(
        ${updates.announcements === undefined
      ? null
      : JSON.stringify(updates.announcements)}::jsonb,
        announcements
      ),

      opening_hymn = COALESCE(
        ${updates.openingHymn === undefined || updates.openingHymn === null
      ? null
      : JSON.stringify(updates.openingHymn)}::jsonb,
        opening_hymn
      ),

      opening_prayer = COALESCE(${updates.openingPrayer ?? null}, opening_prayer),

      ward_business = COALESCE(
        ${updates.wardBusiness === undefined || updates.wardBusiness === null
      ? null
      : JSON.stringify(updates.wardBusiness)}::jsonb,
        ward_business
      ),

      stake_business = COALESCE(${updates.stakeBusiness ?? null}, stake_business),

      sacrament_hymn = COALESCE(
        ${updates.sacramentHymn === undefined || updates.sacramentHymn === null
      ? null
      : JSON.stringify(updates.sacramentHymn)}::jsonb,
        sacrament_hymn
      ),

      speakers = COALESCE(
        ${updates.speakers === undefined || updates.speakers === null
      ? null
      : JSON.stringify(updates.speakers)}::jsonb,
        speakers
      ),

      closing_hymn = COALESCE(
        ${updates.closingHymn === undefined || updates.closingHymn === null
      ? null
      : JSON.stringify(updates.closingHymn)}::jsonb,
        closing_hymn
      ),

      closing_prayer = COALESCE(${updates.closingPrayer ?? null}, closing_prayer)

    WHERE id = ${id}

    RETURNING
      id,
      to_char(date, 'YYYY-MM-DD') AS "date",
      meeting_type AS "meetingType",
      presiding,
      conducting,
      announcements,
      opening_hymn AS "openingHymn",
      opening_prayer AS "openingPrayer",
      ward_business AS "wardBusiness",
      stake_business AS "stakeBusiness",
      sacrament_hymn AS "sacramentHymn",
      speakers,
      closing_hymn AS "closingHymn",
      closing_prayer AS "closingPrayer"
  `;

  return (rows[0] as unknown as SacramentMeeting) ?? null;
}

// DELETE MEETING
export async function deleteMeeting(
  id: number
): Promise<boolean> {
  const rows = await sql`
    DELETE FROM meetings
    WHERE id = ${id}
    RETURNING id
  `;

  return rows.length > 0;
}
