'use client';
import {motion,useReducedMotion} from 'framer-motion';
import type {ReactNode} from 'react';
import type {Row} from '@/types';
export type Column={key:string;label:string;render?:(r:Row)=>ReactNode};
export default function ResponsiveList({rows,columns,actions}:{rows:Row[];columns:Column[];actions?:(r:Row)=>ReactNode}){
 const reduce=useReducedMotion(); const cell=(c:Column,r:Row)=>c.render?c.render(r):String(r[c.key]??'—');
 if(!rows.length)return <div className="empty-state">No records found.</div>;
 return <><div className="hidden lg:block overflow-x-auto"><table className="w-full"><thead><tr>{columns.map(c=><th key={c.key}>{c.label}</th>)}{actions&&<th>Actions</th>}</tr></thead><tbody>{rows.map(r=><tr key={r.id}>{columns.map(c=><td key={c.key}>{cell(c,r)}</td>)}{actions&&<td><div className="record-actions">{actions(r)}</div></td>}</tr>)}</tbody></table></div><div className="grid gap-3 sm:grid-cols-2 lg:hidden">{rows.map((r,i)=><motion.article key={r.id} className="record-card" initial={reduce?false:{opacity:0,y:8}} animate={{opacity:1,y:0}} transition={{duration:.22,delay:reduce?0:Math.min(i,8)*.035}}><div className="record-title"><span className="avatar">{String(r[columns[0].key]??'?').slice(0,2).toUpperCase()}</span><div className="min-w-0"><div className="muted text-xs">{columns[0].label}</div><strong className="break-all">{cell(columns[0],r)}</strong></div></div><dl className="grid grid-cols-2 gap-3 py-4">{columns.slice(1).map(c=><div key={c.key} className="min-w-0"><dt className="muted text-xs mb-1">{c.label}</dt><dd className="text-sm font-medium break-words">{cell(c,r)}</dd></div>)}</dl>{actions&&<div className="record-actions border-t border-slate-100 pt-3">{actions(r)}</div>}</motion.article>)}</div></>;
}
