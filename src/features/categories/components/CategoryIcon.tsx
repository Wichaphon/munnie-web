import type { Category, CategoryColor, CategoryIconName } from "@/features/categories/types"
import { Briefcase, Coffee, ShoppingBag, Train, ArrowLeftRight } from "lucide-react"
import type { LucideIcon } from "lucide-react/types"

type CategoryIconProps = {
    category: Category | null,
}

const icons: Record<CategoryIconName, LucideIcon> = {
    coffee: Coffee,
    briefcase: Briefcase,
    train: Train,
    bag: ShoppingBag,
}

const colors: Record<CategoryColor, string> = {
    blue: "bg-primary-container text-primary",
    green: "bg-income-container text-income-text",
    red: "bg-expense-container text-expense-text",
    yellow: "bg-warning-container text-warning",
}

export const CategoryIcon = ({ category }: CategoryIconProps) => {
    const Icon = category ? icons[category.icon] : ArrowLeftRight
    const Color = category ? colors[category.color] : colors.blue

    return <div className={`flex size-10 shrink-0 items-center justify-center rounded-full ${Color}`}>
        <Icon className="size-5" aria-hidden="true" />
    </div>
}