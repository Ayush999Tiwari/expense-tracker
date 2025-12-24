import { generateRecentDates } from './date-utils'

// This file contains mock data for development purposes
// In a real app, this would be replaced with API calls

const recentDates = generateRecentDates(30)

// Use a deterministic seed for random generation
const seededRandom = (seed: number) => {
  let value = seed;
  return () => {
    value = (value * 9301 + 49297) % 233280;
    return value / 233280;
  };
};

// Create a random generator with a fixed seed
const random = seededRandom(42);

// Helper to generate deterministic IDs
const generateId = (index: number): string => `id-${index.toString().padStart(3, '0')}`;

// Create mock transactions
const createMockTransactions = (count: number) => {
  const transactions = [];
  const categories = ['Housing', 'Transportation', 'Food & Dining', 'Healthcare', 'Entertainment', 'Shopping', 'Others'];
  
  for (let i = 0; i < count; i++) {
    const type = random() > 0.7 ? 'income' : 'expense';
    const amount = type === 'income' 
      ? Math.floor(random() * 3000) + 1000 
      : Math.floor(random() * 500) + 20;
    
    const daysAgo = Math.floor(random() * 30);
    const date = new Date();
    date.setDate(date.getDate() - daysAgo);
    
    const incomeDescriptions = ['Salary', 'Freelance Work', 'Investment Return', 'Gift', 'Refund'];
    const expenseDescriptions = ['Grocery Shopping', 'Restaurant Bill', 'Gas Station', 'Coffee Shop', 'Clothing Store', 'Mobile Bill', 'Internet Bill', 'Streaming Service', 'Doctor Visit'];
    
    transactions.push({
      id: generateId(i),
      date: date.toISOString(),
      description: type === 'income' 
        ? incomeDescriptions[Math.floor(random() * incomeDescriptions.length)]
        : expenseDescriptions[Math.floor(random() * expenseDescriptions.length)],
      type,
      category: type === 'income' ? 'Income' : categories[Math.floor(random() * categories.length)],
      amount
    });
  }
  
  // Sort by date, newest first
  return transactions.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
};

// Create mock categories
const createMockCategories = () => [
  { id: 'cat1', name: 'Housing', color: '#ef4444', transactionCount: 12, description: 'Rent, mortgage, utilities, etc.' },
  { id: 'cat2', name: 'Transportation', color: '#f97316', transactionCount: 8, description: 'Gas, public transit, car maintenance' },
  { id: 'cat3', name: 'Food & Dining', color: '#f59e0b', transactionCount: 23, description: 'Groceries, restaurants, takeout' },
  { id: 'cat4', name: 'Healthcare', color: '#84cc16', transactionCount: 4, description: 'Doctor visits, medications, insurance' },
  { id: 'cat5', name: 'Entertainment', color: '#06b6d4', transactionCount: 7, description: 'Movies, games, hobbies' },
  { id: 'cat6', name: 'Shopping', color: '#3b82f6', transactionCount: 15, description: 'Clothing, electronics, personal items' },
  { id: 'cat7', name: 'Others', color: '#8b5cf6', transactionCount: 10, description: 'Miscellaneous expenses' },
];

// Create mock budgets
const createMockBudgets = () => [
  { id: 'bud1', category: 'Housing', amount: 1500, spentAmount: 1350, period: 'monthly' },
  { id: 'bud2', category: 'Transportation', amount: 400, spentAmount: 320, period: 'monthly' },
  { id: 'bud3', category: 'Food & Dining', amount: 600, spentAmount: 710, period: 'monthly' },
  { id: 'bud4', category: 'Entertainment', amount: 200, spentAmount: 170, period: 'monthly' },
  { id: 'bud5', category: 'Shopping', amount: 300, spentAmount: 380, period: 'monthly' },
];

// Create summary data
const createSummaryData = () => ({
  monthlyIncome: 5200,
  monthlyExpenses: 3600,
  savingsRate: 31,
  topCategories: [
    { id: 'cat1', name: 'Housing', amount: 1350 },
    { id: 'cat3', name: 'Food & Dining', amount: 710 },
    { id: 'cat6', name: 'Shopping', amount: 380 },
  ]
});

// Create monthly trend data
const createMonthlyTrendData = () => [
  { month: 'Jan', income: 5100, expense: 3700 },
  { month: 'Feb', income: 5200, expense: 3800 },
  { month: 'Mar', income: 5000, expense: 3500 },
  { month: 'Apr', income: 5300, expense: 3900 },
  { month: 'May', income: 5150, expense: 3600 },
  { month: 'Jun', income: 5200, expense: 3600 },
];

// Create category distribution data
const createCategoryDistributionData = () => [
  { name: 'Housing', value: 1350 },
  { name: 'Food & Dining', value: 710 },
  { name: 'Transportation', value: 320 },
  { name: 'Entertainment', value: 170 },
  { name: 'Shopping', value: 380 },
  { name: 'Others', value: 670 },
];

// Create spending trends data
const createSpendingTrendsData = () => [
  { month: 'Jul', income: 5000, expenses: 3500 },
  { month: 'Aug', income: 5100, expenses: 3600 },
  { month: 'Sep', income: 4900, expenses: 3400 },
  { month: 'Oct', income: 5200, expenses: 3700 },
  { month: 'Nov', income: 5300, expenses: 3800 },
  { month: 'Dec', income: 5400, expenses: 3900 },
];

// Create monthly comparison data
const createMonthlyComparisonData = () => [
  { name: 'Housing', lastMonth: 1400, currentMonth: 1350 },
  { name: 'Food', lastMonth: 680, currentMonth: 710 },
  { name: 'Transport', lastMonth: 350, currentMonth: 320 },
  { name: 'Shopping', lastMonth: 350, currentMonth: 380 },
];

// Create spending habits data
const createSpendingHabitsData = () => [
  { name: 'Weekdays', value: 2100 },
  { name: 'Weekends', value: 1500 },
  { name: 'Morning', value: 800 },
  { name: 'Evening', value: 2800 },
];

// Create budget summary data
const createBudgetSummaryData = () => ({
  budgetAmount: 3000,
  spentAmount: 2930,
  categories: [
    { name: 'Housing', budgetAmount: 1500, spentAmount: 1350 },
    { name: 'Food', budgetAmount: 600, spentAmount: 710 },
    { name: 'Transport', budgetAmount: 400, spentAmount: 320 },
    { name: 'Shopping', budgetAmount: 300, spentAmount: 380 },
    { name: 'Other', budgetAmount: 200, spentAmount: 170 },
  ]
});

// Create insights data
const createInsightsData = () => [
  {
    id: 'insight1',
    type: 'saving',
    title: 'Reduce food delivery expenses',
    description: 'You spent $210 on food delivery last month. Cooking at home more often could save you money.',
    impact: 180
  },
  {
    id: 'insight2',
    type: 'warning',
    title: 'Food budget exceeded',
    description: 'You\'ve exceeded your monthly food budget by 18%. Consider adjusting your budget or spending habits.'
  },
  {
    id: 'insight3',
    type: 'info',
    title: 'Consistent savings',
    description: 'You\'ve maintained a savings rate above 30% for 3 consecutive months. Great job!'
  },
  {
    id: 'insight4',
    type: 'spending',
    title: 'Entertainment spending increase',
    description: 'Your entertainment spending increased by 35% compared to last month.',
    impact: 70
  },
  {
    id: 'insight5',
    type: 'saving',
    title: 'Subscription audit',
    description: 'You have 7 active subscriptions totaling $89/month. Consider reviewing which ones you actually use.',
    impact: 45
  }
];

// Generate all mock data once
const allTransactions = createMockTransactions(50);
const recentTransactions = allTransactions.slice(0, 5);

// Export the mock data
export const mockData = {
  transactions: allTransactions,
  recentTransactions: recentTransactions,
  categories: createMockCategories(),
  budgets: createMockBudgets(),
  summary: createSummaryData(),
  monthlyTrend: createMonthlyTrendData(),
  categoryDistribution: createCategoryDistributionData(),
  spendingTrends: createSpendingTrendsData(),
  monthlyComparison: createMonthlyComparisonData(),
  spendingHabits: createSpendingHabitsData(),
  budgetSummary: createBudgetSummaryData(),
  insights: createInsightsData(),
};