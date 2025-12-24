import { Badge } from "@/components/ui/badge"
import { 
  HomeIcon, 
  CarIcon, 
  UtensilsIcon, 
  HeartPulseIcon, 
  SmileIcon, 
  ShoppingBagIcon, 
  MoreHorizontalIcon 
} from "lucide-react"
import { cn } from "@/lib/utils"

interface CategoryIconProps {
  category: string
  className?: string
}

const CategoryIcon = ({ category, className }: CategoryIconProps) => {
  switch (category.toLowerCase()) {
    case 'housing':
      return <HomeIcon className={cn("h-3 w-3", className)} />
    case 'transportation':
      return <CarIcon className={cn("h-3 w-3", className)} />
    case 'food & dining':
      return <UtensilsIcon className={cn("h-3 w-3", className)} />
    case 'healthcare':
      return <HeartPulseIcon className={cn("h-3 w-3", className)} />
    case 'entertainment':
      return <SmileIcon className={cn("h-3 w-3", className)} />
    case 'shopping':
      return <ShoppingBagIcon className={cn("h-3 w-3", className)} />
    default:
      return <MoreHorizontalIcon className={cn("h-3 w-3", className)} />
  }
}

export function CategoryBadge({ category }: { category: string }) {
  return (
    <Badge variant="outline" className="flex items-center gap-1 px-2 py-0.5 text-xs">
      <CategoryIcon category={category} />
      {category}
    </Badge>
  )
}