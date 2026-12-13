import {LayoutDashboard,Users,Layers,CreditCard,Wallet,ScanLine,UserRound,Shield,MessageCircle,FileDown} from "lucide-react";
export const nav=[['dashboard','Overview',LayoutDashboard],['members','Members',Users],['plans','Plans',Layers],['subscriptions','Subscriptions',CreditCard],['payments','Payments',Wallet],['attendance','Attendance',ScanLine],['trainers','Trainers',UserRound],['staff','Staff',Shield],['reminders','Reminders',MessageCircle],['reports','Reports',FileDown]] as const;


export function permitted(role:string,path:string){return role==='owner'||(role==='manager'&&path!=='staff')||(role==='receptionist'&&['members','plans','subscriptions','payments','attendance','reminders'].includes(path))||(role==='trainer'&&['members','attendance'].includes(path));}
