"use client";
import Loader from "@/components/ui/Loader";
import { useResource } from "@/hooks/useResource";
import type { Row } from "@/types";
import StatsCards from "@/features/dashboard/StatsCards";
import RevenueChart from "@/features/dashboard/RevenueChart";
import RecentSubscriptions from "@/features/dashboard/RecentSubscriptions";
import MembershipChart from "@/features/dashboard/MembershipChart";
import DashboardHero from "@/features/dashboard/DashboardHero";
export default function Dashboard() {
  const d = useResource<Row>("/dashboard"),
    s = useResource<Row[]>("/subscriptions");
  return (
    <div className="grid gap-4">
      <Loader
        show={d.loading || s.loading}
        message="Loading dashboard…"
        img="/gymflow-loader.svg"
        alt="GymFlow"
      />
      <DashboardHero />
      {(d.error || s.error) && <p className="error">{d.error || s.error}</p>}
      {d.loading ? (
        <div className="panel animate-pulse">Loading overview…</div>
      ) : (
        d.data && (
          <>
            <StatsCards dash={d.data} />
            <div className="dashboard-grid">
              <RevenueChart dash={d.data} />
              <MembershipChart dash={d.data} />
            </div>
          </>
        )
      )}
      {s.loading ? (
        <p>Loading subscriptions…</p>
      ) : (
        <RecentSubscriptions subscriptions={s.data || []} />
      )}
    </div>
  );
}
