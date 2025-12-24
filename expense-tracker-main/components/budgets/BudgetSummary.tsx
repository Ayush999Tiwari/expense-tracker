"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { formatCurrency } from "@/lib/format-utils"
import { useState } from "react"
import { mockData } from "@/lib/mock-data"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Tooltip, Cell, Legend } from "recharts"

export function BudgetSummary() {
  const [period, setPeriod] = useState<string>("monthly")
  
  // In a real app, this would be fetched from the backend
  const { budgetSummary } = mockData
  
  const totalBudget = budgetSummary.budgetAmount
  const totalSpent = budgetSummary.spentAmount
  const percentUsed = Math.min(100, Math.round((totalSpent / totalBudget) * 100))
  
  const statusColor = 
    percentUsed < 70 ? "bg-green-500" : 
    percentUsed < 90 ? "bg-yellow-500" : 
    "bg-red-500"
    
  const budgetData = budgetSummary.categories.map(cat => ({
    name: cat.name,
    budget: cat.budgetAmount,
    spent: cat.spentAmount,
    fill: cat.spentAmount <= cat.budgetAmount ? 'hsl(var(--chart-2))' : 'hsl(var(--chart-1))'
  }))

  return (
    <div className="grid gap-6 sm:grid-cols-2">
      <Card className="col-span-1">
        <CardHeader>
          <div className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Budget Overview</CardTitle>
              <CardDescription>Your budget utilization</CardDescription>
            </div>
            <Select value={period} onValueChange={setPeriod}>
              <SelectTrigger className="w-[130px]">
                <SelectValue placeholder="Select period" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="monthly">This Month</SelectItem>
                <SelectItem value="weekly">This Week</SelectItem>
                <SelectItem value="yearly">This Year</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardHeader>
        <CardContent className="pb-6">
          <div className="space-y-6">
            <div className="flex items-end justify-between">
              <div>
                <p className="text-sm font-medium">Total Budget</p>
                <p className="text-3xl font-bold">{formatCurrency(totalBudget)}</p>
              </div>
              <div className="text-right">
                <p className="text-sm font-medium">Spent</p>
                <p className="text-3xl font-bold">{formatCurrency(totalSpent)}</p>
              </div>
            </div>
            
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Budget used</span>
                <span className="font-medium">{percentUsed}%</span>
              </div>
              <Progress value={percentUsed} className="h-3" indicatorClassName={statusColor} />
              <p className="text-xs text-muted-foreground">
                {totalBudget - totalSpent > 0
                  ? `${formatCurrency(totalBudget - totalSpent)} remaining`
                  : `${formatCurrency(Math.abs(totalBudget - totalSpent))} over budget`
                }
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
      
      <Card className="col-span-1">
        <CardHeader>
          <CardTitle>Budget vs. Actual</CardTitle>
          <CardDescription>How your spending compares to your budget</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-[220px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={budgetData}
                layout="vertical"
                margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} />
                <XAxis type="number" tickFormatter={(value) => `$${value}`} />
                <YAxis type="category" dataKey="name" width={100} />
                <Tooltip 
                  formatter={(value) => [`$${value}`, '']}
                  labelFormatter={(value) => `${value}`}
                  contentStyle={{
                    backgroundColor: 'var(--card)',
                    border: '1px solid var(--border)',
                    borderRadius: '0.5rem',
                    fontSize: '0.875rem',
                  }}
                />
                <Legend />
                <Bar 
                  name="Budget" 
                  dataKey="budget" 
                  fill="hsl(var(--muted))" 
                  radius={[0, 4, 4, 0]} 
                />
                <Bar 
                  name="Spent" 
                  dataKey="spent" 
                  radius={[0, 4, 4, 0]}
                >
                  {
                    budgetData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.fill} />
                    ))
                  }
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}