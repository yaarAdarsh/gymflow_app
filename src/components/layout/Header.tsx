"use client";
import {usePathname} from 'next/navigation';import {nav} from '@/config/navigation';import type {Row} from '@/types';
export default function Header({user}:{user:Row}){const path=usePathname();return <header className="flex justify-between items-center mb-7 gap-3"><div><p className="muted text-sm">WORKSPACE / {user.gym}</p><h1>{nav.find(n=>'/'+n[0]===path)?.[1]}</h1></div><div className="text-right text-sm"><b>{user.gym}</b><div className="muted">{user.role}</div></div></header>}
