import { useEffect, useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { supabase } from '@/lib/supabase';
import { TopBar } from '@/components/Sidebar';
import { Card, ScoreRing, ProgressBar, Badge } from '@/components/ui';
import { computeGrowthScores, overallScore } from '@/lib/growth';
import type { Task, GrowthScores } from '@/types/database';
import { TrendingUp, Award, Star } from 'lucide-react';

const scoreMeta: Record<keyof GrowthScores, { emoji: string; color: string; desc: string }> = {
  learning: { emoji: '📚', color: '#0d9488', desc: 'Study habits and knowledge growth' },
  health: { emoji: '💪', color: '#eab308', desc: 'Physical activity and wellness' },
  discipline: { emoji: '🎯', color: '#3b82f6', desc: 'Consistency and daily habits' },
  skills: { emoji: '🛠️', color: '#8b5cf6', desc: 'Skill-building and practice' },
  confidence: { emoji: '✨', color: '#ec4899', desc: 'Personal growth and creativity' },
};

export function GrowthScoreScreen() {
  const { activeMember, members } = useAuth();
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [activityLogs, setActivityLogs] = useState<any[]>([]);
  const [allScores, setAllScores] = useState<Record<string, { scores: GrowthScores; tasks: Task[] }>>({});

  useEffect(() => {
    if (!activeMember) return;
    setLoading(true);
    supabase.from('tasks').select('*').eq('member_id', activeMember.id).order('created_at', { ascending: false })
      .then(({ data }) => { setTasks((data as Task[]) || []); setLoading(false); });
  }, [activeMember]);
  useEffect(() => {
  if (!activeMember) return;

  supabase
    .from('activity_logs')
    .select('*')
    .eq('member_id', activeMember.id)
    .eq('event_type', 'task_completed')
    .order('created_at', { ascending: false })
    .then(({ data }) => {
      setActivityLogs(data || []);
    });

}, [activeMember]);

  useEffect(() => {
    members.forEach(async (m) => {
      const { data } = await supabase.from('tasks').select('*').eq('member_id', m.id);
      const t = (data as Task[]) || [];
      setAllScores((prev) => ({ ...prev, [m.id]: { scores: computeGrowthScores(t), tasks: t } }));
    });
  }, [members]);

  if (!activeMember) return null;
  const scores = computeGrowthScores(tasks);
  const score = overallScore(scores);
  const completed = tasks.filter((t) => t.status === 'completed').length;
  const total = tasks.length;
  const now = new Date();

const weeklyCompleted = activityLogs.filter((log) => {
  const date = new Date(log.created_at);
  const diff =
    (now.getTime() - date.getTime()) /
    (1000 * 60 * 60 * 24);

 return diff >= 0 && diff <= 7;
}).length;


const monthlyCompleted = activityLogs.filter((log) => {
  const date = new Date(log.created_at);

  return (
    date.getMonth() === now.getMonth() &&
    date.getFullYear() === now.getFullYear()
  );
}).length;
  const completionDates = [
  ...new Set(
    activityLogs.map((log) =>
      new Date(log.created_at).toISOString().split('T')[0]
    )
  )
].sort().reverse();

let currentStreak = 0;

let checkDate = new Date();

for (let i = 0; i < completionDates.length; i++) {
  const date = checkDate.toISOString().split('T')[0];

  if (completionDates.includes(date)) {
    currentStreak++;
    checkDate.setDate(checkDate.getDate() - 1);
  } else {
    break;
  }
}
  const totalCompletedTasks = activityLogs.length;

const achievements = [
  {
    title: "First Step",
    emoji: "🥇",
    unlocked: totalCompletedTasks >= 1,
  },
  {
    title: "Task Master",
    emoji: "⭐",
    unlocked: totalCompletedTasks >= 50,
  },
  {
    title: "7 Day Warrior",
    emoji: "🔥",
    unlocked: currentStreak >= 7,
  },
];



  return (
    <div className="min-h-screen">
      <TopBar title="Growth Score" subtitle={`${activeMember.name}'s growth across all areas`} />

      <div className="px-5 lg:px-8 pb-8 space-y-6">
        {/* Overall score */}
        <Card className="p-6 rounded-2xl border border-teal-100 bg-gradient-to-br from-teal-50 via-white to-emerald-50 shadow-sm">
          <div className="flex flex-col lg:flex-row items-center gap-6">
            <div className="flex flex-col items-center">
              <ScoreRing value={score} size={130} label="Overall" color="#0d9488" />
              <p className="text-4xl font-bold text-gray-900 mt-3">{score}%</p>
              <Badge color="bg-teal-50 text-teal-700 mt-1">{completed}/{total} tasks completed</Badge>
            </div>
            <div className="flex-1 w-full space-y-3">
              {(Object.keys(scoreMeta) as (keyof GrowthScores)[]).map((key) => {
                const meta = scoreMeta[key];
                const val = scores[key];
                return (
                  <div key={key} className="flex items-center gap-3">
                    <span className="text-2xl w-8 text-center">{meta.emoji}</span>
                    <div className="flex-1">
                      <div className="flex justify-between text-sm mb-1">
                        <span className="font-medium text-gray-700 capitalize">{key}</span>
                        <span className="font-bold text-gray-900">{val}%</span>
                      </div>
                      <div className="h-3 rounded-full bg-gray-100 overflow-hidden">
                        <div className="h-full rounded-full transition-all duration-500 ease-out shadow-sm" style={{ width: `${val}%`, backgroundColor: meta.color }} />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </Card>

        {/* Category details */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {(Object.keys(scoreMeta) as (keyof GrowthScores)[]).map((key) => {
            const meta = scoreMeta[key];
            const val = scores[key];
            const catTasks = tasks.filter((t) => {
              const map: Record<string, string> = { kindness: 'discipline', creativity: 'confidence', family: 'discipline', career: 'skills', personal: 'confidence' };
              return (map[t.category] ?? t.category) === key;
            });
            const catDone = catTasks.filter((t) => t.status === 'completed').length;
            return (
              <Card key={key} className="p-5 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all">
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-3xl">{meta.emoji}</span>
                  <div>
                    <h3 className="font-bold text-gray-900 capitalize">{key}</h3>
                    <p className="text-xs text-gray-500">{meta.desc}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <ScoreRing value={val} size={56} color={meta.color} />
                  <div className="text-sm space-y-1">
  <p className="flex items-center gap-1">
    <span className="font-bold text-gray-900">
      {catDone}
    </span>
    <span className="text-gray-500">
      completed
    </span>
  </p>

  <p className="text-xs text-gray-400">
    {catTasks.length} total tasks
  </p>
</div>
                </div>
              </Card>
            );
          })}
        </div>
        {/* Weekly Summary */}
<Card className="p-5 rounded-2xl border border-blue-100 bg-gradient-to-br from-blue-50 via-white to-indigo-50 shadow-sm">

  <div className="flex items-center gap-3 mb-4">
    <TrendingUp className="text-blue-500" size={24} />
    <h3 className="font-bold text-gray-900">
      This Week Summary
    </h3>
  </div>

  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">

    <div className="p-4 rounded-xl bg-white border border-gray-100">
      <p className="text-sm text-gray-500">
        ✅ Tasks Completed
      </p>
      <p className="text-3xl font-bold text-gray-900 mt-1">
        {weeklyCompleted}
      </p>
    </div>


    <div className="p-4 rounded-xl bg-white border border-gray-100">
      <p className="text-sm text-gray-500">
        ⭐ Total Points
      </p>
      <p className="text-3xl font-bold text-gray-900 mt-1">
        {activeMember.points || 0}
      </p>
    </div>


    <div className="p-4 rounded-xl bg-white border border-gray-100">
      <p className="text-sm text-gray-500">
        🔥 Current Streak
      </p>
      <p className="text-3xl font-bold text-gray-900 mt-1">
        {currentStreak}
      </p>
    </div>

  </div>

</Card>
{/* Habit Progress */}
<Card className="p-5 rounded-2xl border border-teal-100 bg-gradient-to-br from-teal-50 via-white to-emerald-50 shadow-sm">
  <div className="flex items-center gap-3 mb-4">
    <TrendingUp className="text-teal-500" size={24} />
    <h3 className="font-bold text-gray-900">Habit Progress</h3>
  </div>

  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">

    <div className="p-4 rounded-xl bg-white border border-gray-100">
      <p className="text-sm text-gray-500">📅 This Week</p>
      <p className="text-3xl font-bold text-gray-900 mt-1">
        {weeklyCompleted}
      </p>
      <p className="text-xs text-gray-500">
        tasks completed
      </p>
    </div>


    <div className="p-4 rounded-xl bg-white border border-gray-100">
      <p className="text-sm text-gray-500">📆 This Month</p>
      <p className="text-3xl font-bold text-gray-900 mt-1">
        {monthlyCompleted}
      </p>
      <p className="text-xs text-gray-500">
        tasks completed
      </p>
    </div>
    {/* Current Streak */}
<div className="p-4 rounded-xl bg-white border border-gray-100">
  <p className="text-sm text-gray-500">🔥 Current Streak</p>
  <p className="text-3xl font-bold text-gray-900 mt-1">
    {currentStreak}
  </p>
  <p className="text-xs text-gray-500">
    days active
  </p>
</div>
    {/* Achievements */}
<Card className="p-5 rounded-2xl border border-yellow-100 bg-gradient-to-br from-yellow-50 via-white to-orange-50 shadow-sm">
  <div className="flex items-center gap-3 mb-4">
    <Award className="text-yellow-500" size={26} />
    <h3 className="font-bold text-gray-900">
      Achievements
    </h3>
  </div>

  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
    {achievements.map((badge) => (
      <div
        key={badge.title}
        className={`p-4 rounded-xl border ${
          badge.unlocked
            ? 'bg-white border-yellow-200'
            : 'bg-gray-50 border-gray-100 opacity-50'
        }`}
      >
        <div className="text-3xl">
          {badge.emoji}
        </div>

        <p className="font-semibold text-gray-900 mt-2">
          {badge.title}
        </p>

        <p className="text-xs text-gray-500">
          {badge.unlocked ? 'Unlocked ✅' : 'Locked 🔒'}
        </p>
      </div>
    ))}
  </div>
</Card>

  </div>
</Card>
        {/* Level progress */}
        <Card className="p-5 rounded-2xl border border-amber-100 bg-gradient-to-br from-amber-50 via-white to-orange-50 shadow-sm">
          <div className="flex items-center gap-3 mb-4">
            <Award className="text-amber-500" size={24} />
            <div>
              <h3 className="font-bold text-gray-900">Level: {activeMember.level_name}</h3>
              <p className="text-xs text-gray-500">{activeMember.points} total points</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <Star className="text-amber-400" size={20} />
            <div className="flex-1">
              <div className="flex justify-between text-xs mb-1">
                <span className="text-gray-500">Beginner</span>
                <span className="text-gray-500">Explorer</span>
                <span className="text-gray-500">Achiever</span>
                <span className="text-gray-500">Champion</span>
              </div>
              <div className="relative h-3 bg-gray-100 rounded-full">
                <div
                  className="absolute h-full rounded-full bg-gradient-to-r from-amber-400 to-orange-500 transition-all duration-700"
                  style={{ width: `${Math.min(100, (activeMember.points / 500) * 100)}%` }}
                />
                <div
                  className="absolute top-1/2 -translate-y-1/2 w-5 h-5 rounded-full bg-white border-2 border-amber-500 shadow transition-all"
                  style={{ left: `calc(${Math.min(100, (activeMember.points / 500) * 100)}% - 10px)` }}
                />
              </div>
            </div>
            <TrendingUp className="text-teal-500" size={20} />
          </div>
        </Card>
      </div>
    </div>
  );
}
