
'use client';

import { useActionState } from 'react';
import { createMeeting } from '@/lib/actions';
import type { MeetingFormState } from '@/lib/types';

const initialState: MeetingFormState = {
  message: '',
};

export default function CreateMeetingForm() {
  const [state, formAction, isPending] = useActionState(
    createMeeting,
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
          className="w-full rounded-lg border-2 border-blue-900 px-4 py-3"
        />
        {state.errors?.date && (
          <p className="text-sm text-red-600">{state.errors.date[0]}</p>
        )}
      </div>

      <div>
        <label className="mb-2 block font-semibold text-blue-950">
          Meeting Type
        </label>
        <select
          name="meetingType"
          required
          defaultValue="regular"
          className="w-full rounded-lg border-2 border-blue-900 px-4 py-3"
        >
          <option value="regular">Regular Meeting</option>
          <option value="testimony">Fast and Testimony Meeting</option>
          <option value="stake">Stake Meeting</option>
          <option value="general">General Meeting</option>
        </select>
      </div>

      <div>
        <label className="mb-2 block font-semibold text-blue-950">
          Presiding
        </label>
        <input
          name="presiding"
          required
          className="w-full rounded-lg border-2 border-blue-900 px-4 py-3"
          placeholder="Presiding officer"
        />
      </div>

      <div>
        <label className="mb-2 block font-semibold text-blue-950">
          Conducting
        </label>
        <input
          name="conducting"
          required
          className="w-full rounded-lg border-2 border-blue-900 px-4 py-3"
          placeholder="Conducting officer"
        />
      </div>

      <div>
        <label className="mb-2 block font-semibold text-blue-950">
          Announcements
        </label>
        <textarea
          name="announcements"
          rows={4}
          placeholder="Enter announcements, one per line"
          className="w-full rounded-lg border-2 border-blue-900 px-4 py-3"
        />
      </div>

      <div>
        <label className="mb-2 block font-semibold text-blue-950">
          Opening Hymn
        </label>
        <input
          name="openingHymn"
          className="w-full rounded-lg border-2 border-blue-900 px-4 py-3"
          placeholder="Hymn number or title"
        />
      </div>

      <div>
        <label className="mb-2 block font-semibold text-blue-950">
          Opening Prayer
        </label>
        <input
          name="openingPrayer"
          required
          className="w-full rounded-lg border-2 border-blue-900 px-4 py-3"
        />
      </div>

      <div>
        <label className="mb-2 block font-semibold text-blue-950">
          Ward Business
        </label>
        <textarea
          name="wardBusiness"
          rows={4}
          placeholder="Enter ward business, one item per line"
          className="w-full rounded-lg border-2 border-blue-900 px-4 py-3"
        />
      </div>

      <div className="flex items-center gap-3">
        <input
          type="checkbox"
          name="stakeBusiness"
          value="true"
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
        <input
          name="sacramentHymn"
          className="w-full rounded-lg border-2 border-blue-900 px-4 py-3"
          placeholder="Hymn number or title"
        />
      </div>

      <div>
        <label className="mb-2 block font-semibold text-blue-950">
          Speakers
        </label>
        <textarea
          name="speakers"
          rows={4}
          placeholder="Enter speakers"
          className="w-full rounded-lg border-2 border-blue-900 px-4 py-3"
        />
      </div>

      <div>
        <label className="mb-2 block font-semibold text-blue-950">
          Closing Hymn
        </label>
        <input
          name="closingHymn"
          className="w-full rounded-lg border-2 border-blue-900 px-4 py-3"
          placeholder="Hymn number or title"
        />
      </div>

      <div>
        <label className="mb-2 block font-semibold text-blue-950">
          Closing Prayer
        </label>
        <input
          name="closingPrayer"
          required
          className="w-full rounded-lg border-2 border-blue-900 px-4 py-3"
        />
      </div>

      {state.message && (
        <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-700">
          {state.message}
        </p>
      )}

      <button
        type="submit"
        disabled={isPending}
        className="w-full rounded-lg bg-blue-950 px-6 py-3 font-semibold text-white transition hover:bg-blue-900 disabled:opacity-50"
      >
        {isPending ? 'Creating Meeting...' : 'Create Meeting'}
      </button>

    </form>
  );
}
