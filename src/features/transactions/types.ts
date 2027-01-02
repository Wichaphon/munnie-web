import type { CurrencyCode } from "@/lib/formatMoney"

export type TransactionType = "income" | "expense" | "transfer"

export type Transaction = { 
    id: string,
    type: TransactionType,
    title: string,
    category: Category | null,
    walletName: string,
    amountMinor: number,
    currency : CurrencyCode,
    occurredAt: string,
    hasSlip: boolean,
}

export type CategoryIcon = "coffee" | "briefcase" | "train" | "bag"

export type Category = {
    id: string,
    name: string,
    icon: CategoryIcon,
}