import type { CurrencyCode } from "@/lib/formatMoney"
import type { Category } from "@/features/categories/types"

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