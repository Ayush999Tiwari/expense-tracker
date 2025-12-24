"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Pagination, PaginationContent, PaginationEllipsis, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from "@/components/ui/pagination"
import { CategoryBadge } from "@/components/transactions/CategoryBadge"
import { formatCurrency } from "@/lib/format-utils"
import { formatDate } from "@/lib/date-utils"
import { SearchIcon, ArrowDownUp, FilterIcon, MoreVertical } from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { toast } from "@/hooks/use-toast"
import { mockData } from "@/lib/mock-data"

// Define the transaction interface
interface Transaction {
  _id: string;
  date: string;
  description: string;
  amount: number;
  type: 'income' | 'expense';
  category: string;
  createdAt?: string;
  updatedAt?: string;
}

// Define the API response interface
interface ApiResponse {
  success: boolean;
  count: number;
  total: number;
  data: Transaction[];
  totalPages: number;
  currentPage: number;
}

export function TransactionsList() {
  const [page, setPage] = useState(1)
  const [sortBy, setSortBy] = useState<string>("date")
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("desc")
  const [filter, setFilter] = useState<string>("")
  const [isClient, setIsClient] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [transactions, setTransactions] = useState<Transaction[]>([])
  const [totalPages, setTotalPages] = useState(1)
  const [totalTransactions, setTotalTransactions] = useState(0)
  
  // Set isClient to true when component mounts on client side
  useEffect(() => {
    setIsClient(true)
    fetchTransactions();
  }, [page])
  
  // Function to fetch transactions from the API
  const fetchTransactions = async () => {
    try {
      setIsLoading(true);
      const response = await fetch(`/api/transactions?page=${page}&limit=10`);
      
      if (!response.ok) {
        throw new Error('Failed to fetch transactions');
      }
      
      const data: ApiResponse = await response.json();
      
      if (data.success) {
        setTransactions(data.data);
        setTotalPages(data.totalPages);
        setTotalTransactions(data.total);
      } else {
        throw new Error('Failed to fetch transactions');
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to load transactions. Please try again.",
        variant: "destructive",
      });
      console.error('Error fetching transactions:', error);
      // Fallback to mock data if API fails
      const { transactions } = mockData;
      setTransactions(transactions as unknown as Transaction[]);
      setTotalPages(Math.ceil(transactions.length / 10));
      setTotalTransactions(transactions.length);
    } finally {
      setIsLoading(false);
    }
  };
  
  // Function to delete a transaction
  const deleteTransaction = async (id: string) => {
    try {
      const response = await fetch(`/api/transactions/${id}`, {
        method: 'DELETE',
      });
      
      if (!response.ok) {
        throw new Error('Failed to delete transaction');
      }
      
      // Remove the transaction from the state
      setTransactions(transactions.filter(tx => tx._id !== id));
      
      // Show success message
      toast({
        title: "Transaction deleted",
        description: "The transaction has been successfully deleted.",
      });
      
      // Refresh transactions if we deleted the last one on the page
      if (transactions.length === 1 && page > 1) {
        setPage(page - 1);
      } else {
        fetchTransactions();
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to delete transaction. Please try again.",
        variant: "destructive",
      });
      console.error('Error deleting transaction:', error);
    }
  };
  
  // Filter transactions based on search term
  const filteredTransactions = transactions.filter(
    (tx) => 
      tx.description.toLowerCase().includes(filter.toLowerCase()) ||
      tx.category.toLowerCase().includes(filter.toLowerCase())
  );
  
  // Sort transactions based on sort criteria
  const sortedTransactions = [...filteredTransactions].sort((a, b) => {
    if (sortBy === "amount") {
      return sortOrder === "asc" ? a.amount - b.amount : b.amount - a.amount;
    } else if (sortBy === "date") {
      return sortOrder === "asc" 
        ? new Date(a.date).getTime() - new Date(b.date).getTime()
        : new Date(b.date).getTime() - new Date(a.date).getTime();
    }
    return 0;
  });
  
  const toggleSort = (field: string) => {
    if (sortBy === field) {
      setSortOrder(sortOrder === "asc" ? "desc" : "asc");
    } else {
      setSortBy(field);
      setSortOrder("desc");
    }
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex flex-col space-y-3 sm:flex-row sm:items-center sm:justify-between sm:space-y-0">
          <CardTitle>All Transactions</CardTitle>
          <div className="flex items-center space-x-2">
            <div className="relative">
              <SearchIcon className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search..."
                className="w-full pl-8 sm:w-[200px] md:w-[260px]"
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
              />
            </div>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="rounded-md border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="cursor-pointer" onClick={() => toggleSort("date")}>
                  <div className="flex items-center space-x-1">
                    <span>Date</span>
                    {sortBy === "date" && (
                      <ArrowDownUp className="h-3 w-3" />
                    )}
                  </div>
                </TableHead>
                <TableHead>Description</TableHead>
                <TableHead>Category</TableHead>
                <TableHead className="cursor-pointer" onClick={() => toggleSort("amount")}>
                  <div className="flex items-center space-x-1">
                    <span>Amount</span>
                    {sortBy === "amount" && (
                      <ArrowDownUp className="h-3 w-3" />
                    )}
                  </div>
                </TableHead>
                <TableHead className="w-12"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {!isClient || isLoading ? (
                // Show loading state during server-side rendering or when loading
                <TableRow>
                  <TableCell colSpan={5} className="h-24 text-center">
                    Loading transactions...
                  </TableCell>
                </TableRow>
              ) : sortedTransactions.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={5} className="h-24 text-center">
                    No transactions found.
                  </TableCell>
                </TableRow>
              ) : (
                sortedTransactions.map((transaction) => (
                  <TableRow key={transaction._id}>
                    <TableCell className="font-medium">
                      {formatDate(transaction.date)}
                    </TableCell>
                    <TableCell>{transaction.description}</TableCell>
                    <TableCell>
                      <CategoryBadge category={transaction.category} />
                    </TableCell>
                    <TableCell className={transaction.type === 'expense' ? 'text-red-500' : 'text-green-500'}>
                      {transaction.type === 'expense' ? '-' : '+'}{formatCurrency(transaction.amount)}
                    </TableCell>
                    <TableCell>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon" className="h-8 w-8">
                            <MoreVertical className="h-4 w-4" />
                            <span className="sr-only">Open menu</span>
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem>Edit</DropdownMenuItem>
                          <DropdownMenuItem 
                            className="text-destructive"
                            onClick={() => deleteTransaction(transaction._id)}
                          >
                            Delete
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
        
        {isClient && !isLoading && (
          <Pagination className="mt-4">
            <PaginationContent>
              <PaginationItem>
                <PaginationPrevious 
                  onClick={() => setPage(Math.max(1, page - 1))}
                  className={page === 1 ? "pointer-events-none opacity-50" : "cursor-pointer"}
                />
              </PaginationItem>
              {Array.from({ length: Math.min(5, totalPages) }).map((_, i) => (
                <PaginationItem key={i}>
                  <PaginationLink
                    isActive={page === i + 1}
                    onClick={() => setPage(i + 1)}
                  >
                    {i + 1}
                  </PaginationLink>
                </PaginationItem>
              ))}
              {totalPages > 5 && (
                <>
                  <PaginationItem>
                    <PaginationEllipsis />
                  </PaginationItem>
                  <PaginationItem>
                    <PaginationLink onClick={() => setPage(totalPages)}>
                      {totalPages}
                    </PaginationLink>
                  </PaginationItem>
                </>
              )}
              <PaginationItem>
                <PaginationNext 
                  onClick={() => setPage(Math.min(totalPages, page + 1))}
                  className={page === totalPages ? "pointer-events-none opacity-50" : "cursor-pointer"}
                />
              </PaginationItem>
            </PaginationContent>
          </Pagination>
        )}
      </CardContent>
    </Card>
  )
}