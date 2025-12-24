import { TransactionsHeader } from "@/components/transactions/TransactionsHeader"
import { TransactionsList } from "@/components/transactions/TransactionsList"
import { TransactionForm } from "@/components/transactions/TransactionForm"

export default function TransactionsPage() {
  return (
    <div className="flex flex-col gap-6">
      <TransactionsHeader />
      
      <div className="grid gap-6 md:grid-cols-3">
        <div className="md:col-span-1">
          <TransactionForm />
        </div>
        <div className="md:col-span-2">
          <TransactionsList />
        </div>
      </div>
    </div>
  )
}