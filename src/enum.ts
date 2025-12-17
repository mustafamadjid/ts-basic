export enum CustomerType { 
    REGULAR,
    VIP
}

export type Customer = {
    id: number,
    name: string,
    type: CustomerType
}