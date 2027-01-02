import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Card, Button } from '@/components/ui';
import { supabase } from '@/lib/supabase';

export default function EditStaffScreen() {

  const navigate = useNavigate();
  const { id } = useParams();

  const [name, setName] = useState('');
  const [designation, setDesignation] = useState('');
  const [loading, setLoading] = useState(true);


  useEffect(() => {

    const loadMember = async () => {

      if (!id) return;

      const { data, error } = await supabase
        .from('members')
        .select('name, designation')
        .eq('id', id)
        .single();

      if (error) {
        console.log(error);
        return;
      }

      setName(data.name || '');
      setDesignation(data.designation || '');
      setLoading(false);

    };

    loadMember();

  }, [id]);


  const saveMember = async () => {

    if (!id) return;

    const { error } = await supabase
      .from('members')
      .update({
        name,
        designation,
      })
      .eq('id', id);


    if (error) {
      console.log(error);
      return;
    }

    alert('Team member updated successfully');

    navigate('/dashboard');

  };


  if (loading) {
    return (
      <div className="p-5">
        Loading...
      </div>
    );
  }


  return (

    <div className="min-h-screen p-5">

      <Card className="p-5 rounded-2xl">

        <h2 className="text-xl font-bold mb-4">
          Edit Team Member
        </h2>


        <input
          className="w-full border rounded-xl p-3 mb-3"
          placeholder="Member Name"
          value={name}
          onChange={(e)=>setName(e.target.value)}
        />


        <input
          className="w-full border rounded-xl p-3 mb-5"
          placeholder="Job / Designation"
          value={designation}
          onChange={(e)=>setDesignation(e.target.value)}
        />


        <Button onClick={saveMember}>
          Save Changes
        </Button>


      </Card>

    </div>

  );
}
