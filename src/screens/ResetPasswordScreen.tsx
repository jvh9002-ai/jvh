import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '@/lib/supabase';
import { Button } from '@/components/ui';

export function ResetPasswordScreen() {

  const navigate = useNavigate();

  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const [busy, setBusy] = useState(false);


  const handleReset = async (e: React.FormEvent) => {

    e.preventDefault();

    setError('');
    setSuccess('');


    if (password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }


    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }


    setBusy(true);


    const { error } = await supabase.auth.updateUser({
      password,
    });


    setBusy(false);


    if (error) {
      setError(error.message);
    } else {
      setSuccess('Password updated successfully');

      setTimeout(() => {
        navigate('/auth');
      }, 2000);
    }

  };


  return (

    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">

      <form
        onSubmit={handleReset}
        className="bg-white rounded-3xl shadow-xl p-6 w-full max-w-md space-y-4"
      >

        <h1 className="text-xl font-bold text-gray-800 text-center">
          Reset Password
        </h1>


        <input
          type="password"
          placeholder="New Password"
          value={password}
          onChange={(e)=>setPassword(e.target.value)}
          className="w-full border rounded-xl px-4 py-3"
        />


        <input
          type="password"
          placeholder="Confirm Password"
          value={confirmPassword}
          onChange={(e)=>setConfirmPassword(e.target.value)}
          className="w-full border rounded-xl px-4 py-3"
        />


        {error && (
          <div className="text-red-600 text-sm">
            {error}
          </div>
        )}


        {success && (
          <div className="text-green-600 text-sm">
            {success}
          </div>
        )}


        <Button
          type="submit"
          fullWidth
          disabled={busy}
        >
          {busy ? 'Updating...' : 'Update Password'}
        </Button>


      </form>

    </div>

  );

}
