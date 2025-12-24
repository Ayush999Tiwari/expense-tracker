"use client"

import { useState } from "react"
import { z } from "zod"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { toast } from "@/components/ui/use-toast"
import { mockData } from "@/lib/mock-data"

const budgetSchema = z.object({
  categoryId: z.string({
    required_error: "Please select a category",
  }),
  amount: z.coerce.number().positive("Amount must be positive"),
  period: z.enum(["monthly", "weekly", "yearly"], {
    required_error: "Please select a period",
  }),
})

type BudgetFormValues = z.infer<typeof budgetSchema>

const defaultValues: Partial<BudgetFormValues> = {
  period: "monthly",
}

export function BudgetForm() {
  const form = useForm<BudgetFormValues>({
    resolver: zodResolver(budgetSchema),
    defaultValues,
  })

  function onSubmit(data: BudgetFormValues) {
    const category = mockData.categories.find(c => c.id === data.categoryId)
    
    toast({
      title: "Budget created",
      description: `Set ${data.period} budget of $${data.amount} for ${category?.name}`,
    })
    
    console.log(data)
    // Here you would typically send the data to your backend
    
    form.reset({
      ...defaultValues,
      categoryId: '',
      amount: undefined,
    })
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Create Budget</CardTitle>
        <CardDescription>Set a budget for a specific category</CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="categoryId"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Category</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a category" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {mockData.categories.map(category => (
                        <SelectItem key={category.id} value={category.id}>
                          {category.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="amount"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Budget Amount</FormLabel>
                  <FormControl>
                    <div className="relative">
                      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">$</span>
                      <Input 
                        type="number" 
                        step="0.01" 
                        {...field} 
                        placeholder="0.00" 
                        className="pl-7"
                      />
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="period"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Period</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a period" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="monthly">Monthly</SelectItem>
                      <SelectItem value="weekly">Weekly</SelectItem>
                      <SelectItem value="yearly">Yearly</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormDescription>
                    How often this budget resets
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />

            <Button type="submit" className="w-full">Create Budget</Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  )
}