import { Dumbbell } from "lucide-react";
import type { ReactNode } from "react";
export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen grid md:grid-cols-2">
      <div className="bg-[#102e23] text-white p-12 flex flex-col justify-center gap-6">
        <Dumbbell size={48} />
        <h1 className="!text-5xl">Build a stronger business.</h1>
        <p className="text-[#b8cec3] text-lg">
          Memberships, payments and gym operations — all in one workspace.
        </p>
      </div>
      <div className="flex items-center justify-center p-6">{children}</div>
    </div>
  );
}
