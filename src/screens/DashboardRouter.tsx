import { useAuth } from '@/context/AuthContext';
import { useTranslation } from 'react-i18next';
import { ParentDashboard } from '@/screens/ParentDashboard';
import { ChildDashboard } from '@/screens/ChildDashboard';
import { TeenDashboard } from '@/screens/TeenDashboard';
import { CollegeDashboard } from '@/screens/CollegeDashboard';
import { WorkDashboard } from '@/screens/WorkDashboard';

export function DashboardRouter() {
  const { activeMember } = useAuth();

  if (!activeMember) return null;

  switch (activeMember.role) {
    case 'parent':
      return <ParentDashboard />;
    case 'child':
      return <ChildDashboard />;
    case 'teen':
      return <TeenDashboard />;
    case 'college':
      return <CollegeDashboard />;
    case 'staff':
  return <WorkDashboard />;
    default:
      return <ParentDashboard />;
  }
}
