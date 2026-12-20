// import { Dumbbell } from "lucide-react";
// import Image from "next/image";
// import type { ReactNode } from "react";
// export default function AuthLayout({ children }: { children: ReactNode }) {
//   return (
//     <div className="min-h-screen grid md:grid-cols-2">
//       {/* <div className="bg-[#102e23] text-white p-12 flex flex-col justify-center gap-6">
//         <Dumbbell size={48} />
//         <h1 className="!text-5xl">Build a stronger business.</h1>
//         <p className="text-[#b8cec3] text-lg">
//           Memberships, payments and gym operations — all in one workspace.
//         </p>
//       </div> */}
//       <div className="flex w-full max-w-200 p-1 md:p-12 flex-col items-center justify-center">
//         <Image
//           src="/gymbro-banner.svg"
//           alt="Welcome to GymBro"
//           width={1200}
//           height={600}
//           priority
//           className="h-auto w-full object-contain"
//         />
//       </div>
//       <div className="flex items-center justify-center p-6">{children}</div>
//     </div>
//   );
// }

import DemoAccount from "@/components/ui/DemoAccount";
import Image from "next/image";
import type { ReactNode } from "react";

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-dvh w-full flex flex-col items-center justify-center md:grid md:grid-cols-2">
      {/* Banner Section */}
      <div className="flex w-full items-center justify-center px-5 py-4 sm:px-8 md:p-8 lg:p-12">
        <Image
          src="/gymbro-banner.svg"
          alt="Welcome to GymBro"
          width={1200}
          height={600}
          priority
          sizes="(max-width: 767px) 90vw, 50vw"
          className="h-auto w-full object-contain max-w-[440px] md:max-w-[800px]"
        />
      </div>

      {/* Authentication Section */}
      <div className="flex w-full items-center justify-center px-4 py-4 sm:px-8 md:p-6 lg:p-12">
        <div className="flex w-full max-w-md flex-col items-center gap-3">
          {children}
          <DemoAccount />
        </div>
      </div>
    </div>
  );
}