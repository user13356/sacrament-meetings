
'use client';

import { useActionState } from 'react';
import { updateMeeting } from '@/lib/actions';
import type { SacramentMeeting, MeetingFormState } from '@/lib/types';

const initialState: MeetingFormState = {
  message: '',
  errors: {},
};

export default function EditMeetingForm({
  meeting,
}: {
  meeting: SacramentMeeting;
}) {
  const updateMeetingWithId = updateMeeting.bind(
    null,
    meeting.id
  );

  const [state, formAction, isPending] = useActionState(
    updateMeetingWithId,
    initialState
  );

  return (
    <form action={formAction} className="space-y-5">

      <div>
        <label htmlFor="date">Meeting Date</label>
        <input
          id="date"
          name="date"
          type="date"
          defaultValue={meeting.date}
          aria-describedby="date-error"
          required
        />
        <div id="date-error" aria-live="polite">
          {state.errors?.date?.map((error) => (
            <p key={error} className="text-red-600">{error}</p>
          ))}
        </div>
      </div>

      <div>
        <label htmlFor="meetingType">Meeting Type</label>
        <select
          id="meetingType"
          name="meetingType"
          defaultValue={meeting.meetingType}
          aria-describedby="meetingType-error"
          required
        >
          <option value="regular">Regular</option>
          <option value="testimony">Testimony</option>
          <option value="stake">Stake</option>
          <option value="general">General</option>
        </select>
        <div id="meetingType-error" aria-live="polite">
          {state.errors?.meetingType?.map((error) => (
            <p key={error} className="text-red-600">{error}</p>
          ))}
        </div>
      </div>

      <div>
        <label htmlFor="presiding">Presiding</label>
        <input
          id="presiding"
          name="presiding"
          defaultValue={meeting.presiding}
          aria-describedby="presiding-error"
          required
        />
        <div id="presiding-error" aria-live="polite">
          {state.errors?.presiding?.map((error) => (
            <p key={error} className="text-red-600">{error}</p>
          ))}
        </div>
      </div>

      <div>
        <label htmlFor="conducting">Conducting</label>
        <input
          id="conducting"
          name="conducting"
          defaultValue={meeting.conducting}
          aria-describedby="conducting-error"
          required
        />
        <div id="conducting-error" aria-live="polite">
          {state.errors?.conducting?.map((error) => (
            <p key={error} className="text-red-600">{error}</p>
          ))}
        </div>
      </div>

      <div>
        <label htmlFor="announcements">Announcements (JSON)</label>
        <textarea
          id="announcements"
          name="announcements"
          defaultValue={JSON.stringify(meeting.announcements ?? [], null, 2)}
          aria-describedby="announcements-error"
        />
        <div id="announcements-error" aria-live="polite">
          {state.errors?.announcements?.map((error) => (
            <p key={error} className="text-red-600">{error}</p>
          ))}
        </div>
      </div>

      <div>
        <label htmlFor="openingHymn">Opening Hymn (JSON)</label>
        <textarea
          id="openingHymn"
          name="openingHymn"
          defaultValue={JSON.stringify(meeting.openingHymn ?? null, null, 2)}
          aria-describedby="openingHymn-error"
        />
        <div id="openingHymn-error" aria-live="polite">
          {state.errors?.openingHymn?.map((error) => (
            <p key={error} className="text-red-600">{error}</p>
          ))}
        </div>
      </div>

      <div>
        <label htmlFor="openingPrayer">Opening Prayer</label>
        <input
          id="openingPrayer"
          name="openingPrayer"
          defaultValue={meeting.openingPrayer}
          aria-describedby="openingPrayer-error"
          required
        />
        <div id="openingPrayer-error" aria-live="polite">
          {state.errors?.openingPrayer?.map((error) => (
            <p key={error} className="text-red-600">{error}</p>
          ))}
        </div>
      </div>

      <div>
        <label htmlFor="wardBusiness">Ward Business (JSON)</label>
        <textarea
          id="wardBusiness"
          name="wardBusiness"
          defaultValue={JSON.stringify(meeting.wardBusiness ?? [], null, 2)}
          aria-describedby="wardBusiness-error"
        />
        <div id="wardBusiness-error" aria-live="polite">
          {state.errors?.wardBusiness?.map((error) => (
            <p key={error} className="text-red-600">{error}</p>
          ))}
        </div>
      </div>

      <div>
        <label htmlFor="stakeBusiness">Stake Business</label>
        <select
          id="stakeBusiness"
          name="stakeBusiness"
          defaultValue={String(meeting.stakeBusiness)}
          aria-describedby="stakeBusiness-error"
        >
          <option value="true">Yes</option>
          <option value="false">No</option>
        </select>
        <div id="stakeBusiness-error" aria-live="polite">
          {state.errors?.stakeBusiness?.map((error) => (
            <p key={error} className="text-red-600">{error}</p>
          ))}
        </div>
      </div>

      <div>
        <label htmlFor="sacramentHymn">Sacrament Hymn (JSON)</label>
        <textarea
          id="sacramentHymn"
          name="sacramentHymn"
          defaultValue={JSON.stringify(meeting.sacramentHymn ?? null, null, 2)}
          aria-describedby="sacramentHymn-error"
        />
        <div id="sacramentHymn-error" aria-live="polite">
          {state.errors?.sacramentHymn?.map((error) => (
            <p key={error} className="text-red-600">{error}</p>
          ))}
        </div>
      </div>

      <div>
        <label htmlFor="speakers">Speakers (JSON)</label>
        <textarea
          id="speakers"
          name="speakers"
          defaultValue={JSON.stringify(meeting.speakers ?? [], null, 2)}
          aria-describedby="speakers-error"
        />
        <div id="speakers-error" aria-live="polite">
          {state.errors?.speakers?.map((error) => (
            <p key={error} className="text-red-600">{error}</p>
          ))}
        </div>
      </div>

      <div>
        <label htmlFor="closingHymn">Closing Hymn (JSON)</label>
        <textarea
          id="closingHymn"
          name="closingHymn"
          defaultValue={JSON.stringify(meeting.closingHymn ?? null, null, 2)}
          aria-describedby="closingHymn-error"
        />
        <div id="closingHymn-error" aria-live="polite">
          {state.errors?.closingHymn?.map((error) => (
            <p key={error} className="text-red-600">{error}</p>
          ))}
        </div>
      </div>

      <div>
        <label htmlFor="closingPrayer">Closing Prayer</label>
        <input
          id="closingPrayer"
          name="closingPrayer"
          defaultValue={meeting.closingPrayer}
          aria-describedby="closingPrayer-error"
          required
        />
        <div id="closingPrayer-error" aria-live="polite">
          {state.errors?.closingPrayer?.map((error) => (
            <p key={error} className="text-red-600">{error}</p>
          ))}
        </div>
      </div>

      {state.message && (
        <p role="alert" className="text-red-600">
          {state.message}
        </p>
      )}

      <button type="submit" disabled={isPending}>
        {isPending ? 'Saving...' : 'Update Meeting'}
      </button>

    </form>
  );
}
