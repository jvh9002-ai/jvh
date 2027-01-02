import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AppLayout } from './components/AppLayout';
import { AuthScreen } from './screens/AuthScreen';
import { ResetPasswordScreen } from './screens/ResetPasswordScreen';
import { FamilySetupScreen } from './screens/FamilySetupScreen';
import { DashboardRouter } from './screens/DashboardRouter';
import { TasksScreen } from './screens/TasksScreen';
import { RewardsScreen } from './screens/RewardsScreen';
import { GrowthScoreScreen } from './screens/GrowthScoreScreen';
import { CoachScreen } from './screens/CoachScreen';
import { ProfileScreen } from './screens/ProfileScreen';
import { NotificationsScreen } from './screens/NotificationsScreen';
import { CreateWorkspaceScreen } from './screens/CreateWorkspaceScreen';
import { WorkspaceHubScreen } from './screens/WorkspaceHubScreen';
import AddStaffScreen from './screens/AddStaffScreen';
import EditStaffScreen from './screens/EditStaffScreen';
function ScrollToTop() {
  const { pathname } = useLocation();
  
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>

 <Route path="/auth" element={<AuthScreen />} />
        <Route path="/reset-password" element={<ResetPasswordScreen />} />

<Route path="/setup" element={<FamilySetupScreen />} />
        <Route path="/workspace/create" element={<CreateWorkspaceScreen />} />
        <Route path="/workspace" element={<WorkspaceHubScreen />} />
<Route path="/work/add-staff" element={<AddStaffScreen />} />
<Route path="/work/edit-staff/:id" element={<EditStaffScreen />} />
<Route path="/family/add" element={<FamilySetupScreen />} />

<Route element={<AppLayout />}>
  <Route path="/" element={<DashboardRouter />} />
  <Route path="/dashboard" element={<DashboardRouter />} />
  <Route path="/tasks" element={<TasksScreen />} />
  <Route path="/rewards" element={<RewardsScreen />} />
  
  <Route path="/growth" element={<GrowthScoreScreen />} />
  <Route path="/aicoach" element={<CoachScreen />} />
  <Route path="/family" element={<ProfileScreen />} />
  <Route path="/notifications" element={<NotificationsScreen />} />
</Route>

<Route path="*" element={<Navigate to="/" replace />} />

      </Routes>
    </BrowserRouter>
  );
}
