import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { supabase } from '@/lib/supabase';
import { Button, Input, Spinner } from '@/components/ui';
import { Briefcase, ArrowRight } from 'lucide-react';

export function CreateWorkspaceScreen() {
  const { user, refreshFamily } = useAuth();
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const createWork = async () => {
    if (!user || !name) return;

    setBusy(true);
    setError('');

    const { data: newWorkspace, error } = await supabase
  .from('families')
  .insert({
    name,
    owner_id: user.id,
    mode: 'work',
    is_onboarded: true,
  })
  .select()
  .single();

    if (error) {
      setError(error.message);
      setBusy(false);
      return;
    }
    const { error: memberError } = await supabase
  .from('members')
  .insert({
    family_id: newWorkspace.id,
    name: user.user_metadata?.name || 'Owner',
    role: 'staff',
    age: 25,
    avatar_emoji: '💼',
    points: 0,
  });

if (memberError) {
  setError(memberError.message);
  setBusy(false);
  return;
}

    await refreshFamily();

    setBusy(false);

    navigate('/dashboard', { replace: true });
  };


  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 via-white to-cyan-50 flex items-center justify-center p-4">

      <div className="w-full max-w-lg bg-white rounded-3xl shadow-xl p-8">

        <div className="w-16 h-16 rounded-3xl bg-teal-50 flex items-center justify-center mb-5">
          <Briefcase className="text-teal-600" size={28}/>
        </div>

        <h1 className="text-3xl font-bold text-gray-900">
          Create Work Mode
        </h1>

        <p className="text-gray-500 mt-2">
          Create your business, shop, factory or professional workspace.
        </p>


        <div className="mt-6 space-y-4">

          <Input
            label="Business Name"
            value={name}
            onChange={setName}
            placeholder="HP Supply"
          />

          {error && (
            <p className="text-sm text-red-500">
              {error}
            </p>
          )}

          <Button
            onClick={createWork}
            disabled={busy || !name}
            fullWidth
          >
            {
              busy ? <Spinner /> :
              <>
                Create Work Mode
                <ArrowRight size={16}/>
              </>
            }
          </Button>

        </div>

      </div>

    </div>
  );
}
