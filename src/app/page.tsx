'use client';
import { workflows, tasks, members, statusColors } from '@/data/workflows';
export default function Dashboard() {
  const activeWf = workflows.filter(w=>w.status==='active').length;
  const utilization = Math.round((members.filter(m=>m.status==='busy').length/members.length)*100);
  return (
    <div className="p-4 md:p-8">
      <div className="flex items-center justify-between mb-6"><div><h1 className="text-2xl font-bold text-gray-800">Operations Dashboard</h1><p className="text-sm text-gray-500">Workflow and task overview</p></div><button className="bg-violet-500 text-white px-4 py-2 rounded-xl text-sm font-semibold">+ New Workflow</button></div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        {[{l:'Active Workflows',v:activeWf.toString(),i:'🔄',c:'text-violet-600',b:'bg-violet-50'},{l:'Tasks In Progress',v:tasks.filter(t=>t.status==='in-progress').length.toString(),i:'✅',c:'text-blue-600',b:'bg-blue-50'},{l:'Team Utilization',v:`${utilization}%`,i:'👥',c:'text-orange-600',b:'bg-orange-50'},{l:'SLA Compliance',v:'96%',i:'📊',c:'text-emerald-600',b:'bg-emerald-50'}].map(s=>(<div key={s.l} className={`${s.b} rounded-2xl p-4 border border-gray-100`}><span className="text-xl">{s.i}</span><p className={`text-2xl font-bold ${s.c} mt-2`}>{s.v}</p><p className="text-xs text-gray-500 mt-1">{s.l}</p></div>))}
      </div>
      <div className="grid md:grid-cols-2 gap-4 mb-6">
        <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm"><h3 className="font-bold text-gray-800 mb-4">Task Completion (Weekly)</h3><div className="flex items-end justify-between gap-3 h-32">{['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].map((d,i)=>{const v=[8,12,6,15,10,4,2];return(<div key={d} className="flex-1 flex flex-col items-center gap-1"><span className="text-[10px] text-gray-400">{v[i]}</span><div className="w-full bg-gradient-to-t from-violet-500 to-violet-300 rounded-t-lg" style={{height:`${(v[i]/15)*100}%`}}/><span className="text-[10px] text-gray-500">{d}</span></div>)})}</div></div>
        <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm"><h3 className="font-bold text-gray-800 mb-4">Workflow Status</h3><div className="space-y-3">{workflows.slice(0,4).map(w=>(<div key={w.id} className="flex items-center justify-between"><div><p className="text-sm font-semibold text-gray-800">{w.name}</p><p className="text-xs text-gray-500">{w.steps} steps • Last run: {w.lastRun}</p></div><div className="flex items-center gap-2"><span className="text-sm font-bold text-violet-600">{w.success}%</span><span className={`text-xs px-2 py-0.5 rounded-full font-semibold ${statusColors[w.status]}`}>{w.status}</span></div></div>))}</div></div>
      </div>
      <div className="grid md:grid-cols-2 gap-4">
        <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm"><h3 className="font-bold text-gray-800 mb-3">Urgent Tasks</h3><div className="space-y-2">{tasks.filter(t=>t.priority==='urgent'||t.priority==='high').slice(0,4).map(t=>(<div key={t.id} className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0"><div><p className="text-sm font-semibold text-gray-800">{t.title}</p><p className="text-xs text-gray-500">{t.assignee} • Due: {t.due}</p></div><span className={`text-xs px-2 py-0.5 rounded-full font-semibold ${statusColors[t.status]}`}>{t.status}</span></div>))}</div></div>
        <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm"><h3 className="font-bold text-gray-800 mb-3">Team Activity</h3><div className="space-y-2">{members.map(m=>(<div key={m.id} className="flex items-center gap-3 py-2 border-b border-gray-50 last:border-0"><div className="w-8 h-8 rounded-full bg-violet-100 flex items-center justify-center text-sm">{m.avatar}</div><div className="flex-1"><p className="text-sm font-semibold text-gray-800">{m.name}</p><p className="text-xs text-gray-500">{m.role} • {m.tasks} active tasks</p></div><span className={`text-xs px-2 py-0.5 rounded-full font-semibold ${statusColors[m.status]}`}>{m.status}</span></div>))}</div></div>
      </div>
    </div>
  );
}
