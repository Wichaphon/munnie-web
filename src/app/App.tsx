import { TransactionItem } from "@/features/transactions/components/TransactionItem";
import type { Transaction } from "@/features/transactions/types";

const cafeAmazon : Transaction = {
    id: "1",
    type: "expense",
    title: "Cafe Amazon",
    category: { id: "food", name: "Food & Drink", icon: "coffee", color: "blue" },
    walletName: "Test Wallet",
    amountMinor: 8930943,
    currency: "THB",
    occurredAt: "2027-01-02T09:15:00+07:00",
    hasSlip: true
}

export const App = () => {
    return <div className="mx-auto min-h-dvh max-w-md px-5 py-4">
      <h1 className="font-display text-headline-lg">Munnie Tracking</h1>
      <TransactionItem transaction={cafeAmazon}/>
    </div>
};