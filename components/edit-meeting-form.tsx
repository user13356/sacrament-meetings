
'use client';

import { useActionState } from 'react';
import { updateMeeting } from '@/lib/actions';
import type { MeetingFormState } from '@/lib/types';

type Meeting = {
  id: number;
  date: string;
  meetingType: 'testimony' | 'regular' | 'stake' | 'general';
  presiding: string;
  conducting: string;
  announcements?: unknown;
  openingHymn?: unknown;
  openingPrayer: string;
  wardBusiness?: unknown;
  stakeBusiness: boolean;
  sacramentHymn?: unknown;
  speakers?: unknown;
  closingHymn?: unknown;
  closingPrayer: string;
};

type Props = {
  meeting: Meeting;
};

function toFormValue(value: unknown): string {
  if (value == null) return '';

  if (typeof value === 'string') return value;

  return JSON.stringify(value, null, 2);
}

export default function EditMeetingForm({ meeting }: Props) {
  const updateMeetingWithId = updateMeeting.bind(
    null,
    meeting.id
  );

  const initialState: MeetingFormState = {
    message: '',
  };

  const [state, formAction, isPending] = useActionState(
    updateMeetingWithId,
    initialState
  );

  return (
    <form action={formAction} className="space-y-6">

      <div>
        <label className="mb-2 block font-semibold text-blue-950">
          Meeting Date
        </label>

        <input
          type="date"
          name="date"
          required
          defaultValue={String(meeting.date).slice(0, 10)}
          className="w-full rounded-lg border-2 border-blue-900 px-4 py-3 text-gray-900"
        />
        {state.errors?.date && (
          <p className="text-sm text-red-600">
            {state.errors.date[0]}
          </p>
        )}
      </div>

      <div>
        <label className="mb-2 block font-semibold text-blue-950">
          Meeting Type
        </label>

        <select
          name="meetingType"
          required
          defaultValue={meeting.meetingType}
          className="w-full rounded-lg border-2 border-blue-900 px-4 py-3 text-gray-900"
        >
          <option value="regular">Regular Meeting</option>
          <option value="testimony">Fast and Testimony Meeting</option>
          <option value="stake">Stake Meeting</option>
          <option value="general">General Meeting</option>
        </select>
        {state.errors?.meetingType && (
          <p className="text-sm text-red-600">
            {state.errors.meetingType[0]}
          </p>
        )}
      </div>

      <div>
        <label className="mb-2 block font-semibold text-blue-950">
          Presiding
        </label>

        <input
          name="presiding"
          required
          defaultValue={meeting.presiding}
          className="w-full rounded-lg border-2 border-blue-900 px-4 py-3"
        />
        {state.errors?.presiding && (
          <p className="text-sm text-red-600">
            {state.errors.presiding[0]}
          </p>
        )}
      </div>

      <div>
        <label className="mb-2 block font-semibold text-blue-950">
          Conducting
        </label>

        <input
          name="conducting"
          required
          defaultValue={meeting.conducting}
          className="w-full rounded-lg border-2 border-blue-900 px-4 py-3"
        />
        {state.errors?.conducting && (
          <p className="text-sm text-red-600">
            {state.errors.conducting[0]}
          </p>
        )}
      </div>

      <div>
        <label className="mb-2 block font-semibold text-blue-950">
          Announcements
        </label>

        <textarea
          name="announcements"
          rows={4}
          defaultValue={toFormValue(meeting.announcements)}
          placeholder="Enter announcements, one per line"
          className="w-full rounded-lg border-2 border-blue-900 px-4 py-3"
        />
      </div>

      <div>
        <label className="mb-2 block font-semibold text-blue-950">
          Opening Hymn
        </label>

        <textarea
          name="openingHymn"
          rows={2}
          defaultValue={toFormValue(meeting.openingHymn)}
          className="w-full rounded-lg border-2 border-blue-900 px-4 py-3"
        />
      </div>

      <div>
        <label className="mb-2 block font-semibold text-blue-950">
          Opening Prayer
        </label>

        <input
          name="openingPrayer"
          required
          defaultValue={meeting.openingPrayer}
          className="w-full rounded-lg border-2 border-blue-900 px-4 py-3"
        />
        {state.errors?.openingPrayer && (
          <p className="text-sm text-red-600">
            {state.errors.openingPrayer[0]}
          </p>
        )}
      </div>

      <div>
        <label className="mb-2 block font-semibold text-blue-950">
          Ward Business
        </label>

        <textarea
          name="wardBusiness"
          rows={4}
          defaultValue={toFormValue(meeting.wardBusiness)}
          placeholder="Enter ward business"
          className="w-full rounded-lg border-2 border-blue-900 px-4 py-3"
        />
      </div>

      <div className="flex items-center gap-3">
        <input
          type="checkbox"
          name="stakeBusiness"
          value="true"
          defaultChecked={meeting.stakeBusiness}
          className="h-5 w-5 accent-blue-950"
        />

        <label className="font-semibold text-blue-950">
          Include Stake Business
        </label>
      </div>

      <div>
        <label className="mb-2 block font-semibold text-blue-950">
          Sacrament Hymn
        </label>

        <textarea
          name="sacramentHymn"
          rows={2}
          defaultValue={toFormValue(meeting.sacramentHymn)}
          className="w-full rounded-lg border-2 border-blue-900 px-4 py-3"
        />
      </div>

      <div>
        <label className="mb-2 block font-semibold text-blue-950">
          Speakers
        </label>

        <textarea
          name="speakers"
          rows={4}
          defaultValue={toFormValue(meeting.speakers)}
          placeholder="Enter speakers"
          className="w-full rounded-lg border-2 border-blue-900 px-4 py-3"
        />
      </div>

      <div>
        <label className="mb-2 block font-semibold text-blue-950">
          Closing Hymn
        </label>

        <textarea
          name="closingHymn"
          rows={2}
          defaultValue={toFormValue(meeting.closingHymn)}
          className="w-full rounded-lg border-2 border-blue-900 px-4 py-3"
        />
      </div>

      <div>
        <label className="mb-2 block font-semibold text-blue-950">
          Closing Prayer
        </label>

        <input
          name="closingPrayer"
          required
          defaultValue={meeting.closingPrayer}
          className="w-full rounded-lg border-2 border-blue-900 px-4 py-3"
        />
        {state.errors?.closingPrayer && (
          <p className="text-sm text-red-600">
            {state.errors.closingPrayer[0]}
          </p>
        )}
      </div>

      {state.message && (
        <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-700">
          {state.message}
        </p>
      )}

      <div className="flex flex-wrap gap-3">

        <button
          type="submit"
          disabled={isPending}
          className="rounded-lg bg-blue-950 px-6 py-3 font-semibold text-white transition hover:bg-blue-900 disabled:opacity-50"
        >
          {isPending ? 'Saving Changes...' : 'Save Changes'}
        </button>

        <a
          href="/admin/meetings"
          className="rounded-lg border border-gray-300 px-6 py-3 font-semibold text-gray-700 hover:bg-gray-100"
        >
          Cancel
        </a>

      </div>

    </form>
  );
}
