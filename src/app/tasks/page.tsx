'use client';
import { useState } from 'react';
import { tasks, priorityColors, statusColors } from '@/data/workflows';
export default function TasksPage() {
  const [filter, setFilter] = useState('all');
  const filtered = filter === 'all' ? tasks : tasks.filter(t => t.status === filter);
  return (
    <div className="p-4 md:p-8">
      <div className="flex items-center justify-between mb-6"><div><h1 className="text-2xl font-bold text-gray-800">Tasks</h1><p className="text-sm text-gray-500">{filtered.length} tasks</p></div><button className="bg-violet-500 text-white px-4 py-2 rounded-xl text-sm font-semibold">+ Add Task</button></div>
      <div className="flex gap-2 mb-4 flex-wrap">{['all','todo','in-progress','review','done'].map(f=>(<button key={f} onClick={()=>setFilter(f)} className={`px-3 py-1.5 rounded-lg text-xs font-semibold capitalize ${filter===f?'bg-violet-500 text-white':'bg-white text-gray-600 border border-gray-200'}`}>{f} ({f==='all'?tasks.length:tasks.filter(t=>t.status===f).length})</button>))}</div>
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden"><table className="w-full text-sm"><thead><tr className="bg-gray-50 border-b border-gray-100"><th className="text-left p-3 text-gray-500 text-xs font-semibold">Task</th><th className="text-left p-3 text-gray-500 text-xs font-semibold">Assignee</th><th className="text-center p-3 text-gray-500 text-xs font-semibold">Priority</th><th className="text-center p-3 text-gray-500 text-xs font-semibold">Due</th><th className="text-center p-3 text-gray-500 text-xs font-semibold">Status</th></tr></thead>
      <tbody>{filtered.map(t=>(<tr key={t.id} className="border-b border-gray-50 hover:bg-gray-50"><td className="p-3"><p className="font-semibold text-gray-800">{t.title}</p><p className="text-xs text-gray-400">{t.workflow}</p></td><td className="p-3 text-gray-600">{t.assignee}</td><td className="p-3 text-center"><span className={`text-xs px-2 py-0.5 rounded-full font-semibold ${priorityColors[t.priority]}`}>{t.priority}</span></td><td className="p-3 text-center text-xs text-gray-500">{t.due}</td><td className="p-3 text-center"><span className={`text-xs px-2 py-0.5 rounded-full font-semibold ${statusColors[t.status]}`}>{t.status}</span></td></tr>))}</tbody></table></div>
    </div>
  );
}
