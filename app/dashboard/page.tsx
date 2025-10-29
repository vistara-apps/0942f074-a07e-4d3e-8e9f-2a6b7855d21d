import { AppShell } from '@/components/AppShell';
import { UsageDashboard } from '@/components/UsageDashboard';

export default function DashboardPage() {
  return (
    <AppShell>
      <div className="max-w-7xl mx-auto px-6 py-xl">
        <h1 className="text-4xl font-semibold mb-xl">Dashboard</h1>
        <UsageDashboard variant="developer" />
      </div>
    </AppShell>
  );
}
