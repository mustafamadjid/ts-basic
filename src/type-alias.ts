// Union type
export type ID = number | string

export type Category = {
    id: ID,
    name: string
}

export type Product = {
    id: ID,
    name: string,
    price: number,
    category: Category
}

// Optional properties
export type User = {
    id: ID,
    name: string,
    email?: string
}