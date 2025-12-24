import { CategoriesHeader } from "@/components/categories/CategoriesHeader"
import { CategoriesList } from "@/components/categories/CategoriesList"
import { CategoryForm } from "@/components/categories/CategoryForm"

export default function CategoriesPage() {
  return (
    <div className="flex flex-col gap-6">
      <CategoriesHeader />
      
      <div className="grid gap-6 md:grid-cols-3">
        <div className="md:col-span-1">
          <CategoryForm />
        </div>
        <div className="md:col-span-2">
          <CategoriesList />
        </div>
      </div>
    </div>
  )
}