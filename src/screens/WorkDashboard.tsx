import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { supabase } from '@/lib/supabase';
import { TopBar } from '@/components/Sidebar';
import { Card, Button, Spinner } from '@/components/ui';
import type { Task } from '@/types/database';
import { CheckCircle, Clock, Briefcase } from 'lucide-react';

export function WorkDashboard() {
  const navigate = useNavigate();
  const { activeMember, members, family } = useAuth();

  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [teamMembers, setTeamMembers] = useState<any[]>([]);
  const [activities, setActivities] = useState<any[]>([]);
  const pendingTasks = tasks.filter(
  (t) => t.status !== 'completed'
);

const completedToday = tasks.filter(
  (t) =>
    t.status === 'completed' &&
    t.completed_at?.startsWith(new Date().toISOString().split('T')[0])
);

  const isOwner =
  activeMember?.role === 'owner' ||
  activeMember?.role === 'parent';
  const staffMembers = members.filter(
  (m) => m.id !== activeMember?.id
);


  useEffect(() => {
    if (!activeMember || !family) return;

    let query = supabase
  .from('tasks')
  .select(`
    *,
    members!inner(
      family_id
    )
  `)
  .eq('members.family_id', family.id)
  .order('created_at', { ascending: false });


    if (!isOwner) {
      query = query.eq('member_id', activeMember.id);
    }

    query.then(({ data }) => {
      setTasks((data as Task[]) || []);
      setLoading(false);
    });
    const loadTeam = async () => {

  const { data, error } = await supabase
    .from('members')
    .select('id, name, designation, role')
    .eq('family_id', family.id)
    .eq('role', 'staff');

  if (error) {
    console.log(error);
    return;
  }

  setTeamMembers(data || []);

};

loadTeam();
    const loadActivity = async () => {
  const { data } = await supabase
    .from('activity_logs')
    .select('*')
    .eq('family_id', family.id)
    .order('created_at', { ascending: false })
    .limit(5);

  setActivities(data || []);
};

loadActivity();

  }, [activeMember, family, isOwner]);


  const completeTask = async (task: Task) => {

    await supabase
      .from('tasks')
      .update({
        status: 'completed',
        completed_at: new Date().toISOString(),
        completed_by: activeMember?.id,
      })
      .eq('id', task.id);


    setTasks(
      tasks.map((t) =>
        t.id === task.id
          ? {
              ...t,
              status: 'completed',
              completed_at: new Date().toISOString(),
              completed_by: activeMember?.id || null,
            }
          : t
      )
    );
  };


  return (
    <div className="min-h-screen">

      <TopBar
        title="Work Dashboard"
        subtitle={
          isOwner
            ? "Manage your team's work"
            : "Your assigned work"
        }
      />


      <div className="px-5 lg:px-8 pb-8 space-y-5">
        {isOwner && (
  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

    <Card className="p-4 rounded-2xl">
      <p className="text-sm text-gray-500">
        👥 Team Members
      </p>
      <p className="text-2xl font-bold">
        {teamMembers.length}
      </p>
    </Card>

    <Card className="p-4 rounded-2xl">
      <p className="text-sm text-gray-500">
        ⏳ Pending Tasks
      </p>
      <p className="text-2xl font-bold">
        {pendingTasks.length}
      </p>
    </Card>

    <Card className="p-4 rounded-2xl">
      <p className="text-sm text-gray-500">
        ✅ Completed Today
      </p>
      <p className="text-2xl font-bold">
        {completedToday.length}
      </p>
    </Card>

  </div>
)}


        {isOwner && (
          <Card className="p-5 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-2xl">

            <div className="flex items-center gap-3">

              <Briefcase size={32}/>

              <div>
                <h2 className="text-xl font-bold">
                  Business Mode
                </h2>

              <p className="text-sm text-blue-100 mb-3">
  Team Members ({teamMembers.length})
</p>

<div className="space-y-2">

  {teamMembers.slice(0, 2).map((member) => (
  <div 
    key={member.id}
    className="flex justify-between items-center"
  >

    <div>
      <p className="font-semibold text-white">
        {member.name}
      </p>

      <p className="text-sm text-blue-100">
        {member.designation || 'Staff'}
      </p>
    </div>

  <Button
  className="bg-white/20 text-white hover:bg-white/30 border border-white/40"
  onClick={() => navigate(`/work/edit-staff/${member.id}`)}
>
  Edit
</Button>
  </div>
))}  {teamMembers.length > 2 && (
  <p className="text-sm text-blue-100">
    +{teamMembers.length - 2} more
  </p>
)}

  {teamMembers.length > 2 && (
    <p className="text-sm text-white">
      +{teamMembers.length - 2} more
    </p>
  )}

</div>

<Button
  onClick={() => navigate('/work/add-staff')}
>
  + Add Staff
</Button>
              </div>

            </div>

          </Card>
        )}



        <Card className="p-5">

          <h3 className="font-bold text-gray-900 mb-4">
            {isOwner ? "Team Work Status" : "My Work"}
          </h3>


          {loading ? (
            <div className="flex justify-center py-6">
              <Spinner/>
            </div>
          ) : tasks.length === 0 ? (

            <p className="text-sm text-gray-400">
              No work assigned yet.
            </p>

          ) : (

            <div className="space-y-3">

              {tasks.map((task)=>(
                <div
                  key={task.id}
                  className="flex items-center justify-between p-4 rounded-xl bg-gray-50"
                >

                  <div>

                    <p className="font-semibold text-gray-900">
                      {task.title}
                    </p>

                    <div className="flex items-center gap-2 text-xs text-gray-500 mt-1">

                      {task.status === 'completed'
                        ?
                        <CheckCircle size={14} className="text-green-500"/>
                        :
                        <Clock size={14}/>
                      }

                      {task.status}

                    </div>

                  </div>


                  {!isOwner && task.status !== 'completed' && (

                    <Button
                      onClick={()=>completeTask(task)}
                    >
                      Complete
                    </Button>

                  )}

                </div>
              ))}

            </div>

          )}

        </Card>

<Card className="p-5 rounded-2xl">

  <h3 className="font-bold text-gray-900 mb-4">
    Recent Activity
  </h3>

  {activities.length === 0 ? (

    <p className="text-sm text-gray-400">
      No recent activity.
    </p>

  ) : (

    <div className="space-y-3">

      {activities.map((item) => (
        <div
          key={item.id}
          className="p-3 rounded-xl bg-gray-50"
        >

          <p className="text-sm font-semibold">
            {item.description}
          </p>

          <p className="text-xs text-gray-500">
            {new Date(item.created_at).toLocaleString()}
          </p>

        </div>
      ))}

    </div>

  )}

</Card>
      </div>

    </div>
  );
}
