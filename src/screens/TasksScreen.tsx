import { useEffect, useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { supabase } from '@/lib/supabase';
import { TopBar } from '@/components/Sidebar';
import { Card, Button, Badge, Spinner } from '@/components/ui';
import type { Task, TaskCategory } from '@/types/database';
import { CheckCircle, Circle, Trash2, Filter, Layers } from 'lucide-react';
import { BulkTaskModal } from '@/components/BulkTaskModal';

const categories: { value: TaskCategory; label: string; emoji: string }[] = [
  { value: 'learning', label: 'Learning', emoji: '📚' },
  { value: 'health', label: 'Health', emoji: '💪' },
  { value: 'discipline', label: 'Discipline', emoji: '🎯' },
  { value: 'kindness', label: 'Kindness', emoji: '💝' },
  { value: 'creativity', label: 'Creativity', emoji: '🎨' },
  { value: 'skills', label: 'Skills', emoji: '🛠️' },
  { value: 'career', label: 'Career', emoji: '💼' },
  { value: 'family', label: 'Family', emoji: '👨‍👩‍👧' },
  { value: 'personal', label: 'Personal', emoji: '🌱' },
];

export function TasksScreen() {
  const { activeMember, members, family } = useAuth();

const isWorkMode = family?.mode === 'work';
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [showAdd, setShowAdd] = useState(false);
  const [filter, setFilter] = useState<string>('all');
  const [memberId, setMemberId] = useState(activeMember?.id ?? '');
useEffect(() => {
  if (activeMember) {
    setMemberId(activeMember.id);
  }
}, [activeMember]);
  const currentMember = members.find((m) => m.id === memberId) || activeMember;
  const canCreateTask =
  isWorkMode
    ? activeMember?.role === 'owner'
    : activeMember?.role === 'parent';

  useEffect(() => {
    if (!currentMember || !family) return;
    setLoading(true);
    supabase
  .from('tasks')
  .select('*')
  .eq('member_id', currentMember.id)
  .eq('workspace_id', family?.id)
  .order('created_at', { ascending: false })
      .then(({ data }) => { setTasks((data as Task[]) || []); setLoading(false); });
 }, [currentMember, family?.id]);
  const toggleTask = async (task: Task) => {
    const newStatus = task.status === 'completed' ? 'pending' : 'completed';
    
    await supabase
      .from('tasks')
      .update({
        status: newStatus,
        completed_at: newStatus === 'completed' ? new Date().toISOString() : null,
        completed_by: newStatus === 'completed' ? currentMember?.id : null,
      })
      .eq('id', task.id);

    setTasks(
      tasks.map((t) =>
        t.id === task.id
          ? {
              ...t,
              status: newStatus,
              completed_at: newStatus === 'completed' ? new Date().toISOString() : null,
              completed_by: newStatus === 'completed' ? currentMember?.id : null,
            }
          : t
      )
    );

    if (newStatus === 'completed' && currentMember) {
      const isWork = family?.mode === 'work';
      const newPoints = currentMember.points + task.points;
     if (!isWork) {
  await supabase
    .from('members')
    .update({ points: newPoints })
    .eq('id', currentMember.id);
}
const today = new Date().toISOString().split('T')[0];

const { data: existing } = await supabase
  .from('activity_logs')
  .select('id')
  .eq('member_id', currentMember.id)
  .eq('event_type', 'task_completed')
  .eq('title', task.title)
  .gte('created_at', `${today}T00:00:00`)
  .lte('created_at', `${today}T23:59:59`)
  .maybeSingle();

if (existing) {
  return;
}
      if (family) {
        await supabase.from('activity_logs').insert({
          family_id: family.id,
          member_id: currentMember.id,
          event_type: 'task_completed',
          title: task.title,
          description: `${currentMember.name} completed this task`,
          points: task.points,
        });
      }
      // Create notification for parent/admin

const receiver = isWork
  ? members.find((m) => m.role === 'owner')
  : members.find((m) => m.role === 'parent');

if (family && parent) {
  await supabase.from('notifications').insert({
    family_id: family.id,
    receiver_member_id: receiver.id,
    sender_member_id: currentMember.id,
    task_id: task.id,
    type: 'task_completed',
    title: 'Task Completed ✅',
   message: isWork
  ? `${currentMember.name} completed "${task.title}".`
  : `${currentMember.name} completed "${task.title}" and earned ${task.points} points.`,
  });
}
    } else if (currentMember) {
      const newPoints = Math.max(0, currentMember.points - task.points);
      await supabase.from('members').update({ points: newPoints }).eq('id', currentMember.id);
    }
  };

  const deleteTask = async (task: Task) => {
    await supabase.from('tasks').delete().eq('id', task.id);
    setTasks(tasks.filter((t) => t.id !== task.id));
  };

  const filtered = filter === 'all' ? tasks : filter === 'pending' ? tasks.filter((t) => t.status === 'pending') : tasks.filter((t) => t.status === 'completed');

  return (
    <div className="min-h-screen">
      <TopBar
  title="Tasks"
  subtitle={
    canCreateTask
      ? (isWorkMode ? 'Create and assign work tasks' : 'Create and assign family tasks')
      : 'Your tasks and missions'
  }
  right={
    canCreateTask ? (
            <Button
  onClick={() => setShowAdd(true)}
  className="rounded-xl shadow-sm hover:shadow-md transition-all"
>
  <Layers size={16} /> Bulk Scheduler / New Task
</Button>
          ) : null
        }
      />

      <div className="px-5 lg:px-8 pb-8 space-y-4">
       {/* Member selector (owner/parent only) */}
{canCreateTask && members.length > 0 && (
          <Card className="p-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">Viewing tasks for</label>
            <div className="flex flex-wrap gap-2">
              {members.map((m) => (
                <button
                  key={m.id}
                  onClick={() => setMemberId(m.id)}
                  className={`flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-medium transition-all ${
                    memberId === m.id ? 'bg-teal-50 text-teal-700 ring-1 ring-teal-200' : 'bg-gray-50 text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  <span>{m.avatar_emoji}</span> {m.name}
                </button>
              ))}
            </div>
          </Card>
        )}

        {/* Filter */}
        <div className="flex items-center gap-2">
          <Filter className="text-gray-400" size={16} />
          {['all', 'pending', 'completed'].map((f) => (
  <button
    key={f}
    onClick={() => setFilter(f)}
    className={`rounded-xl px-4 py-2 text-sm font-semibold capitalize transition-all ${
      filter === f
        ? 'bg-teal-600 text-white shadow-sm'
        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
    }`}
  >
    {f}
  </button>
))}
        </div>

        {/* Task list */}
        <div className="space-y-2">
          {loading && <div className="flex justify-center py-8"><Spinner /></div>}
          {!loading && filtered.length === 0 && (
            <Card className="p-8 text-center rounded-2xl border border-gray-100 shadow-sm">
  <div className="text-4xl mb-3">🎯</div>
  <p className="text-gray-700 font-semibold">
    No tasks yet
  </p>
  <p className="text-gray-400 text-sm mt-1">
    Create a task and start earning points!
  </p>
</Card>
          )}
          {filtered.map((task) => {
            const cat = categories.find((c) => c.value === task.category);
            return (
              <Card
  key={task.id}
  className="p-4 flex items-center gap-3 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all"
>
                <button
  onClick={() => toggleTask(task)}
  className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 transition-all shadow-sm ${
    task.status === 'completed'
      ? 'bg-green-500 text-white shadow-green-200'
      : 'border-2 border-gray-300 hover:border-teal-400 hover:bg-teal-50'
  }`}
>
                  {task.status === 'completed' ? <CheckCircle size={18} /> : <Circle size={16} className="text-gray-300" />}
                </button>
                <div className="flex-1 min-w-0">
                  <p className={`text-sm font-medium ${task.status === 'completed' ? 'text-gray-400 line-through' : 'text-gray-800'}`}>
                    {task.title}
                  </p>
                  {task.due_date && (
  <p className="text-xs text-gray-500">
    📅 {new Date(task.due_date).toLocaleDateString([], {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    })}
  </p>
)}
                {task.task_time && (
  <p className="text-xs text-gray-500">
    ⏰ {new Date(`1970-01-01T${task.task_time}`).toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
    })}
  </p>
)}
                  {task.status === 'completed' && task.completed_at && (
  <p className="text-xs text-green-600">
    ✅ Completed: {new Date(task.completed_at).toLocaleString([], {
      day: '2-digit',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit',
    })}
  </p>
)}
                  {task.repeat_type && task.repeat_type !== 'once' && (
  <p className="text-xs text-gray-500">
    🔁 {task.repeat_type}
  </p>
)}
                  {task.location && (
  <p className="text-xs text-gray-500">
    📍 {task.location}
  </p>
)}

{task.notes && (
  <p className="text-xs text-gray-500">
    📝 {task.notes}
  </p>
)}
                  <p className="text-xs text-gray-400">{cat?.emoji} {task.category}</p>
                </div>
                {!isWorkMode && (
  <Badge color="bg-amber-50 text-amber-700 shadow-sm">
    ⭐ {task.points} pts
  </Badge>
)}

                <button onClick={() => deleteTask(task)} className="text-gray-300 hover:text-red-500 transition-colors">
                  <Trash2 size={16} />
                </button>
              </Card>
            );
          })}
        </div>
      </div>

      {/* Bulk Task Modal Component */}
      <BulkTaskModal
        familyId={family?.id || ''}
        adminMemberId={currentMember?.id}
        members={members}
        isOpen={showAdd}
        onClose={() => setShowAdd(false)}
        onSuccess={() => {
          // Refresh tasks list after successful creation
          if (currentMember) {
            supabase.from('tasks').select('*').eq('member_id', currentMember.id).order('created_at', { ascending: false })
              .then(({ data }) => setTasks((data as Task[]) || []));
          }
        }}
        isWorkMode={isWorkMode}
      />
    </div>
  );
}
