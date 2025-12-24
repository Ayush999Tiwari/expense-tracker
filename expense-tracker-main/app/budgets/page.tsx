import { BudgetsHeader } from "@/components/budgets/BudgetsHeader"
import { BudgetsList } from "@/components/budgets/BudgetsList"
import { BudgetForm } from "@/components/budgets/BudgetForm"
import { BudgetSummary } from "@/components/budgets/BudgetSummary"

export default function BudgetsPage() {
  return (
    <div className="flex flex-col gap-6">
      <BudgetsHeader />
      
      <BudgetSummary />
      
      <div className="grid gap-6 md:grid-cols-3">
        <div className="md:col-span-1">
          <BudgetForm />
        </div>
        <div className="md:col-span-2">
          <BudgetsList />
        </div>
      </div>
    </div>
  )
}