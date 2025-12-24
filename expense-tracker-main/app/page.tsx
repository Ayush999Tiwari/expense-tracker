import { DashboardHeader } from '@/components/dashboard/DashboardHeader'
import { IncomeSummary } from '@/components/dashboard/IncomeSummary'
import { ExpenseSummary } from '@/components/dashboard/ExpenseSummary'
import { RecentTransactions } from '@/components/dashboard/RecentTransactions'
import { TopSpendingCategories } from '@/components/dashboard/TopSpendingCategories'
import { MonthlyTrend } from '@/components/dashboard/MonthlyTrend'
import { CategoryDistribution } from '@/components/dashboard/CategoryDistribution'

export default function Home() {
  return (
    <div className="flex flex-col gap-6">
      <DashboardHeader />
      
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <IncomeSummary />
        <ExpenseSummary />
        <div className="md:col-span-2">
          <TopSpendingCategories />
        </div>
      </div>
      
      <div className="grid gap-6 md:grid-cols-2">
        <MonthlyTrend />
        <CategoryDistribution />
      </div>
      
      <RecentTransactions />
    </div>
  );
}