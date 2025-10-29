import { AppShell } from '@/components/AppShell';
import { APIDetails } from '@/components/APIDetails';

export default async function APIDetailPage({ 
  params 
}: { 
  params: Promise<{ id: string }> 
}) {
  const { id } = await params;
  
  return (
    <AppShell>
      <APIDetails apiId={id} />
    </AppShell>
  );
}
