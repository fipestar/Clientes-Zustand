import {useForm} from 'react-hook-form';
import Error from './Error';
import type {  DraftClient } from '../types';
import { useClientStore } from '../store';
import { useEffect } from 'react';
import { toast } from 'react-toastify';


export default function ClientForm() {

    const addClient = useClientStore(state => state.addClient)
    const updateClient = useClientStore(state => state.updateClient)
    const activeId = useClientStore(state => state.activeId)
    const clients = useClientStore(state => state.clients)
    const getClientById = useClientStore(state => state.getClientById)
    const {register, handleSubmit,setValue, formState: {errors}, reset} = useForm<DraftClient>();

    useEffect(()=> {
      const activeClient = clients.find(client => client.id === activeId)
      if(activeId && activeClient){      
        setValue('name', activeClient.name)
        setValue('email', activeClient.email)
        setValue('phone', activeClient.phone)
        setValue('role', activeClient.role)
        setValue('date', activeClient.date)
      } else {
        reset()
      }

    },[activeId, clients])

    const registerClient = (data: DraftClient) => {
       if(activeId){
         updateClient(data)
         toast.success('Cliente actualizado correctamente')
       } else {
        addClient(data);
        toast.success('Cliente agregado correctamente')
       }
       reset();
       getClientById('')
    }
  return (
    <div className="w-full">
      <p className="text-center text-gray-600 mb-8">
        Completa el formulario para añadir un nuevo cliente 📝 
      </p>

      <form
        className="space-y-5"
        noValidate
        onSubmit={handleSubmit(registerClient)}
      >
        <div className="group">
          <label htmlFor="name" className="text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
            <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
            Nombre Completo
          </label>
          <input
            id="name"
            type="text"
            placeholder="Ej: Juan Pérez"
            className="w-full p-3.5 rounded-xl border-2 border-gray-200 focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition-all duration-200 bg-gray-50 hover:bg-white"
            {...register('name',{
                required: 'El nombre del cliente es obligatorio'
            })}
          />
          {errors.name && (
            <Error>{errors.name?.message}</Error> 
          )}
        </div>

        <div className="group">
          <label htmlFor="email" className="text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
            <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            Correo Electrónico
          </label>
          <input
            id="email"
            type="email"
            placeholder="cliente@correo.com"
            className="w-full p-3.5 rounded-xl border-2 border-gray-200 focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition-all duration-200 bg-gray-50 hover:bg-white"
            {...register('email',{
                    required: 'El email es obligatorio',
                    pattern: {
                      value: /^\S+@\S+$/i,
                      message: 'El email no es válido'
                    }
                  })}
              />
              {errors.email && (
                <Error>{errors.email?.message}</Error>
              )}
          
        </div>

        <div className="group">
          <label htmlFor="phone" className="text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
            <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
            </svg>
            Teléfono
          </label>
          <input
            id="phone"
            type="tel"
            placeholder="Ej: +57 310 456 7890"
            className="w-full p-3.5 rounded-xl border-2 border-gray-200 focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition-all duration-200 bg-gray-50 hover:bg-white"
            {...register('phone',{
                required: 'El teléfono es obligatorio',                               
              })}
          />
          {errors.phone && (
            <Error>{errors.phone?.message}</Error>
          )}
        </div>

        <div className="group">
          <label htmlFor="role" className="text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
            <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
            </svg>
            Tipo de Cliente
          </label>
          <select
            id="role"
            className="w-full p-3.5 rounded-xl border-2 border-gray-200 focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition-all duration-200 bg-gray-50 hover:bg-white cursor-pointer"
            {...register('role',{
                required: 'El tipo de cliente es obligatorio'
            })}
            {...errors.role && (
              <Error>{errors.role?.message}</Error>
            )}

          >
            <option value="">Selecciona un tipo...</option>
            <option value="frecuente">🔄 Frecuente</option>
            <option value="nuevo">✨ Nuevo</option>
            <option value="vip">👑 VIP</option>
          </select>
        </div>

        <div className="group">
          <label htmlFor="date" className="text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
            <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            Fecha de Registro
          </label>
          <input
            id="date"
            type="date"
            className="w-full p-3.5 rounded-xl border-2 border-gray-200 focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition-all duration-200 bg-gray-50 hover:bg-white cursor-pointer"
            {...register('date',{
                required: 'La fecha de registro es obligatoria'
            })}
          />
            {errors.date && (
              <Error>{errors.date?.message}</Error>
            )}
        </div>

        <button
          type="submit"
          className="w-full bg-linear-to-r from-blue-600 to-blue-500 text-white font-bold py-4 rounded-xl hover:from-blue-700 hover:to-blue-600 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 flex items-center justify-center gap-2"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
          Guardar Cliente
        </button>
      </form>
    </div>
  )
}
