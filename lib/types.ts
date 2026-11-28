
export type MeetingType =
  | "testimony"
  | "regular"
  | "stake"
  | "general";

export interface Hymn {
  number: number;
  title: string;
}

export interface SpeakerItem {
  name: string;
  topic: string;
  type: "speaker" | "musical-number";
}

export interface WardBusinessItem {
  description: string;
}

export interface SacramentMeeting {
  id: number;
  date: string; // YYYY-MM-DD

  meetingType: MeetingType;

  presiding: string;
  conducting: string;

  announcements?: string[] | null;

  openingHymn?: Hymn | null;
  openingPrayer: string;

  wardBusiness?: WardBusinessItem[] | null;
  stakeBusiness: boolean;

  sacramentHymn?: Hymn | null;

  speakers?: SpeakerItem[] | null;

  closingHymn?: Hymn | null;
  closingPrayer: string;
}

// Data used when creating a meeting.
// ID is generated automatically by PostgreSQL.
export type CreateMeetingInput = Omit<
  SacramentMeeting,
  "id"
>;

// Data used when updating a meeting.
export type UpdateMeetingInput = Partial<
  CreateMeetingInput
>;

// Server Action response state.
export interface MeetingFormState {
  message?: string;
  errors?: {
    date?: string[];
    meetingType?: string[];
    presiding?: string[];
    conducting?: string[];
    announcements?: string[];
    openingHymn?: string[];
    openingPrayer?: string[];
    wardBusiness?: string[];
    stakeBusiness?: string[];
    sacramentHymn?: string[];
    speakers?: string[];
    closingHymn?: string[];
    closingPrayer?: string[];
  };
}
