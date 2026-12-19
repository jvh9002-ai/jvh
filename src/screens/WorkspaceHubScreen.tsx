
import { useAuth } from '@/context/AuthContext';
import { useNavigate } from 'react-router-dom';

export function WorkspaceHubScreen() {
  const { user, families, setFamily } = useAuth();
  const navigate = useNavigate();
  const familyWorkspace = families.find(
  (f) => f.mode === 'family'
);

const workWorkspace = families.find(
  (f) => f.mode === 'work'
);

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-6">
      <div className="bg-white rounded-3xl shadow-md p-8 max-w-md w-full text-center">

        <h1 className="text-2xl font-bold text-gray-900">
          Welcome {user?.user_metadata?.name || 'User'} 👋
        </h1>

        <p className="text-gray-500 mt-2">
          Choose your workspace
        </p>

        <div className="mt-6 space-y-3">

  {familyWorkspace && (
    <button
     onClick={() => {
  if (!familyWorkspace) return;

  localStorage.setItem('activeWorkspaceId', familyWorkspace.id);
  setFamily(familyWorkspace);
  navigate('/dashboard');
}}
      className="w-full p-4 rounded-xl bg-teal-50 text-teal-700 font-semibold"
    >
      👨‍👩‍👧 {familyWorkspace.name}
      <div className="text-xs font-normal mt-1">
        Open Family Workspace
      </div>
    </button>
  )}


  {workWorkspace ? (
    <button
      onClick={() => {
  localStorage.setItem('activeWorkspaceId', workWorkspace.id);
  setFamily(workWorkspace);
  navigate('/dashboard');
}}
      className="w-full p-4 rounded-xl bg-blue-50 text-blue-700 font-semibold"
    >
      💼 {workWorkspace.name}
      <div className="text-xs font-normal mt-1">
        Open Work Workspace
      </div>
    </button>
  ) : (
    <button
      onClick={() => navigate('/workspace/create')}
      className="w-full p-4 rounded-xl bg-blue-50 text-blue-700 font-semibold"
    >
      💼 Create Work Workspace
    </button>
  )}

</div>
      </div>
    </div>
  );
}
