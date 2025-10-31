import { Button } from '@/components/ui/button';
import { PlusCircle } from 'lucide-react';
import { StatCard } from '@/components/dashboard/stat-card';
import { AreaChartCard } from '@/components/dashboard/area-chart-card';
import { BarChartCard } from '@/components/dashboard/bar-chart-card';
import { PieChartCard } from '@/components/dashboard/pie-chart-card';
import { DataTableCard } from '@/components/dashboard/data-table-card';
import { AiRecommendationCard } from '@/components/dashboard/ai-recommendation-card';

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="font-headline text-3xl font-bold tracking-tight">
          Dashboard
        </h1>
        <Button>
          <PlusCircle />
          Add Widget
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard />
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        <div className="xl:col-span-2">
          <AreaChartCard />
        </div>
        <div className="xl:col-span-1">
          <BarChartCard />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
        <div className="xl:col-span-2">
          <DataTableCard />
        </div>
        <div className="grid gap-6">
            <AiRecommendationCard />
            <PieChartCard />
        </div>
      </div>
    </div>
  );
}
