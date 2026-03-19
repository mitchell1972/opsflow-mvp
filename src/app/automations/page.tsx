'use client';
import { useState } from 'react';
import { automations } from '@/data/workflows';
export default function AutomationsPage() {
  const [rules, setRules] = useState(automations);
  const toggle = (id: string) => setRules(prev => prev.map(r => r.id === id ? { ...r, active: !r.active } : r));
  return (
    <div className="p-4 md:p-8">
      <div className="flex items-center justify-between mb-6"><div><h1 className="text-2xl font-bold text-gray-800">Automations</h1><p className="text-sm text-gray-500">{rules.filter(r=>r.active).length} active rules</p></div><button className="bg-violet-500 text-white px-4 py-2 rounded-xl text-sm font-semibold">+ New Rule</button></div>
      <div className="space-y-3">{rules.map(r=>(<div key={r.id} className={`bg-white rounded-2xl p-5 border shadow-sm ${r.active?'border-violet-200':'border-gray-100'}`}><div className="flex items-start justify-between mb-3"><div><h3 className="font-bold text-gray-800">{r.name}</h3><p className="text-xs text-gray-500">{r.runs} executions</p></div><button onClick={()=>toggle(r.id)} className={`relative w-12 h-6 rounded-full transition-colors ${r.active?'bg-violet-500':'bg-gray-300'}`}><div className={`absolute top-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform ${r.active?'translate-x-6':'translate-x-0.5'}`}/></button></div><div className="grid grid-cols-2 gap-3"><div className="bg-gray-50 rounded-xl p-3"><p className="text-[10px] text-gray-400 font-semibold">WHEN</p><p className="text-xs text-gray-700">{r.trigger}</p></div><div className="bg-gray-50 rounded-xl p-3"><p className="text-[10px] text-gray-400 font-semibold">THEN</p><p className="text-xs text-gray-700">{r.action}</p></div></div></div>))}</div>
    </div>
  );
}
