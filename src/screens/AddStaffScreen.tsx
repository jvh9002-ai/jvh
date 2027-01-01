
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, Button } from '@/components/ui';
import { useAuth } from '@/context/AuthContext';
import { supabase } from '@/lib/supabase';

export default function AddStaffScreen() {

  const navigate = useNavigate();

 const [name, setName] = useState('');
const [designation, setDesignation] = useState('');

  const { family } = useAuth();

const saveMember = async () => {

  console.log('Save clicked');
  console.log('Family:', family);

 if (!name || !designation || !family) {
  alert('Please fill all fields.');
  return;
}

 const { data, error } = await supabase
  .from('members')
  .insert({
    family_id: family.id,
    name,
    role: 'staff',
    designation,
  })
  .select();

  console.log('Data:', data);
  console.log('Error:', error);

  if (error) {
    alert(error.message);
    return;
  }

  alert('Staff added successfully');

  navigate('/dashboard');
};

  return (
    <div className="min-h-screen p-5">

      <Card className="p-5 rounded-2xl">

        <h2 className="text-xl font-bold mb-4">
          Add Team Member
        </h2>

        <p className="text-sm text-gray-500 mb-5">
          Add staff or team members.
        </p>


        <input
          className="w-full border rounded-xl p-3 mb-3"
          placeholder="Member Name"
          value={name}
          onChange={(e)=>setName(e.target.value)}
        />


       <input
  className="w-full border rounded-xl p-3 mb-5"
  placeholder="Job / Designation (Driver, Polisher, Glass Worker...)"
  value={designation}
  onChange={(e)=>setDesignation(e.target.value)}
/>


        <Button onClick={saveMember}>
          Save Member
        </Button>


      </Card>

    </div>
  );
}
