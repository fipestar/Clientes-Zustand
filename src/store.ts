import {create } from 'zustand';
import { devtools, persist } from 'zustand/middleware';
import {v4 as uuidv4} from 'uuid'
import type { Client, DraftClient } from './types';

type ClientState = {
    clients: Client[];
    activeId: Client['id']
    addClient: (data: DraftClient) => void;
    deleteClient: (id: Client['id']) => void;
    getClientById: (id: Client['id']) => void;
    updateClient: (data: DraftClient) => void;
}

const createClient = (client: DraftClient) : Client => {
    return {...client, id: uuidv4() }
}

export const useClientStore = create<ClientState>()(
    devtools(
        persist(
            (set) => ({
                clients: [],
                activeId: '',
                addClient: (data) => {
                    const newClient = createClient(data)
                    set((state) => ({
                        clients: [...state.clients, newClient]
                    }))
                },
                deleteClient: (id) => {
                    set((state) => ({
                        clients: state.clients.filter(client => client.id !== id)
                    }))
                },
                getClientById: (id) => {
                    set(() => ({
                        activeId: id
                    }))
                },
                updateClient: (data) => {
                    set((state) => ({
                        clients: state.clients.map(client => client.id === state.activeId ? {id: state.activeId, ...data} : client),
                        activeId: ''
                    }))
                }
            }),
            {
                name: 'client-storage'
            }
        )
    )
)