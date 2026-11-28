
'use server';

import { z } from 'zod';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';

import {
  addMeeting,
  updateMeeting as updateMeetingDB,
  deleteMeeting as deleteMeetingDB,
} from './meetings-db';

import type { MeetingFormState } from './types';

const MEETINGS_PATH = '/admin/meetings';

// VALIDATION SCHEMA
const MeetingFormSchema = z.object({
  date: z.string().min(1, 'Meeting date is required'),

  meetingType: z.enum(
    ['testimony', 'regular', 'stake', 'general'],
    { message: 'Please select a meeting type' }
  ),

  presiding: z.string().min(1, 'Presiding name is required'),
  conducting: z.string().min(1, 'Conducting name is required'),

  announcements: z.string().optional(),
  openingHymn: z.string().optional(),

  openingPrayer: z.string().min(1, 'Opening prayer is required'),

  wardBusiness: z.string().optional(),
  stakeBusiness: z.boolean(),

  sacramentHymn: z.string().optional(),
  speakers: z.string().optional(),
  closingHymn: z.string().optional(),

  closingPrayer: z.string().min(1, 'Closing prayer is required'),
});

// READ FORM DATA
function getMeetingFormData(formData: FormData) {
  return {
    date: formData.get('date'),
    meetingType: formData.get('meetingType'),
    presiding: formData.get('presiding'),
    conducting: formData.get('conducting'),
    announcements: formData.get('announcements'),
    openingHymn: formData.get('openingHymn'),
    openingPrayer: formData.get('openingPrayer'),
    wardBusiness: formData.get('wardBusiness'),
    stakeBusiness: formData.get('stakeBusiness') === 'true',
    sacramentHymn: formData.get('sacramentHymn'),
    speakers: formData.get('speakers'),
    closingHymn: formData.get('closingHymn'),
    closingPrayer: formData.get('closingPrayer'),
  };
}

// PARSE JSON OR ACCEPT NORMAL TEXT
function parseJsonField(
  value: string | undefined,
  fallback: unknown,
  fieldName: string
) {
  if (!value?.trim()) {
    return fallback;
  }

  try {
    return JSON.parse(value);
  } catch {
    // Allow ordinary text for announcements
    if (fieldName === 'Announcements') {
      return value
        .split('\n')
        .map((item) => item.trim())
        .filter(Boolean);
    }

    // Allow ordinary text for ward business
    if (fieldName === 'Ward business') {
      return value
        .split('\n')
        .map((item) => item.trim())
        .filter(Boolean)
        .map((description) => ({ description }));
    }

    throw new Error(
      `${fieldName} must contain valid JSON.`
    );
  }
}

// PREPARE DATABASE DATA
function prepareMeetingData(
  data: z.infer<typeof MeetingFormSchema>
) {
  return {
    date: data.date,
    meetingType: data.meetingType,
    presiding: data.presiding,
    conducting: data.conducting,

    announcements: parseJsonField(
      data.announcements,
      [],
      'Announcements'
    ),

    openingHymn: parseJsonField(
      data.openingHymn,
      null,
      'Opening hymn'
    ),

    openingPrayer: data.openingPrayer,

    wardBusiness: parseJsonField(
      data.wardBusiness,
      null,
      'Ward business'
    ),

    stakeBusiness: data.stakeBusiness,

    sacramentHymn: parseJsonField(
      data.sacramentHymn,
      null,
      'Sacrament hymn'
    ),

    speakers: parseJsonField(
      data.speakers,
      null,
      'Speakers'
    ),

    closingHymn: parseJsonField(
      data.closingHymn,
      null,
      'Closing hymn'
    ),

    closingPrayer: data.closingPrayer,
  };
}

// VALIDATE FORM
function validateMeeting(formData: FormData) {
  return MeetingFormSchema.safeParse(
    getMeetingFormData(formData)
  );
}

// CREATE MEETING
export async function createMeeting(
  prevState: MeetingFormState,
  formData: FormData
): Promise<MeetingFormState> {
  const validated = validateMeeting(formData);

  if (!validated.success) {
    return {
      errors: validated.error.flatten().fieldErrors,
      message: 'Please correct the errors below.',
    };
  }

  let meetingData;

  try {
    meetingData = prepareMeetingData(validated.data);
  } catch (error) {
    return {
      message: error instanceof Error
        ? error.message
        : 'Invalid form data.',
    };
  }

  try {
    const newMeeting = await addMeeting(meetingData);

    if (!newMeeting?.id) {
      throw new Error(
        'Meeting was not returned by the database.'
      );
    }

    console.log(
      'Meeting created successfully:',
      newMeeting.id
    );
  } catch (error) {
    console.error('CREATE MEETING DATABASE ERROR:', error);

    return {
      message: error instanceof Error
        ? error.message
        : 'Unable to save meeting.',
    };
  }

  revalidatePath(MEETINGS_PATH);
  revalidatePath('/meetings');
  revalidatePath('/meetings/current');

  redirect(MEETINGS_PATH);
}

// UPDATE MEETING
export async function updateMeeting(
  id: number,
  prevState: MeetingFormState,
  formData: FormData
): Promise<MeetingFormState> {
  if (!Number.isSafeInteger(id) || id <= 0) {
    return {
      message: 'Invalid meeting ID.',
    };
  }

  const validated = validateMeeting(formData);

  if (!validated.success) {
    return {
      errors: validated.error.flatten().fieldErrors,
      message: 'Please correct the errors below.',
    };
  }

  let meetingData;

  try {
    meetingData = prepareMeetingData(validated.data);
  } catch (error) {
    return {
      message: error instanceof Error
        ? error.message
        : 'Invalid form data.',
    };
  }

  try {
    const updated = await updateMeetingDB(id, meetingData);

    if (!updated) {
      return {
        message: 'Meeting not found.',
      };
    }

    console.log('Meeting updated successfully:', id);
  } catch (error) {
    console.error('UPDATE MEETING DATABASE ERROR:', error);

    return {
      message: error instanceof Error
        ? error.message
        : 'Unable to update meeting.',
    };
  }

  revalidatePath(MEETINGS_PATH);
  revalidatePath('/meetings');
  revalidatePath('/meetings/current');

  redirect(MEETINGS_PATH);
}

// DELETE MEETING
export async function deleteMeeting(id: number) {
  if (!Number.isSafeInteger(id) || id <= 0) {
    throw new Error('Invalid meeting ID.');
  }

  try {
    const deleted = await deleteMeetingDB(id);

    if (!deleted) {
      throw new Error('Meeting not found.');
    }

    console.log('Meeting deleted successfully:', id);
  } catch (error) {
    console.error('DELETE MEETING DATABASE ERROR:', error);

    throw new Error(
      error instanceof Error
        ? error.message
        : 'Unable to delete meeting.'
    );
  }

  revalidatePath(MEETINGS_PATH);
  revalidatePath('/meetings');
  revalidatePath('/meetings/current');

  redirect(MEETINGS_PATH);
}
