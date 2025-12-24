import { AnalyticsHeader } from "@/components/analytics/AnalyticsHeader"
import { SpendingOverview } from "@/components/analytics/SpendingOverview"
import { MonthlyComparison } from "@/components/analytics/MonthlyComparison"
import { SpendingHabits } from "@/components/analytics/SpendingHabits"
import { FinancialInsights } from "@/components/analytics/FinancialInsights"

export default function AnalyticsPage() {
  return (
    <div className="flex flex-col gap-6">
      <AnalyticsHeader />
      
      <SpendingOverview />
      
      <div className="grid gap-6 md:grid-cols-2">
        <MonthlyComparison />
        <SpendingHabits />
      </div>
      
      <FinancialInsights />
    </div>
  )
}