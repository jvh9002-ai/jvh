import React, { useState } from 'react';
import { supabase } from '../lib/supabase';
import { TASK_TEMPLATES, TaskTemplate } from '../data/taskTemplates';
import { Calendar, CheckSquare, Sparkles, X, Layers } from 'lucide-react';

interface Member {
  id: string;
  name: string;
}

interface BulkTaskModalProps {
  familyId: string;
  adminMemberId?: string; // Current logged-in Admin ki ID
  members: Member[];
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
  isWorkMode: boolean;
}

type ModeType = 'single' | 'weekly' | 'monthly' | 'custom';

export const BulkTaskModal: React.FC<BulkTaskModalProps> = ({
  familyId,
  adminMemberId,
  members,
  isOpen,
  onClose,
  onSuccess,
  isWorkMode,
}) => {
  const [selectedMemberId, setSelectedMemberId] = useState<string>('ALL');
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<string>('personal');
  const [points, setPoints] = useState<number>(10);
  const [taskTime, setTaskTime] = useState('');
  const [location, setLocation] = useState('');
  const [notes, setNotes] = useState('');
  const [mode, setMode] = useState<ModeType>('weekly');
  const [workRepeat, setWorkRepeat] = useState('once');
  const [startDate, setStartDate] = useState<string>(new Date().toISOString().split('T')[0]);
  const [endDate, setEndDate] = useState<string>(new Date().toISOString().split('T')[0]);

  const [includeSaturday, setIncludeSaturday] = useState<boolean>(true);
  const [includeSunday, setIncludeSunday] = useState<boolean>(true);
  const [loading, setLoading] = useState(false);
  const [ageFilter, setAgeFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
const filteredTemplates = TASK_TEMPLATES.filter((tpl) => {
  const matchAge =
    ageFilter === 'all' ||
    tpl.ageGroup === ageFilter ||
    tpl.ageGroup === 'all';

  const matchSearch =
    tpl.title.toLowerCase().includes(searchTerm.toLowerCase());

  const matchCategory =
    categoryFilter === 'all' ||
    tpl.category === categoryFilter;

  return matchAge && matchSearch && matchCategory;
});
  if (!isOpen) return null;

  const handleSelectTemplate = (template: TaskTemplate) => {
    setTitle(template.title);
    setCategory(template.category || 'personal');
    setPoints(template.points);
  };

  const handleCreateBulkTasks = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    setLoading(true);
    try {
      const targetMemberIds =
        selectedMemberId === 'ALL'
          ? members.map((m) => m.id)
          : [selectedMemberId];

      const tasksToInsert: any[] = [];
      let start = new Date(startDate);
      let totalDays = 1;

      if (workRepeat === 'once') {
  totalDays = 1;
  start = new Date(startDate);

} else if (workRepeat === 'daily') {
  totalDays = 1;
  start = new Date(startDate);

} else if (workRepeat === 'weekly') {
  totalDays = 7;
  start = new Date(startDate);

} else if (workRepeat === 'monthly') {
  totalDays = 30;
  start = new Date(startDate);
}
      for (let i = 0; i < totalDays; i++) {
        const currentDate = new Date(start);
        currentDate.setDate(start.getDate() + i);
        const checkDate = new Date(currentDate);

const [hours, minutes] = taskTime.split(':');

checkDate.setHours(
  Number(hours),
  Number(minutes),
  0,
  0
);

if (checkDate < new Date()) {
  alert("⚠️ Task date and time already passed. Please select future date and time.");
  setLoading(false);
  return;
}
        if (mode === 'custom' && currentDate > new Date(endDate)) {
          break;
        }

        const dayOfWeek = currentDate.getDay();

        if (dayOfWeek === 6 && !includeSaturday) continue;
        if (dayOfWeek === 0 && !includeSunday) continue;

        const dateString = currentDate.toISOString().split('T')[0];

        for (const memberId of targetMemberIds) {
          // Database Schema Mismatch Fixed Here:
          tasksToInsert.push({
            member_id: memberId,
            workspace_id: familyId,
            title,
            category: category || 'personal',
            points,
            status: 'pending',
            due_date: dateString,
            task_time: taskTime || null,
            repeat_type: isWorkMode ? workRepeat : mode,
            location: location || null,
            notes: notes || null,
            assigned_by: adminMemberId || null,
            workspace_id: familyId,
          });
        }
      }

      if (tasksToInsert.length > 0) {
        const { error } = await supabase.from('tasks').insert(tasksToInsert);
        if (error) throw error;
      }

      onSuccess();
      onClose();
    } catch (err) {
      console.error('Error creating bulk tasks:', err);
      alert('Failed to generate bulk tasks. Database insertion error.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto p-6">
        <div className="flex items-center justify-between pb-4 border-b">
          <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
            <Layers className="w-6 h-6 text-indigo-600" /> Bulk Task Scheduler
          </h2>
          <button
            onClick={onClose}
            className="p-1.5 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Task Library */}
        {!isWorkMode && (
        <div className="mt-4">
          <label className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2 block flex items-center gap-1">
            <Sparkles className="w-4 h-4 text-amber-500" /> Readymade Task Library
          </label>
          <input
  type="text"
  placeholder="🔍 Search task..."
  value={searchTerm}
  onChange={(e) => setSearchTerm(e.target.value)}
  className="w-full mb-3 px-3 py-2 border border-gray-300 rounded-xl text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
/>
          <div className="flex flex-wrap gap-2 mb-3">
  {[
    'all',
    '5-8',
    '9-12',
    '13-17',
    '18-24',
    '25-45',
    '45+',
    'admin',
  ].map((age) => (
    <button
      key={age}
      type="button"
      onClick={() => setAgeFilter(age)}
      className={`px-3 py-1 rounded-xl text-xs font-semibold ${
        ageFilter === age
          ? 'bg-indigo-600 text-white'
          : 'bg-gray-100 text-gray-600'
      }`}
    >
      {age === 'all' ? 'All Ages' : age}
    </button>
  ))}
</div>
        <div className="columns-2 md:columns-4 gap-2 space-y-2">
            <div className="mt-3">
  <label className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2 block">
    📂 Category
  </label>

  <div className="flex flex-wrap gap-2">
    {[
      { value: 'all', label: 'All' },
      { value: 'learning', label: '📚 Learning' },
      { value: 'health', label: '💪 Health' },
      { value: 'discipline', label: '🎯 Discipline' },
      { value: 'skills', label: '🛠 Skills' },
      { value: 'career', label: '💼 Career' },
      { value: 'family', label: '❤️ Family' },
      { value: 'finance', label: '💰 Finance' },
      { value: 'business', label: '🏢 Business' },
      { value: 'personal', label: '🌱 Personal' },
    ].map((cat) => (
      <button
        key={cat.value}
        type="button"
        onClick={() => setCategoryFilter(cat.value)}
        className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
          categoryFilter === cat.value
            ? 'bg-indigo-600 text-white'
            : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
        }`}
      >
        {cat.label}
      </button>
    ))}
  </div>
</div>
            {filteredTemplates.map((tpl) => (
  <button
    key={tpl.id}
    type="button"
    onClick={() => handleSelectTemplate(tpl)}
  className="break-inside-avoid mb-2 w-full p-2 bg-gray-50 hover:bg-indigo-50 hover:border-indigo-300 border border-gray-200 rounded-xl text-left transition"
  >
    <div className="text-base mb-0.5">
      {tpl.icon}
    </div>

    <div className="font-semibold text-sm text-gray-800">
  {tpl.title}
</div>

{tpl.description && (
  <div className="text-xs text-gray-500 mt-1">
    {tpl.description}
  </div>
)}

<div className="text-xs text-gray-500 mt-1">
  📂 {tpl.category}
</div>

<div className="text-xs text-gray-500">
  👦 Age: {tpl.ageGroup}
</div>

{tpl.difficulty && (
  <div className="text-xs text-gray-500">
    🟢 {tpl.difficulty}
  </div>
)}

{tpl.estimatedMinutes && (
  <div className="text-xs text-gray-500">
    ⏱ {tpl.estimatedMinutes} min
  </div>
)}

{tpl.frequency && (
  <div className="text-xs text-gray-500">
    📅 {tpl.frequency}
  </div>
)}

<div className="text-xs font-bold text-indigo-600 mt-1">
  ⭐ {tpl.points} Points
</div>
  </button>
))}          </div>
        </div>
      )}

        <form onSubmit={handleCreateBulkTasks} className="mt-6 space-y-4">
          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1">
              Task Title
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Delivery, Patient Medicine, Customer Follow-up"
              className="w-full px-3 py-2 border border-gray-300 rounded-xl text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
              required
            />
          </div>
          <div>
  <label className="block text-xs font-bold text-gray-700 mb-1">
    ⏰ Task Time (AM/PM)
  </label>

  <input
    type="time"
    title="Select time (example: 10:30 AM)"
    value={taskTime}
    onChange={(e) => setTaskTime(e.target.value)}
    className="w-full px-3 py-2 border border-gray-300 rounded-xl text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
  />
</div>
          <div>
  <label className="block text-xs font-bold text-gray-700 mb-1">
    📍 Location
  </label>

  <input
    type="text"
    value={location}
    onChange={(e) => setLocation(e.target.value)}
    placeholder="e.g. ABC Hospital"
    className="w-full px-3 py-2 border border-gray-300 rounded-xl text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
  />
</div>

<div>
  <label className="block text-xs font-bold text-gray-700 mb-1">
    📝 Notes
  </label>

  <textarea
    rows={3}
    value={notes}
    onChange={(e) => setNotes(e.target.value)}
    placeholder="e.g. Collect payment"
    className="w-full px-3 py-2 border border-gray-300 rounded-xl text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
  />
</div>
          

          <div className="grid grid-cols-2 gap-4">
            {!isWorkMode && (
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">
                Reward Points
              </label>
              <input
                type="number"
                min="1"
                value={points}
                onChange={(e) => setPoints(Number(e.target.value))}
                className="w-full px-3 py-2 border border-gray-300 rounded-xl text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
                required
              />
            </div>
      )}

            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">
                Assign To Member
              </label>
              <select
                value={selectedMemberId}
                onChange={(e) => setSelectedMemberId(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-xl text-sm focus:ring-2 focus:ring-indigo-500 outline-none bg-white"
              >
                <option value="ALL">All Members</option>
                {members.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.name}
                  </option>
                ))}
              </select>
            </div>
          </div>
{isWorkMode && (
  <div>
    <label className="block text-xs font-bold text-gray-700 mb-2">
      🔁 Repeat
    </label>

    <div className="grid grid-cols-4 gap-2">
      {[
        { id: 'once', label: 'Once' },
        { id: 'daily', label: 'Daily' },
        { id: 'weekly', label: 'Weekly' },
        { id: 'monthly', label: 'Monthly' },
      ].map((opt) => (
        <button
          key={opt.id}
          type="button"
          onClick={() => setWorkRepeat(opt.id)}
          className={`py-2 px-3 text-xs font-semibold rounded-xl border transition ${
            workRepeat === opt.id
              ? 'bg-indigo-600 text-white border-indigo-600'
              : 'bg-gray-50 text-gray-700 border-gray-200'
          }`}
        >
          {opt.label}
        </button>
      ))}
    </div>
  </div>
)}
          {!isWorkMode && (
                   <div>
            <label className="block text-xs font-bold text-gray-700 mb-2 flex items-center gap-1">
              <Calendar className="w-4 h-4 text-indigo-600" /> Schedule Duration Option
            </label>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
              {[
                { id: 'single', label: '1. Single Day' },
                { id: 'weekly', label: '2. Weekly (7 Days)' },
                { id: 'monthly', label: '3. Monthly (30 Days)' },
                { id: 'custom', label: '4. Custom Dates' },
              ].map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setMode(opt.id as ModeType)}
                  className={`py-2 px-3 text-xs font-semibold rounded-xl border transition text-center ${
                    mode === opt.id
                      ? 'bg-indigo-600 text-white border-indigo-600 shadow-sm'
                      : 'bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        )}
          {mode === 'custom' && (
            <div className="grid grid-cols-2 gap-4 bg-indigo-50/50 p-3 rounded-xl border border-indigo-100">
              <div>
                <label className="block text-xs font-bold text-indigo-900 mb-1">Start Date</label>
                <input
                  type="date"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  className="w-full px-3 py-1.5 border border-indigo-200 rounded-lg text-xs bg-white outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-indigo-900 mb-1">End Date</label>
                <input
                  type="date"
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                  className="w-full px-3 py-1.5 border border-indigo-200 rounded-lg text-xs bg-white outline-none"
                />
              </div>
            </div>
          )}

          {mode !== 'single' && (
            <div className="bg-amber-50 border border-amber-200 p-3 rounded-xl">
              <label className="text-xs font-bold text-amber-900 block mb-1.5">
                Weekend Inclusion Options
              </label>
              <div className="flex gap-6">
                <label className="flex items-center gap-2 text-xs font-medium text-amber-900 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={includeSaturday}
                    onChange={(e) => setIncludeSaturday(e.target.checked)}
                    className="rounded text-indigo-600 focus:ring-indigo-500 w-4 h-4"
                  />
                  Include Saturdays
                </label>
                <label className="flex items-center gap-2 text-xs font-medium text-amber-900 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={includeSunday}
                    onChange={(e) => setIncludeSunday(e.target.checked)}
                    className="rounded text-indigo-600 focus:ring-indigo-500 w-4 h-4"
                  />
                  Include Sundays
                </label>
              </div>
            </div>
          )}

          <div className="flex justify-end gap-3 pt-4 border-t">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs font-semibold text-gray-600 bg-gray-100 hover:bg-gray-200 rounded-xl"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="px-5 py-2 text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 rounded-xl shadow-sm flex items-center gap-1.5"
            >
              <CheckSquare className="w-4 h-4" />
              {loading ? 'Generating Tasks...' : 'Generate Tasks'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
