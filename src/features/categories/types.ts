export type CategoryIconName = "coffee" | "briefcase" | "train" | "bag"
export type CategoryColor = "blue" | "green" | "red" | "yellow"

export type Category = {
    id: string,
    name: string,
    icon: CategoryIconName,
    color: CategoryColor
}