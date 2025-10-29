import { AppShell } from '@/components/AppShell';
import { APIListingForm } from '@/components/APIListingForm';

export default function PublishPage() {
  return (
    <AppShell>
      <div className="max-w-4xl mx-auto px-6 py-xl">
        <h1 className="text-4xl font-semibold mb-md">Publish Your AI API</h1>
        <p className="text-text-secondary mb-xl">
          List your AI model on the marketplace and start earning from every API call.
        </p>
        <APIListingForm />
      </div>
    </AppShell>
  );
}
