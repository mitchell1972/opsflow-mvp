'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
const nav = [{href:'/',label:'Dashboard',icon:'📊'},{href:'/workflows',label:'Workflows',icon:'🔄'},{href:'/tasks',label:'Tasks',icon:'✅'},{href:'/team',label:'Team',icon:'👥'},{href:'/automations',label:'Automations',icon:'⚡'},{href:'/settings',label:'Settings',icon:'⚙️'}];
export default function Sidebar() {
  const p = usePathname(); const bp = '/opsflow-mvp';
  return (<>
    <aside className="hidden md:flex flex-col w-64 bg-slate-900 text-white min-h-screen fixed left-0 top-0 z-40">
      <div className="p-6 border-b border-slate-700"><h1 className="text-xl font-bold"><span className="text-violet-400">Ops</span>Flow</h1><p className="text-xs text-slate-400 mt-1">Operations Workflow Platform</p></div>
      <nav className="flex-1 p-4 space-y-1">{nav.map(i=>{const a=p===`${bp}${i.href}`||p===i.href||(i.href!=='/'&&(p?.startsWith(`${bp}${i.href}`)||p?.startsWith(i.href)));return(<Link key={i.href} href={i.href} className={`flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm transition-all ${a?'bg-violet-600/20 text-violet-400 font-semibold':'text-slate-400 hover:text-white hover:bg-slate-800'}`}><span>{i.icon}</span><span>{i.label}</span></Link>)})}</nav>
      <div className="p-4 border-t border-slate-700"><div className="flex items-center gap-3 px-2"><div className="w-8 h-8 rounded-full bg-violet-600 flex items-center justify-center text-sm">O</div><div><p className="text-sm font-medium">OpsFlow</p><p className="text-xs text-slate-400">Business Plan</p></div></div></div>
    </aside>
    <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-slate-900 border-t border-slate-700 z-50"><div className="flex items-center justify-around py-2">{nav.slice(0,5).map(i=>{const a=p===`${bp}${i.href}`||p===i.href||(i.href!=='/'&&(p?.startsWith(`${bp}${i.href}`)||p?.startsWith(i.href)));return(<Link key={i.href} href={i.href} className={`flex flex-col items-center gap-0.5 px-2 py-1 ${a?'text-violet-400':'text-slate-500'}`}><span className="text-lg">{i.icon}</span><span className="text-[9px]">{i.label}</span></Link>)})}</div></nav>
  </>);
}
