"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { TrendingUpIcon } from "lucide-react"
import { formatCurrency } from "@/lib/format-utils"
import { mockData } from "@/lib/mock-data"

export function IncomeSummary() {
  // In a real app, this would be fetched from an API
  const { monthlyIncome } = mockData.summary
  
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">
          Monthly Income
        </CardTitle>
        <TrendingUpIcon className="h-4 w-4 text-green-500" />
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{formatCurrency(monthlyIncome)}</div>
        <p className="text-xs text-muted-foreground mt-1">
          +4.5% from last month
        </p>
      </CardContent>
    </Card>
  )
}