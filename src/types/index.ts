export type Row=Record<string,any>; export type Field={key:string;label:string;type?:string;options?:{value:string;label:string}[]};
export type Module = "members" | "plans" | "subscriptions" | "payments" | "attendance";
