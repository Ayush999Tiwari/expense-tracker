"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { TrendingDownIcon } from "lucide-react"
import { formatCurrency } from "@/lib/format-utils"
import { mockData } from "@/lib/mock-data"

export function ExpenseSummary() {
  // In a real app, this would be fetched from an API
  const { monthlyExpenses } = mockData.summary
  
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">
          Monthly Expenses
        </CardTitle>
        <TrendingDownIcon className="h-4 w-4 text-red-500" />
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{formatCurrency(monthlyExpenses)}</div>
        <p className="text-xs text-muted-foreground mt-1">
          -2.1% from last month
        </p>
      </CardContent>
    </Card>
  )
}