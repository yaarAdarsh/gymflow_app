// import { redirect } from "next/navigation";
// export default function Home() {
//   redirect("/login");
// }


"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";

const GymBroSplash = () => {
  const router = useRouter();

  useEffect(() => {
    const timer = setTimeout(() => {
      router.replace("/login");
    }, 1000);

    return () => clearTimeout(timer);
  }, [router]);

  return (
    <div className="flex min-h-screen w-full flex-col items-center justify-center bg-white px-4">
      <div className="flex w-full max-w-200 flex-col items-center justify-center">
        <Image
          src="/gymbro-banner.svg"
          alt="Welcome to GymBro"
          width={1200}
          height={600}
          priority
          className="h-auto w-full object-contain"
        />
      </div>
    </div>
  );
};

export default GymBroSplash;