import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

import { useAuth } from '@/context/AuthContext';
import { supabase } from '@/lib/supabase';

import { TopBar } from '@/components/Sidebar';
import { Card, ScoreRing, Badge, Button } from '@/components/ui';
import { computeGrowthScores, overallScore } from '@/lib/growth';

import type { Task, Member } from '@/types/database';

import {
  Users,
  TrendingUp,
  CheckSquare,
  Gift,
  Sparkles,
  ChevronRight,
  Star,
  Award,
  Briefcase,
} from 'lucide-react';

import { ActivityLog } from '@/components/ActivityLog';


export function ParentDashboard() {

  const { t } = useTranslation();

  const {
    family,
    members,
    activeMember,
    setActiveMember,
    user
  } = useAuth();


  const navigate = useNavigate();


  const [memberTasks,setMemberTasks] =
    useState<Record<string,Task[]>>({});


  const [selectedMemberId,setSelectedMemberId] =
    useState<string | null>(null);



  const isWork = family?.mode === 'work';



  useEffect(()=>{

    if(!family) return;


    members.forEach(async(m)=>{

      const {data}=await supabase
        .from('tasks')
        .select('*')
        .eq('member_id',m.id)
        .order('created_at',{ascending:false});


      setMemberTasks(prev=>({
        ...prev,
        [m.id]:(data as Task[]) || []
      }));

    });


  },[family,members]);



  const parentMember =
    members.find((m)=>m.role==='parent');


  const displayMembers =
    members.filter(
      (m)=>m.id!==parentMember?.id
    );



  const handleMemberClick=(m:Member)=>{

    setSelectedMemberId(m.id);

    setActiveMember(m);

    navigate('/tasks');

  };



  return (

    <>

<TopBar
  title=""
  right={
    <div className="flex items-center gap-2 px-1">
      <select
  value={activeMember?.id || ""}
  onChange={(e) => {
    const member = members.find(
      (m) => m.id === e.target.value
    );

    if (member) {
      setActiveMember(member);
      navigate('/tasks');
    }
  }}
  className="bg-white border border-gray-200 text-gray-700 text-xs sm:text-sm rounded-lg px-2.5 py-1.5 focus:outline-none text focus:ring-2 focus:ring-emerald-500 shadow-sm"
>
  {members.map((m) => (
    <option key={m.id} value={m.id}>
      {m.name}
    </option>
  ))}
</select>
    </div>
  }
/>

{/* ================= HERO ================= */}
<Card
  
  className={`overflow-hidden border-0 rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-300 ${
    isWork
      ? "bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-700"
      : "bg-gradient-to-r from-teal-500 via-emerald-500 to-green-600"
 } text-white p-3 rounded-2xl mb-4`}
>
  <div className="space-y-1">
    <p className="text-white/80 text-sm font-semibold tracking-wide">
      👋 Welcome Back
    </p>

   <h1 className="text-2xl sm:text-3xl font-bold capitalize leading-tight">
      {user?.user_metadata?.name || "Parent"}
    </h1>

    <p className="text-emerald-100 text-sm leading-relaxed max-w-md">
      {isWork
        ? "Grow your team with smarter goals, habits, and performance."
        : "Build stronger habits, happier families, and brighter futures."}
    </p>

  <div className="grid grid-cols-2 gap-2pt-1">
      <div className="bg-white/10 backdrop-blur-md rounded-xl p-3 border border-white/20 shadow-sm">
        <div className="text-2xl font-bold">
          {members.length}
        </div>

        <div className="text-sm text-emerald-100">
          {isWork ? "Team Members" : "Family Members"}
        </div>
      </div>

     <div className="bg-white/10 backdrop-blur-md rounded-xl p-3 border border-white/20 shadow-sm">
        <div className="text-3xl font-bold">
          {members.reduce((s, m) => s + m.points, 0)}
        </div>

        <div className="text-sm text-emerald-100">
          Total Points
        </div>
      </div>
    </div>
  </div>
</Card>


{/* ================= PREMIUM STATS ================= */}


<div className="grid grid-cols-2 lg:grid-cols-2 gap-4 mt-4">








<Card className="p-2.5">

<div className="flex items-center gap-2">


<div className="w-10 h-10 rounded-xl bg-blue-100 flex items-center justify-center">

<CheckSquare className="text-blue-600" size={24}/>

</div>


<div>

<p className="text-2xl font-bold text-gray-900">

{
Object.values(memberTasks)
.flat()
.filter((t)=>t.status==="completed")
.length
}

</p>


<p className="text-sm text-gray-500">

Completed Tasks

</p>


</div>


</div>


</Card>










<Card className="p-2">


<div className="flex items-center gap-3">


<div className="w-10 h-10 rounded-xl bg-purple-100 flex items-center justify-center">

<TrendingUp className="text-purple-600" size={24}/>

</div>


<div>


<p className="text-3xl font-bold text-gray-900">


{
members.length > 0
?
Math.round(
members.reduce((s,m)=>{

const tasks =
memberTasks[m.id] || [];

return s +
overallScore(
computeGrowthScores(tasks)
);


},0)
/ members.length
)

:0
}%

</p>


<p className="text-sm text-gray-500">

Growth Score

</p>


</div>


</div>


</Card>


</div>





{/* ================= AI COACH PREMIUM ================= */}



<Card
className={`border-0 rounded-3xl shadow-md hover:shadow-xl transition-all ${
isWork
?
"bg-gradient-to-r from-indigo-50 to-blue-50"
:
"bg-gradient-to-r from-teal-50 to-emerald-50"
}`}

>


<div className="p-5 flex items-start gap-4">


<div
className={`w-14 h-14 rounded-2xl flex items-center justify-center ${
isWork
?
"bg-indigo-600"
:
"bg-teal-600"
}`}
>


<Sparkles
className="text-white"
size={28}
/>


</div>



<div className="flex-1">


<h3 className="text-lg font-bold text-gray-900">

{isWork
?
"AI Team Coach 🤖"
:
"AI Family Coach 🤖"
}

</h3>



<p className="text-sm text-gray-600 mt-1">

{
displayMembers.length===0
?
(
isWork
?
"Add team members to get insights."
:
"Add family members to start growth tracking."
)

:

(
isWork
?
`${displayMembers.length} team members are being monitored.`
:
`${displayMembers.length} family members are growing with AI guidance.`
)

}


</p>


<Button

onClick={()=>navigate('/coach')}

variant="secondary"

className="mt-4"

>

<Sparkles size={15}/>

Open AI Coach

</Button>


</div>


</div>


</Card>
      
<ActivityLog familyId={family?.id || ''} />



{/* ================= MEMBER CARDS V2 ================= */}


<div>

<h2 className="text-lg font-bold text-gray-900 mb-4">

{isWork ? "Team Members" : "Family Members"}

</h2>



<div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">


{
displayMembers.map((m)=>{


const tasks =
memberTasks[m.id] || [];


const score =
overallScore(
computeGrowthScores(tasks)
);


const completed =
tasks.filter(
(t)=>t.status==="completed"
).length;


const pending =
tasks.filter(
(t)=>t.status==="pending"
).length;



const isSelected =
selectedMemberId===m.id;



return (


<Card
key={m.id}
onClick={()=>handleMemberClick(m)}
className={`p-5 cursor-pointer transition-all duration-300 hover:shadow-2xl hover:-translate-y-1 border border-gray-100 rounded-3xl bg-white ${
  isSelected
    ? "ring-2 ring-teal-500"
    : ""
}`}

>



<div className="flex items-center gap-3">


<div className="w-14 h-14 rounded-2xl bg-teal-50 flex items-center justify-center text-3xl shadow-sm">
{m.avatar_emoji}

</div>



<div className="flex-1">


<h3 className="font-bold text-lg text-gray-900">

{m.name}

</h3>


<p className="text-xs text-gray-500 capitalize">

{m.role} • Age {m.age}

</p>


</div>



<Badge color="bg-yellow-50 text-yellow-700 shadow-sm">


<Star size={14}/>

{m.points} pts


</Badge>


</div>





<div className="flex items-center gap-5 mt-5">


<ScoreRing

value={score}

size={75}

/>



<div className="flex-1 space-y-2">


<div className="flex justify-between text-xs">

<span className="text-gray-500">

✅ Completed

</span>


<span className="font-bold">

{completed}

</span>


</div>



<div className="flex justify-between text-xs">

<span className="text-gray-500">

⏳ Pending

</span>


<span className="font-bold">

{pending}

</span>


</div>



<div className="flex justify-between items-center text-xs">

<span className="text-gray-500">
  Level
</span>

<span className="font-bold bg-emerald-50 text-emerald-700 px-2 py-1 rounded-lg">
  🏆 {m.level_name}
</span>

</div>
          </div>
        </div>

        <div className="flex justify-between items-center mt-5 pt-3 border-t border-gray-100 text-sm text-gray-500">
  <span className="font-medium hover:text-teal-600 transition-colors">
    View Progress
  </span>
  <ChevronRight
    size={16}
    className="text-gray-400"
  />
</div>

      </Card>

      );
    })}
  </div>
</div>
      </>

);
}
            
