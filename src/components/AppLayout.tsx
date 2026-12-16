import { useEffect, useState } from 'react';
import { Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { Sidebar, MobileBottomNav } from '@/components/Sidebar';
import { UniversalHeader } from '@/components/UniversalHeader';
import { Spinner } from '@/components/ui';

export function AppLayout() {
  const { user, loading, family, families, activeMember, members, setActiveMember, authInitialized } = useAuth();
  const navigate = useNavigate();
  console.log("USER FAMILIES DETAIL:", JSON.stringify(families, null, 2));
  console.log("APP FAMILY:", family);
console.log("APP MEMBERS:", members);
console.log("APP ACTIVE MEMBER:", activeMember);
  const [memberLoading, setMemberLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('dashboard');

  useEffect(() => {
    // Do nothing until auth initialization is fully complete.
    // This prevents premature redirects during F5 page reloads.
    if (!authInitialized || loading) return;

    if (!user) {
      navigate('/auth', { replace: true });
      return;
    }
    if (!family) {
      navigate('/setup', { replace: true });
      return;
    }
    if (family && !family.is_onboarded) {
      navigate('/setup', { replace: true });
      return;
    }
    if (family && family.is_onboarded && members.length > 0 && !activeMember) {
      setActiveMember(members[0]);
    }
    setMemberLoading(false);
  }, [authInitialized, loading, user, family, members, activeMember, setActiveMember, navigate]);

  if (loading || !authInitialized || memberLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <Spinner className="h-8 w-8" />
      </div>
    );
  }

 if (!user) {
  navigate('/auth', { replace: true });
  return null;
}

if (!family || !family.is_onboarded) {
  navigate('/setup', { replace: true });
  return null;
}

if (!activeMember) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <Spinner className="h-8 w-8" />
    </div>
  );
}
  return (
    <div className="flex min-h-screen bg-gray-50">
   <Sidebar
  role={activeMember.role}
/>
      <main className="flex-1 min-w-0">
        <UniversalHeader />
        <div className="pb-20 lg:pb-0">
          <Outlet />
        </div>
      </main>
      <MobileBottomNav role={activeMember.role} />
    </div>
  );
}
