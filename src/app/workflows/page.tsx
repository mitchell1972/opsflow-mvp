'use client';
import { workflows, statusColors } from '@/data/workflows';
export default function WorkflowsPage() {
  return (
    <div className="p-4 md:p-8">
      <div className="flex items-center justify-between mb-6"><div><h1 className="text-2xl font-bold text-gray-800">Workflows</h1><p className="text-sm text-gray-500">{workflows.length} workflows configured</p></div><button className="bg-violet-500 text-white px-4 py-2 rounded-xl text-sm font-semibold">+ Create Workflow</button></div>
      <div className="space-y-4">{workflows.map(w=>(<div key={w.id} className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm"><div className="flex items-start justify-between mb-3"><div><div className="flex items-center gap-2"><h3 className="font-bold text-gray-800 text-lg">{w.name}</h3><span className={`text-xs px-2 py-0.5 rounded-full font-semibold ${statusColors[w.status]}`}>{w.status}</span></div><p className="text-xs text-gray-500 mt-1">Trigger: {w.trigger} • Last run: {w.lastRun}</p></div><div className="text-right"><p className="text-2xl font-bold text-violet-600">{w.success}%</p><p className="text-[10px] text-gray-400">success rate</p></div></div><div className="flex items-center gap-2 mb-3">{Array.from({length:w.steps}).map((_,i)=>(<div key={i} className="flex items-center gap-1"><div className="w-8 h-8 rounded-full bg-violet-100 flex items-center justify-center text-xs font-bold text-violet-600">{i+1}</div>{i<w.steps-1&&<div className="w-6 h-0.5 bg-violet-200"/>}</div>))}<span className="text-xs text-gray-500 ml-2">{w.steps} steps</span></div><div className="flex gap-2"><button className="text-xs bg-violet-50 text-violet-600 px-3 py-1.5 rounded-lg font-semibold">Edit</button><button className="text-xs bg-gray-50 text-gray-500 px-3 py-1.5 rounded-lg font-semibold">Run Now</button><button className="text-xs bg-gray-50 text-gray-500 px-3 py-1.5 rounded-lg font-semibold">View Logs</button></div></div>))}</div>
    </div>
  );
}
