"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { formatCurrency } from "@/lib/format-utils"
import { AlertTriangleIcon, EditIcon, TrashIcon, MoreVertical } from "lucide-react"
import { mockData } from "@/lib/mock-data"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

export function BudgetsList() {
  // In a real app, this would be fetched from the backend
  const { budgets } = mockData
  
  return (
    <Card>
      <CardHeader>
        <CardTitle>Your Budgets</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          {budgets.map((budget) => {
            const percentUsed = Math.min(100, Math.round((budget.spentAmount / budget.amount) * 100))
            const remaining = budget.amount - budget.spentAmount
            const isOverBudget = remaining < 0
            
            const statusColor = 
              percentUsed < 70 ? "bg-green-500" : 
              percentUsed < 90 ? "bg-yellow-500" : 
              "bg-red-500"
              
            return (
              <div key={budget.id} className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="flex flex-col">
                      <div className="flex items-center gap-2">
                        <span className="font-medium">{budget.category}</span>
                        <Badge variant="outline">{budget.period}</Badge>
                      </div>
                      <span className="text-sm text-muted-foreground">{formatCurrency(budget.amount)} budget</span>
                    </div>
                  </div>
                  <div className="flex items-center">
                    {isOverBudget && (
                      <AlertTriangleIcon className="mr-2 h-4 w-4 text-red-500" />
                    )}
                    <span className={`text-sm font-medium ${isOverBudget ? 'text-red-500' : ''}`}>
                      {isOverBudget ? `-${formatCurrency(Math.abs(remaining))}` : `${formatCurrency(remaining)} left`}
                    </span>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="h-8 w-8 ml-2">
                          <MoreVertical className="h-4 w-4" />
                          <span className="sr-only">Open menu</span>
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem>
                          <EditIcon className="mr-2 h-4 w-4" />
                          Edit
                        </DropdownMenuItem>
                        <DropdownMenuItem className="text-destructive">
                          <TrashIcon className="mr-2 h-4 w-4" />
                          Delete
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="flex justify-between text-sm">
                    <span>{formatCurrency(budget.spentAmount)} spent</span>
                    <span>{percentUsed}%</span>
                  </div>
                  <Progress value={percentUsed} className="h-2" indicatorClassName={statusColor} />
                </div>
              </div>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}