
'use client';

import { useActionState } from 'react';
import Link from 'next/link';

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
    <form action={formAction} className="space-y-8">

      {/* BASIC INFORMATION */}
      <section className="rounded-lg border bg-white p-6 space-y-5">
        <h2 className="text-lg font-semibold">
          Meeting Information
        </h2>

        <div className="grid gap-5 sm:grid-cols-2">

          <div>
            <label htmlFor="date" className="mb-2 block text-sm font-medium">
              Meeting Date *
            </label>
            <input
              id="date"
              name="date"
              type="date"
              required
              className="w-full rounded-lg border p-3"
            />
          </div>

          <div>
            <label htmlFor="meetingType" className="mb-2 block text-sm font-medium">
              Meeting Type *
            </label>
            <select
              id="meetingType"
              name="meetingType"
              required
              defaultValue=""
              className="w-full rounded-lg border p-3"
            >
              <option value="" disabled>Select meeting type</option>
              <option value="regular">Regular</option>
              <option value="testimony">Testimony</option>
              <option value="stake">Stake</option>
              <option value="general">General</option>
            </select>
          </div>

          <div>
            <label htmlFor="presiding" className="mb-2 block text-sm font-medium">
              Presiding *
            </label>
            <input
              id="presiding"
              name="presiding"
              required
              className="w-full rounded-lg border p-3"
              placeholder="Presiding officer"
            />
          </div>

          <div>
            <label htmlFor="conducting" className="mb-2 block text-sm font-medium">
              Conducting *
            </label>
            <input
              id="conducting"
              name="conducting"
              required
              className="w-full rounded-lg border p-3"
              placeholder="Conducting officer"
            />
          </div>

        </div>
      </section>

      {/* OPENING */}
      <section className="rounded-lg border bg-white p-6 space-y-5">
        <h2 className="text-lg font-semibold">
          Opening
        </h2>

        <div>
          <label htmlFor="announcements" className="mb-2 block text-sm font-medium">
            Announcements
          </label>
          <textarea
            id="announcements"
            name="announcements"
            rows={4}
            className="w-full rounded-lg border p-3"
            placeholder="Enter each announcement on a separate line"
          />
        </div>

        <div>
          <label htmlFor="openingHymn" className="mb-2 block text-sm font-medium">
            Opening Hymn (JSON)
          </label>
          <textarea
            id="openingHymn"
            name="openingHymn"
            rows={2}
            className="w-full rounded-lg border p-3"
            placeholder='Enter valid JSON, e.g. {"number":1,"title":"The Morning Breaks"}'
          />
        </div>

        <div>
          <label htmlFor="openingPrayer" className="mb-2 block text-sm font-medium">
            Opening Prayer *
          </label>
          <textarea
            id="openingPrayer"
            name="openingPrayer"
            rows={3}
            required
            className="w-full rounded-lg border p-3"
            placeholder="Name of person offering the opening prayer"
          />
        </div>
      </section>

      {/* WARD AND STAKE BUSINESS */}
      <section className="rounded-lg border bg-white p-6 space-y-5">
        <h2 className="text-lg font-semibold">
          Ward and Stake Business
        </h2>

        <div>
          <label htmlFor="wardBusiness" className="mb-2 block text-sm font-medium">
            Ward Business
          </label>
          <textarea
            id="wardBusiness"
            name="wardBusiness"
            rows={4}
            className="w-full rounded-lg border p-3"
            placeholder="Enter each item on a separate line"
          />
        </div>

        <label className="flex items-center gap-3">
          <input
            type="checkbox"
            name="stakeBusiness"
            value="true"
            className="h-4 w-4"
          />
          <span className="text-sm font-medium">
            Include Stake Business
          </span>
        </label>
      </section>

      {/* SACRAMENT */}
      <section className="rounded-lg border bg-white p-6 space-y-5">
        <h2 className="text-lg font-semibold">
          Sacrament and Speakers
        </h2>

        <div>
          <label htmlFor="sacramentHymn" className="mb-2 block text-sm font-medium">
            Sacrament Hymn (JSON)
          </label>
          <textarea
            id="sacramentHymn"
            name="sacramentHymn"
            rows={2}
            className="w-full rounded-lg border p-3"
            placeholder='Enter valid JSON, e.g. {"number":1,"title":"Hymn title"}'
          />
        </div>

        <div>
          <label htmlFor="speakers" className="mb-2 block text-sm font-medium">
            Speakers (JSON)
          </label>
          <textarea
            id="speakers"
            name="speakers"
            rows={4}
            className="w-full rounded-lg border p-3"
            placeholder='Enter valid JSON matching your speakers data structure'
          />
        </div>
      </section>

      {/* CLOSING */}
      <section className="rounded-lg border bg-white p-6 space-y-5">
        <h2 className="text-lg font-semibold">
          Closing
        </h2>

        <div>
          <label htmlFor="closingHymn" className="mb-2 block text-sm font-medium">
            Closing Hymn (JSON)
          </label>
          <textarea
            id="closingHymn"
            name="closingHymn"
            rows={2}
            className="w-full rounded-lg border p-3"
            placeholder='Enter valid JSON, e.g. {"number":1,"title":"Hymn title"}'
          />
        </div>

        <div>
          <label htmlFor="closingPrayer" className="mb-2 block text-sm font-medium">
            Closing Prayer *
          </label>
          <textarea
            id="closingPrayer"
            name="closingPrayer"
            rows={3}
            required
            className="w-full rounded-lg border p-3"
            placeholder="Name of person offering the closing prayer"
          />
        </div>
      </section>

      {/* ERRORS */}
      {state.message && (
        <div
          role="alert"
          className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700"
        >
          {state.message}
        </div>
      )}

      {/* ACTIONS */}
      <div className="flex flex-wrap justify-end gap-3">

        <Link
          href="/admin/meetings"
          className="rounded-lg border px-5 py-3 text-sm font-medium hover:bg-gray-50"
        >
          Cancel
        </Link>

        <button
          type="submit"
          disabled={isPending}
          className="rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {isPending ? 'Saving Meeting...' : 'Save Meeting'}
        </button>

      </div>
    </form>
  );
}
