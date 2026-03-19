'use client';
import { members, statusColors } from '@/data/workflows';
export default function TeamPage() {
  return (
    <div className="p-4 md:p-8">
      <h1 className="text-2xl font-bold text-gray-800 mb-1">Team</h1><p className="text-sm text-gray-500 mb-6">{members.length} team members</p>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">{members.map(m=>{const rate=Math.round((m.completed/(m.completed+m.tasks))*100);return(<div key={m.id} className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm"><div className="flex items-center gap-3 mb-3"><div className="w-12 h-12 rounded-full bg-violet-100 flex items-center justify-center text-2xl">{m.avatar}</div><div className="flex-1"><p className="font-bold text-gray-800">{m.name}</p><p className="text-xs text-gray-500">{m.role}</p></div><span className={`text-xs px-2 py-0.5 rounded-full font-semibold ${statusColors[m.status]}`}>{m.status}</span></div><div className="grid grid-cols-3 gap-2 text-center mb-3"><div className="bg-gray-50 rounded-lg p-2"><p className="text-lg font-bold text-gray-800">{m.tasks}</p><p className="text-[10px] text-gray-500">Active</p></div><div className="bg-gray-50 rounded-lg p-2"><p className="text-lg font-bold text-emerald-600">{m.completed}</p><p className="text-[10px] text-gray-500">Done</p></div><div className="bg-gray-50 rounded-lg p-2"><p className="text-lg font-bold text-violet-600">{rate}%</p><p className="text-[10px] text-gray-500">Rate</p></div></div><div><p className="text-xs text-gray-500 mb-1">Workload</p><div className="bg-gray-100 rounded-full h-2"><div className={`h-2 rounded-full ${m.tasks>3?'bg-red-500':m.tasks>1?'bg-violet-500':'bg-emerald-500'}`} style={{width:`${Math.min((m.tasks/5)*100,100)}%`}}/></div></div></div>)})}</div>
    </div>
  );
}
