export type CurrencyCode = "THB"

export const formatMoney = (amountMinor: number, currency: CurrencyCode) => {
    const formatter = new Intl.NumberFormat("th-TH", {
        style: "currency",
        currency
    })
    const decimals = formatter.resolvedOptions().maximumFractionDigits ?? 2

    return formatter.format(amountMinor / 10 ** decimals);
};

