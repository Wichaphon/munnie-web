import { formatMoney } from "@/lib/formatMoney"
import { formatDateTime } from "@/lib/formatDateTime"
import type { Transaction, TransactionType } from "@/features/transactions/types"
import { CategoryIcon } from "@/features/categories/components/CategoryIcon"

type TransactionItemProps = {
    transaction: Transaction,
}

const amountStyles: Record<TransactionType, { sign: string, className: string}> = {
    income: { sign: "+", className: "text-income-text" },
    expense: { sign: "-", className: "text-expense-text" },
    transfer: { sign: "", className: "text-deep-navy" },
}

export const TransactionItem = ({ transaction } : TransactionItemProps) => {
const { sign, className } = amountStyles[transaction.type]

    return (
    <div className="flex items-center gap-3 py-4">
        <CategoryIcon category={transaction.category}/>

        {/* title box */}
        <div className="min-w-0 flex-1">
            <div className="mb-0.5 flex items-center gap-2">
                <p className="truncate text-label-lg">{transaction.title}</p>
                {transaction.hasSlip && (
                    <span className="shrink-0 rounded-sm bg-primary-container px-1 text-label-sm text-primary">
                        Slip
                    </span>
                )}
            </div>
            <p className="truncate text-body-sm text-muted-slate">
                {transaction.walletName} · {formatDateTime(transaction.occurredAt)}
            </p>
        </div>

        {/* amount */}
        <p className={`shrink-0 text-label-lg ${className}`}>
            {sign}{formatMoney(transaction.amountMinor, transaction.currency)}
        </p>
    </div>
)
}