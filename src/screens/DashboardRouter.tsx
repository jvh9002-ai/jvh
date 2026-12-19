import { useAuth } from '@/context/AuthContext';
import { ParentDashboard } from '@/screens/ParentDashboard';
import { ChildDashboard } from '@/screens/ChildDashboard';
import { TeenDashboard } from '@/screens/TeenDashboard';
import { CollegeDashboard } from '@/screens/CollegeDashboard';
import { WorkDashboard } from '@/screens/WorkDashboard';

export function DashboardRouter() {
  const { activeMember, family } = useAuth();

  if (!activeMember || !family) return null;

  // Work Workspace
  if (family.mode === 'work') {
    return <WorkDashboard />;
  }

  // Family Workspace
  switch (activeMember.role) {
    case 'parent':
      return <ParentDashboard />;

    case 'child':
      return <ChildDashboard />;

    case 'teen':
      return <TeenDashboard />;

    case 'college':
      return <CollegeDashboard />;

    default:
      return <ParentDashboard />;
  }
}
