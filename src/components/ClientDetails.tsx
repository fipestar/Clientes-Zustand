import { toast } from "react-toastify"
import { useClientStore } from "../store"
import type { Client } from "../types"
import ClientDetailItem from "./ClientDetailItem"

type ClientDetailsProps = {
    client: Client
}

export default function ClientDetails({ client }: ClientDetailsProps) {
  const getRoleBadge = (role: string) => {
    const badges = {
      vip: 'bg-gradient-to-r from-yellow-400 to-amber-500 text-white',
      frecuente: 'bg-gradient-to-r from-green-400 to-emerald-500 text-white',
      nuevo: 'bg-gradient-to-r from-blue-400 to-cyan-500 text-white'
    }
    return badges[role as keyof typeof badges] || 'bg-gray-200 text-gray-700'
  }

  const getRoleIcon = (role: string) => {
    const icons = {
      vip: '👑',
      frecuente: '🔄',
      nuevo: '✨'
    }
    return icons[role as keyof typeof icons] || '👤'
  }

  const deleteClient = useClientStore((state) => state.deleteClient)
  const getClientById = useClientStore((state) => state.getClientById)

  const handleClick = () => {
    deleteClient(client.id)
    toast('Cliente eliminado correctamente', { type: 'error' })
  }
  

  return (
    <div className="group bg-linear-to-br from-gray-50 to-white p-6 rounded-2xl border-2 border-gray-200 hover:border-purple-300 hover:shadow-lg transition-all duration-300">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-14 h-14 rounded-full bg-linear-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white font-bold text-xl shadow-md">
          {client.name.charAt(0).toUpperCase()}
        </div>
        <div className="flex-1">
          <h3 className="font-bold text-xl text-gray-800 group-hover:text-purple-600 transition-colors">{client.name}</h3>
          <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${getRoleBadge(client.role)} shadow-sm mt-1`}>
            {getRoleIcon(client.role)} {client.role.toUpperCase()}
          </span>
        </div>
      </div>

      <div className="space-y-3">
        <ClientDetailItem 
          label="ID" 
          data={client.id}
          icon={
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 20l4-16m2 16l4-16M6 9h14M4 15h14" />
            </svg>
          }
        />
        
        <ClientDetailItem 
          label="Email" 
          data={client.email}
          icon={
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
          }
        />
        
        <ClientDetailItem 
          label="Teléfono" 
          data={String(client.phone)}
          icon={
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
            </svg>
          }
        />

        <ClientDetailItem 
          label="Tipo de Cliente" 
          data={client.role}
          icon={
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
            </svg>
          }
        />
        
        <ClientDetailItem 
          label="Fecha de Registro" 
          data={new Date(client.date).toLocaleDateString('es-ES', { year: 'numeric', month: 'long', day: 'numeric' })}
          icon={
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          }
        />
      </div>

      <div className="mt-6 pt-6 border-t border-gray-200 flex gap-3">
        <button 
          className="flex-1 bg-purple-100 text-purple-700 py-2.5 px-4 rounded-xl hover:bg-purple-200 transition-all font-semibold text-sm flex items-center justify-center gap-2 hover:shadow-md"
          onClick={() => getClientById(client.id)}
       >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
          </svg>
          Editar
        </button>
        <button 
           className="flex-1 bg-red-100 text-red-700 py-2.5 px-4 rounded-xl hover:bg-red-200 transition-all font-semibold text-sm flex items-center justify-center gap-2 hover:shadow-md"
           onClick={handleClick}>
          
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
          </svg>
          Eliminar
        </button>
      </div>
    </div>
  )
}
