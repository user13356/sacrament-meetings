
import CreateMeetingForm from './form';

export default function CreateMeetingPage() {
    return (
        <main className="mx-auto max-w-3xl p-8">
            <h1 className="mb-6 text-3xl font-bold">
                Create Sacrament Meeting
            </h1>

            <CreateMeetingForm />
        </main>
    );
}
