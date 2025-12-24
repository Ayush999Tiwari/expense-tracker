import { Card, CardContent } from "@/components/ui/card"
import { getCurrentMonthYear } from "@/lib/date-utils"

export function DashboardHeader() {
  const { month, year } = getCurrentMonthYear()
  
  return (
    <div className="flex flex-col space-y-2">
      <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
      <p className="text-muted-foreground">
        Financial overview for {month} {year}
      </p>
    </div>
  )
}