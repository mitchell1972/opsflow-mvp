'use client';
export default function SettingsPage() {
  return (
    <div className="p-4 md:p-8">
      <h1 className="text-2xl font-bold text-gray-800 mb-1">Settings</h1><p className="text-sm text-gray-500 mb-6">Platform configuration</p>
      <div className="space-y-6">
        <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm"><h3 className="font-bold text-gray-800 mb-4">SLA Configuration</h3><div className="grid md:grid-cols-2 gap-4"><div><label className="text-xs text-gray-500 block mb-1">Urgent Task SLA (hours)</label><input defaultValue="4" type="number" className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm"/></div><div><label className="text-xs text-gray-500 block mb-1">High Priority SLA (hours)</label><input defaultValue="24" type="number" className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm"/></div></div><button className="mt-4 bg-violet-500 text-white px-4 py-2 rounded-xl text-sm font-semibold">Save</button></div>
        <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm"><h3 className="font-bold text-gray-800 mb-4">Integrations</h3><div className="space-y-2">{[{n:'Slack',i:'💬',s:true},{n:'Jira',i:'📋',s:true},{n:'GitHub',i:'🐙',s:true},{n:'Google Workspace',i:'📧',s:false},{n:'Zapier',i:'⚡',s:false}].map((i,idx)=>(<div key={idx} className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0"><div className="flex items-center gap-3"><span className="text-xl">{i.i}</span><span className="text-sm font-semibold text-gray-700">{i.n}</span></div><span className={`text-xs px-2 py-0.5 rounded-full font-semibold ${i.s?'bg-emerald-100 text-emerald-600':'bg-gray-100 text-gray-400'}`}>{i.s?'Connected':'Connect'}</span></div>))}</div></div>
      </div>
    </div>
  );
}
