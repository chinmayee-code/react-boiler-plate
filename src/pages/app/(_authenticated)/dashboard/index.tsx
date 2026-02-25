import { DashboardWebLayout } from "@/components/screens-component/dashboard/web-layout";
import { DashboardMobileLayout } from "@/components/screens-component/dashboard/mob-layout";
import { useIsMobile } from "@/hooks/use-mobile";

function Dashboard() {
  const isMobile = useIsMobile();
  return isMobile ? <DashboardMobileLayout /> : <DashboardWebLayout />;
}

export default Dashboard;
