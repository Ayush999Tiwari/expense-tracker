"use client"

import { usePathname } from 'next/navigation'
import Link from 'next/link'
import { cn } from '@/lib/utils'
import { 
  HomeIcon, 
  BarChart3Icon, 
  PieChartIcon, 
  TagIcon,
  CalendarIcon
} from 'lucide-react'

interface NavItem {
  title: string
  href: string
  icon: React.ReactNode
}

const navItems: NavItem[] = [
  {
    title: 'Dashboard',
    href: '/',
    icon: <HomeIcon className="h-5 w-5" />,
  },
  {
    title: 'Transactions',
    href: '/transactions',
    icon: <BarChart3Icon className="h-5 w-5" />,
  },
  {
    title: 'Categories',
    href: '/categories',
    icon: <TagIcon className="h-5 w-5" />,
  },
  {
    title: 'Budgets',
    href: '/budgets',
    icon: <PieChartIcon className="h-5 w-5" />,
  },
  {
    title: 'Analytics',
    href: '/analytics',
    icon: <CalendarIcon className="h-5 w-5" />,
  },
]

export default function Sidebar() {
  const pathname = usePathname()

  return (
    <div className="hidden border-r bg-card md:block min-h-screen w-64">
      <div className="flex flex-col gap-2 p-4">
        <div className="py-2">
          <h2 className="mb-2 px-4 text-lg font-semibold tracking-tight">
            Menu
          </h2>
          <nav className="space-y-1">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-all hover:bg-accent",
                  pathname === item.href
                    ? "bg-accent text-accent-foreground"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                {item.icon}
                {item.title}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </div>
  )
}