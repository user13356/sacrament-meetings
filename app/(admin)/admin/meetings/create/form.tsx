'use client';

import { useActionState } from 'react';
import { createMeeting } from '@/lib/actions';
import type { MeetingFormState } from '@/lib/types';

const initialState: MeetingFormState = {
    message: '',
    errors: {},
};

export default function CreateMeetingForm() {
    const [state, formAction, isPending] = useActionState(
        createMeeting,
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
                    required
                    aria-describedby="date-error"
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
                    defaultValue=""
                    required
                    aria-describedby="meetingType-error"
                >
                    <option value="" disabled>Select meeting type</option>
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
                    required
                    aria-describedby="presiding-error"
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
                    required
                    aria-describedby="conducting-error"
                />
                <div id="conducting-error" aria-live="polite">
                    {state.errors?.conducting?.map((error) => (
                        <p key={error} className="text-red-600">{error}</p>
                    ))}
                </div>
            </div>

            <div>
                <label htmlFor="announcements">Announcements</label>
                <textarea
                    id="announcements"
                    name="announcements"
                    placeholder='["Ward activity", "Upcoming event"]'
                    aria-describedby="announcements-error"
                />
                <div id="announcements-error" aria-live="polite">
                    {state.errors?.announcements?.map((error) => (
                        <p key={error} className="text-red-600">{error}</p>
                    ))}
                </div>
            </div>

            <div>
                <label htmlFor="openingHymn">Opening Hymn</label>
                <textarea
                    id="openingHymn"
                    name="openingHymn"
                    placeholder='{"number": 1, "title": "The Morning Breaks"}'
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
                    required
                    aria-describedby="openingPrayer-error"
                />
                <div id="openingPrayer-error" aria-live="polite">
                    {state.errors?.openingPrayer?.map((error) => (
                        <p key={error} className="text-red-600">{error}</p>
                    ))}
                </div>
            </div>

            <div>
                <label htmlFor="wardBusiness">Ward Business</label>
                <textarea
                    id="wardBusiness"
                    name="wardBusiness"
                    placeholder='[{"description": "Ward announcements"}]'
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
                    defaultValue="false"
                    aria-describedby="stakeBusiness-error"
                >
                    <option value="false">No</option>
                    <option value="true">Yes</option>
                </select>
                <div id="stakeBusiness-error" aria-live="polite">
                    {state.errors?.stakeBusiness?.map((error) => (
                        <p key={error} className="text-red-600">{error}</p>
                    ))}
                </div>
            </div>

            <div>
                <label htmlFor="sacramentHymn">Sacrament Hymn</label>
                <textarea
                    id="sacramentHymn"
                    name="sacramentHymn"
                    placeholder='{"number": 2, "title": "The Spirit of God"}'
                    aria-describedby="sacramentHymn-error"
                />
                <div id="sacramentHymn-error" aria-live="polite">
                    {state.errors?.sacramentHymn?.map((error) => (
                        <p key={error} className="text-red-600">{error}</p>
                    ))}
                </div>
            </div>

            <div>
                <label htmlFor="speakers">Speakers</label>
                <textarea
                    id="speakers"
                    name="speakers"
                    placeholder='[{"name":"John","topic":"Faith","type":"speaker"}]'
                    aria-describedby="speakers-error"
                />
                <div id="speakers-error" aria-live="polite">
                    {state.errors?.speakers?.map((error) => (
                        <p key={error} className="text-red-600">{error}</p>
                    ))}
                </div>
            </div>

            <div>
                <label htmlFor="closingHymn">Closing Hymn</label>
                <textarea
                    id="closingHymn"
                    name="closingHymn"
                    placeholder='{"number": 3, "title": "Now Let Us Rejoice"}'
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
                    required
                    aria-describedby="closingPrayer-error"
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

            <button
                type="submit"
                disabled={isPending}
                className="rounded-lg bg-blue-600 px-6 py-3 text-white disabled:opacity-50"
            >
                {isPending ? 'Creating Meeting...' : 'Create Meeting'}
            </button>

        </form>
    );
}