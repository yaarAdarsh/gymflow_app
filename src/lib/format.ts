export const money=(v:any)=>new Intl.NumberFormat('en-IN',{style:'currency',currency:'INR',maximumFractionDigits:2}).format(Number(v||0));
export const date=(v:any)=>v?String(v).slice(0,10):'—';
export const today=()=>new Date().toLocaleDateString('en-CA');

