export interface Workflow { id: string; name: string; steps: number; status: 'active'|'draft'|'paused'; trigger: string; lastRun: string; success: number; }
export interface Task { id: string; title: string; assignee: string; priority: 'urgent'|'high'|'medium'|'low'; due: string; status: 'todo'|'in-progress'|'review'|'done'; workflow: string; }
export interface Member { id: string; name: string; role: string; tasks: number; completed: number; status: 'available'|'busy'|'away'; avatar: string; }
export const workflows: Workflow[] = [
  { id:'w1', name:'Customer Onboarding', steps:6, status:'active', trigger:'New signup', lastRun:'2h ago', success:94 },
  { id:'w2', name:'Invoice Processing', steps:4, status:'active', trigger:'Invoice received', lastRun:'30m ago', success:98 },
  { id:'w3', name:'Bug Report Triage', steps:5, status:'active', trigger:'GitHub issue created', lastRun:'1h ago', success:89 },
  { id:'w4', name:'Employee Offboarding', steps:8, status:'paused', trigger:'Manual trigger', lastRun:'5d ago', success:100 },
  { id:'w5', name:'Content Review Pipeline', steps:3, status:'active', trigger:'Draft submitted', lastRun:'45m ago', success:92 },
  { id:'w6', name:'Vendor Approval', steps:5, status:'draft', trigger:'New vendor form', lastRun:'Never', success:0 },
];
export const tasks: Task[] = [
  { id:'t1', title:'Review Q1 financial report', assignee:'Sarah Chen', priority:'urgent', due:'2026-03-20', status:'in-progress', workflow:'Invoice Processing' },
  { id:'t2', title:'Onboard new client: TechCorp', assignee:'Mike Johnson', priority:'high', due:'2026-03-21', status:'todo', workflow:'Customer Onboarding' },
  { id:'t3', title:'Fix auth token refresh bug', assignee:'Emma Wilson', priority:'urgent', due:'2026-03-19', status:'review', workflow:'Bug Report Triage' },
  { id:'t4', title:'Approve vendor contract', assignee:'David Park', priority:'medium', due:'2026-03-22', status:'todo', workflow:'Vendor Approval' },
  { id:'t5', title:'Review blog post draft', assignee:'Lisa Kim', priority:'low', due:'2026-03-23', status:'in-progress', workflow:'Content Review Pipeline' },
  { id:'t6', title:'Process March invoices', assignee:'Sarah Chen', priority:'high', due:'2026-03-20', status:'in-progress', workflow:'Invoice Processing' },
  { id:'t7', title:'Setup staging environment', assignee:'Emma Wilson', priority:'medium', due:'2026-03-22', status:'done', workflow:'Bug Report Triage' },
  { id:'t8', title:'Client demo preparation', assignee:'Mike Johnson', priority:'high', due:'2026-03-21', status:'todo', workflow:'Customer Onboarding' },
  { id:'t9', title:'Update API documentation', assignee:'Alex Rivera', priority:'low', due:'2026-03-25', status:'todo', workflow:'Content Review Pipeline' },
  { id:'t10', title:'Quarterly compliance check', assignee:'David Park', priority:'high', due:'2026-03-20', status:'in-progress', workflow:'Invoice Processing' },
];
export const members: Member[] = [
  { id:'m1', name:'Sarah Chen', role:'Operations Lead', tasks:4, completed:12, status:'busy', avatar:'👩‍💼' },
  { id:'m2', name:'Mike Johnson', role:'Account Manager', tasks:3, completed:8, status:'available', avatar:'👨‍💼' },
  { id:'m3', name:'Emma Wilson', role:'Engineering', tasks:2, completed:15, status:'busy', avatar:'👩‍💻' },
  { id:'m4', name:'David Park', role:'Finance', tasks:3, completed:10, status:'available', avatar:'👨‍🔬' },
  { id:'m5', name:'Lisa Kim', role:'Content', tasks:1, completed:6, status:'away', avatar:'👩‍🎨' },
  { id:'m6', name:'Alex Rivera', role:'DevOps', tasks:1, completed:9, status:'available', avatar:'👨‍🔧' },
];
export const automations = [
  { id:'a1', name:'Auto-assign urgent bugs', trigger:'Priority = Urgent + Category = Bug', action:'Assign to Emma Wilson', active:true, runs:45 },
  { id:'a2', name:'Slack notify on task complete', trigger:'Task status → Done', action:'Post to #ops-updates', active:true, runs:128 },
  { id:'a3', name:'SLA breach alert', trigger:'Task overdue > 24h', action:'Email manager + escalate', active:true, runs:12 },
  { id:'a4', name:'Auto-close stale tasks', trigger:'No update > 14 days', action:'Move to archived', active:false, runs:34 },
  { id:'a5', name:'Weekly digest email', trigger:'Every Monday 9AM', action:'Send summary to team', active:true, runs:15 },
];
export const priorityColors: Record<string,string> = { urgent:'bg-red-100 text-red-600', high:'bg-orange-100 text-orange-600', medium:'bg-yellow-100 text-yellow-600', low:'bg-gray-100 text-gray-500' };
export const statusColors: Record<string,string> = { todo:'bg-gray-100 text-gray-500', 'in-progress':'bg-blue-100 text-blue-600', review:'bg-purple-100 text-purple-600', done:'bg-emerald-100 text-emerald-600', active:'bg-emerald-100 text-emerald-600', draft:'bg-gray-100 text-gray-500', paused:'bg-yellow-100 text-yellow-600', available:'bg-emerald-100 text-emerald-600', busy:'bg-orange-100 text-orange-600', away:'bg-gray-100 text-gray-500' };
