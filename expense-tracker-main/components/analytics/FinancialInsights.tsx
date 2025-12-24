"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { mockData } from "@/lib/mock-data"
import { LightbulbIcon, TrendingDownIcon, TrendingUpIcon, AlertTriangleIcon } from "lucide-react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { formatCurrency } from "@/lib/format-utils"

interface Insight {
  id: string
  type: "info" | "saving" | "warning" | "spending"
  title: string
  description: string
  impact?: number
}

export function FinancialInsights() {
  // In a real app, this would be fetched from the backend
  const { insights } = mockData
  
  const renderIcon = (type: string) => {
    switch(type) {
      case "info":
        return <LightbulbIcon className="h-5 w-5 text-blue-500" />
      case "saving":
        return <TrendingDownIcon className="h-5 w-5 text-green-500" />
      case "warning":
        return <AlertTriangleIcon className="h-5 w-5 text-yellow-500" />
      case "spending":
        return <TrendingUpIcon className="h-5 w-5 text-red-500" />
      default:
        return <LightbulbIcon className="h-5 w-5" />
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Financial Insights</CardTitle>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="all" className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="all">All</TabsTrigger>
            <TabsTrigger value="savings">Savings</TabsTrigger>
            <TabsTrigger value="warnings">Warnings</TabsTrigger>
            <TabsTrigger value="spending">Spending</TabsTrigger>
          </TabsList>
          <TabsContent value="all" className="pt-4">
            <div className="space-y-4">
              {insights.map((insight: Insight) => (
                <div key={insight.id} className="flex items-start space-x-3 rounded-lg border p-4">
                  <div className="mt-0.5">{renderIcon(insight.type)}</div>
                  <div>
                    <h3 className="font-medium">{insight.title}</h3>
                    <p className="text-sm text-muted-foreground">{insight.description}</p>
                    {insight.impact && (
                      <p className={`mt-1 text-sm font-medium ${insight.type === "saving" ? "text-green-500" : insight.type === "spending" ? "text-red-500" : ""}`}>
                        {insight.type === "saving" ? "Potential savings: " : insight.type === "spending" ? "Increased spending: " : ""}
                        {formatCurrency(insight.impact)}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </TabsContent>
          <TabsContent value="savings" className="pt-4">
            <div className="space-y-4">
              {insights
                .filter((insight: Insight) => insight.type === "saving")
                .map((insight: Insight) => (
                  <div key={insight.id} className="flex items-start space-x-3 rounded-lg border p-4">
                    <div className="mt-0.5"><TrendingDownIcon className="h-5 w-5 text-green-500" /></div>
                    <div>
                      <h3 className="font-medium">{insight.title}</h3>
                      <p className="text-sm text-muted-foreground">{insight.description}</p>
                      {insight.impact && (
                        <p className="mt-1 text-sm font-medium text-green-500">
                          Potential savings: {formatCurrency(insight.impact)}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
            </div>
          </TabsContent>
          <TabsContent value="warnings" className="pt-4">
            <div className="space-y-4">
              {insights
                .filter((insight: Insight) => insight.type === "warning")
                .map((insight: Insight) => (
                  <div key={insight.id} className="flex items-start space-x-3 rounded-lg border p-4">
                    <div className="mt-0.5"><AlertTriangleIcon className="h-5 w-5 text-yellow-500" /></div>
                    <div>
                      <h3 className="font-medium">{insight.title}</h3>
                      <p className="text-sm text-muted-foreground">{insight.description}</p>
                    </div>
                  </div>
                ))}
            </div>
          </TabsContent>
          <TabsContent value="spending" className="pt-4">
            <div className="space-y-4">
              {insights
                .filter((insight: Insight) => insight.type === "spending")
                .map((insight: Insight) => (
                  <div key={insight.id} className="flex items-start space-x-3 rounded-lg border p-4">
                    <div className="mt-0.5"><TrendingUpIcon className="h-5 w-5 text-red-500" /></div>
                    <div>
                      <h3 className="font-medium">{insight.title}</h3>
                      <p className="text-sm text-muted-foreground">{insight.description}</p>
                      {insight.impact && (
                        <p className="mt-1 text-sm font-medium text-red-500">
                          Increased spending: {formatCurrency(insight.impact)}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  )
}