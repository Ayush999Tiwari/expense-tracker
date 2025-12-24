"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { formatCurrency } from "@/lib/format-utils"
import { mockData } from "@/lib/mock-data"

export function TopSpendingCategories() {
  // In a real app, this would be fetched from an API
  const { topCategories } = mockData.summary
  const maxAmount = Math.max(...topCategories.map(c => c.amount))
  
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-sm font-medium">Top Spending Categories</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {topCategories.map((category) => (
          <div key={category.id} className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span>{category.name}</span>
              <span className="font-medium">{formatCurrency(category.amount)}</span>
            </div>
            <Progress 
              value={(category.amount / maxAmount) * 100} 
              className="h-2"
            />
          </div>
        ))}
      </CardContent>
    </Card>
  )
}