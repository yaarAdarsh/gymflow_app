'use client';
import type {Row,Module} from '@/types';import {columns} from '@/features/records/config';import {money,date} from '@/lib/format';import ResponsiveList from './ResponsiveList';import {Pencil,Trash2,UserPlus,RefreshCw} from 'lucide-react';
export default function RecordTable({page,rows,search,open,onRenew,canManage,canEdit,onDelete,onAssign}:{canManage:boolean;canEdit:boolean;onDelete:(r:Row)=>void;onAssign:(r:Row)=>void;page:Module;rows:Row[];search:string;open:(r:Row)=>void;onRenew:(r:Row)=>void}){
 const filtered=rows.filter(r=>Object.values(r).join(' ').toLowerCase().includes(search.toLowerCase()));
 const cols=columns[page].map(([key,label])=>({key,label,render:(r:Row)=>['price','due','amount'].includes(key)?money(r[key]):key==='status'?<span className={'pill '+String(r[key]).toLowerCase()}>{r[key]}</span>:key==='check_in'?new Date(r[key]).toLocaleTimeString():key.includes('date')||key.endsWith('_at')?date(r[key]):String(r[key]??'—')}));
 const actions=canEdit&&['members','plans','subscriptions'].includes(page)?(r:Row)=><>{page==='subscriptions'?<button onClick={()=>onRenew(r)}><RefreshCw size={15}/> Renew</button>:<button onClick={()=>open(r)}><Pencil size={15}/> Edit</button>}{page==='members'&&canManage&&<><button onClick={()=>onAssign(r)}><UserPlus size={15}/> Trainer</button><button className="danger-action" onClick={()=>onDelete(r)}><Trash2 size={15}/> Delete</button></>}</>:undefined;
 return <ResponsiveList rows={filtered} columns={cols} actions={actions}/>;
}
