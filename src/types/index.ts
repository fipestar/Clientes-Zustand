export type Client = {
    id: string
    name: string
    email: string
    phone: number | string
    role: string
    date: Date
}

export type DraftClient = Omit<Client, 'id'>