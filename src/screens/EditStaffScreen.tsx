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
  const deleteMember = async () => {

  if (!id) return;

  const confirmDelete = window.confirm(
    `Are you sure you want to delete "${name}"?\n\nThis action cannot be undone.`
  );

  if (!confirmDelete) return;

  const { error } = await supabase
    .from('members')
    .delete()
    .eq('id', id);

  if (error) {
    console.log(error);
    alert('Unable to delete team member.');
    return;
  }

  alert('Team member deleted successfully.');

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
        <div className="mt-8 border-t pt-6">

  <h3 className="text-red-600 font-bold mb-2">
    Danger Zone
  </h3>

  <p className="text-sm text-gray-500 mb-4">
    Deleting this team member will permanently remove them.
  </p>

  <Button
    className="bg-red-600 text-white hover:bg-red-700"
    onClick={deleteMember}
  >
    Delete Team Member
  </Button>

</div>


      </Card>

    </div>

  );
}
