const timeFormatter = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit" })
const dayFormatter = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short" })

export const formatDateTime = (isoDate: string) => {
    const date = new Date(isoDate)
    const time = timeFormatter.format(date)

    const today = new Date()
    const yesterday = new Date()
    yesterday.setDate(today.getDate() - 1)

    if (date.toDateString() === today.toDateString()) { 
        return `Today, ${time}`
    } else if (date.toDateString() === yesterday.toDateString()){
        return `Yesterday, ${time}`
    }

    return `${dayFormatter.format(date)}, ${time}`
}