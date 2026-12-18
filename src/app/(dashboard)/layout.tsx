// "use client";
// import Loader from "@/components/ui/Loader";
// import { useEffect, useState, type ReactNode } from "react";
// import { useRouter, usePathname } from "next/navigation";
// import { Menu, X } from "lucide-react";
// import { motion, MotionConfig } from "framer-motion";
// import { useResource } from "@/hooks/useResource";
// import Sidebar from "@/components/layout/Sidebar";
// import Header from "@/components/layout/Header";
// import { permitted } from "@/config/navigation";
// import type { Row } from "@/types";
// export default function DashboardLayout({ children }: { children: ReactNode }) {
//   const { data: user, error, loading } = useResource<Row>("/me");
//   const [drawer, setDrawer] = useState(false);
//   const router = useRouter(),
//     path = usePathname();
//   useEffect(() => {
//     if (error) router.replace("/login");
//   }, [error, router]);
//   if (loading || !user)
//     return (
//       <div className="p-10">
//         <Loader
//           show={loading || !error}
//           message={"Opening your workspace…"}
//           img="/gymflow-loader.svg"
//           alt="GymFlow"
//         />
//         {error && <p role="alert">{error}</p>}
//       </div>
//     );
//   return (
//     <MotionConfig reducedMotion="user">
//       <div className="shell">
//         <div className="mobile-top">
//           <b>GymFlow</b>
//           <button
//             aria-label={drawer ? "Close navigation" : "Open navigation"}
//             aria-expanded={drawer}
//             onClick={() => setDrawer(!drawer)}
//           >
//             {drawer ? <X /> : <Menu />}
//           </button>
//         </div>
//         {drawer && (
//           <button
//             className="drawer-overlay"
//             aria-label="Close navigation"
//             onClick={() => setDrawer(false)}
//           />
//         )}
//         <div className={"sidebar-wrap " + (drawer ? "drawer-open" : "")}>
//           <Sidebar role={user.role} onNavigate={() => setDrawer(false)} />
//         </div>
//         <main className="main">
//           <Header user={user} />
//           <motion.div
//             key={path}
//             initial={{ opacity: 0, y: 8 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.2 }}
//           >
//             {permitted(user.role, path.split("/")[1]) ? (
//               children
//             ) : (
//               <div className="panel">
//                 Access restricted. Select an available module from the sidebar.
//               </div>
//             )}
//           </motion.div>
//         </main>
//       </div>
//     </MotionConfig>
//   );
// }


"use client";

import Loader from "@/components/ui/Loader";
import { useEffect, useState, type ReactNode } from "react";
import { useRouter, usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { motion, MotionConfig } from "framer-motion";
import { useResource } from "@/hooks/useResource";
import Sidebar from "@/components/layout/Sidebar";
import Header from "@/components/layout/Header";
import { permitted } from "@/config/navigation";
import type { Row } from "@/types";

export default function DashboardLayout({
  children,
}: {
  children: ReactNode;
}) {
  const {
    data: user,
    error,
    errorStatus,
    loading,
    reload,
  } = useResource<Row>("/me");

  const [drawer, setDrawer] = useState(false);

  const router = useRouter();
  const path = usePathname();

  // Redirect only when authentication fails.
  useEffect(() => {
    if (!loading && errorStatus === 401) {
      router.replace("/login");
    }
  }, [loading, errorStatus, router]);

  // Loading or redirecting state.
  if (loading || errorStatus === 401) {
    return (
      <Loader
        show={true}
        message={
          errorStatus === 401
            ? "Redirecting to sign in…"
            : "Opening your workspace…"
        }
        img="/gymflow-loader.svg"
        alt="GymFlow"
      />
    );
  }

  // Handle server and network errors separately.
  if (error || !user) {
    return (
      <div className="min-h-screen grid place-items-center p-5">
        <div className="panel w-full max-w-md grid gap-4 text-center">
          <h2>Unable to open your workspace</h2>

          <p className="muted" role="alert">
            {error || "Unable to retrieve your account."}
          </p>

          <button
            className="primary"
            onClick={() => reload().catch(() => {})}
          >
            Try again
          </button>

          <button
            onClick={() => router.replace("/login")}
          >
            Return to sign in
          </button>
        </div>
      </div>
    );
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="shell">
        <div className="mobile-top">
          <b>GymFlow</b>

          <button
            aria-label={
              drawer ? "Close navigation" : "Open navigation"
            }
            aria-expanded={drawer}
            onClick={() => setDrawer(!drawer)}
          >
            {drawer ? <X /> : <Menu />}
          </button>
        </div>

        {drawer && (
          <button
            className="drawer-overlay"
            aria-label="Close navigation"
            onClick={() => setDrawer(false)}
          />
        )}

        <div
          className={
            "sidebar-wrap " + (drawer ? "drawer-open" : "")
          }
        >
          <Sidebar
            role={user.role}
            onNavigate={() => setDrawer(false)}
          />
        </div>

        <main className="main">
          <Header user={user} />

          <motion.div
            key={path}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
          >
            {permitted(user.role, path.split("/")[1]) ? (
              children
            ) : (
              <div className="panel">
                Access restricted. Select an available module
                from the sidebar.
              </div>
            )}
          </motion.div>
        </main>
      </div>
    </MotionConfig>
  );
}