import { Suspense } from 'react';
import { Metadata } from 'next';
import { motion } from 'framer-motion';
import { DashboardHeader } from '@/components/dashboard/dashboard-header';
import { KPICards } from '@/components/dashboard/kpi-cards';
import { RevenueChart } from '@/components/dashboard/revenue-chart';
import { UserGrowthChart } from '@/components/dashboard/user-growth-chart';
import { TrafficSourcesChart } from '@/components/dashboard/traffic-sources-chart';
import { RecentActivity } from '@/components/dashboard/recent-activity';
import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

export const metadata: Metadata = {
  title: 'Dashboard - Analytics Dashboard',
  description: 'Real-time business intelligence and analytics overview',
};

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      <DashboardHeader />
      
      {/* KPI Cards */}
      <Suspense fallback={<KPICardsSkeleton />}>
        <KPICards />
      </Suspense>
      
      {/* Charts Row 1 */}
      <div className="grid gap-6 lg:grid-cols-2">
        <Suspense fallback={<ChartSkeleton title="Revenue Overview" />}>
          <RevenueChart />
        </Suspense>
        <Suspense fallback={<ChartSkeleton title="User Growth" />}>
          <UserGrowthChart />
        </Suspense>
      </div>
      
      {/* Charts Row 2 */}
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-1">
          <Suspense fallback={<ChartSkeleton title="Traffic Sources" />}>
            <TrafficSourcesChart />
          </Suspense>
        </div>
        <div className="lg:col-span-2">
          <Suspense fallback={<ChartSkeleton title="Recent Activity" />}>
            <RecentActivity />
          </Suspense>
        </div>
      </div>
    </div>
  );
}

function KPICardsSkeleton() {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {[1, 2, 3, 4].map((i) => (
        <Card key={i} className="animate-pulse">
          <CardHeader>
            <div className="h-4 w-24 bg-slate-200 rounded dark:bg-slate-700" />
            <div className="h-8 w-32 bg-slate-200 rounded dark:bg-slate-700" />
          </CardHeader>
        </Card>
      ))}
    </div>
  );
}

function ChartSkeleton({ title }: { title: string }) {
  return (
    <Card className="animate-pulse">
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <CardDescription>Loading...</CardDescription>
      </CardHeader>
      <div className="h-[300px] bg-slate-100 dark:bg-slate-800 rounded m-6" />
    </Card>
  );
}
