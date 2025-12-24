"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Tooltip } from "recharts"
import { mockData } from "@/lib/mock-data"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export function MonthlyTrend() {
  const [activeType, setActiveType] = useState<'income' | 'expense'>('expense')
  // In a real app, this would be fetched from an API
  const { monthlyTrend } = mockData
  
  return (
    <Card className="col-span-1">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-md">Monthly Trend</CardTitle>
        <div className="flex space-x-1">
          <Button 
            variant="ghost" 
            size="sm"
            className={cn(
              "text-xs px-2.5 py-1.5 h-auto",
              activeType === 'expense' && "bg-secondary"
            )}
            onClick={() => setActiveType('expense')}
          >
            Expenses
          </Button>
          <Button 
            variant="ghost" 
            size="sm"
            className={cn(
              "text-xs px-2.5 py-1.5 h-auto",
              activeType === 'income' && "bg-secondary"
            )}
            onClick={() => setActiveType('income')}
          >
            Income
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="h-[300px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={monthlyTrend}
              margin={{
                top: 5,
                right: 0,
                left: -20,
                bottom: 5,
              }}
            >
              <CartesianGrid strokeDasharray="3 3" vertical={false} opacity={0.3} />
              <XAxis 
                dataKey="month" 
                fontSize={12}
                tickLine={false}
                axisLine={false}
              />
              <YAxis 
                fontSize={12}
                tickLine={false}
                axisLine={false}
                tickFormatter={(value) => `$${value}`}
              />
              <Tooltip 
                formatter={(value) => [`$${value}`, activeType === 'expense' ? 'Expenses' : 'Income']}
                contentStyle={{
                  backgroundColor: 'var(--card)',
                  border: '1px solid var(--border)',
                  borderRadius: '0.5rem',
                  fontSize: '0.875rem',
                }}
              />
              <Bar 
                dataKey={activeType}
                fill={activeType === 'expense' ? 'hsl(var(--chart-1))' : 'hsl(var(--chart-2))'}
                radius={[4, 4, 0, 0]}
                maxBarSize={50}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  )
}