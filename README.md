# 📋 Sistema de Gestión de Clientes con Zustand

Aplicación moderna de gestión de clientes desarrollada con **React**, **TypeScript**, **Zustand** y **Tailwind CSS**. Este proyecto demuestra el uso efectivo de Zustand para el manejo del estado global, incluyendo persistencia en LocalStorage y integración con DevTools.

![React](https://img.shields.io/badge/React-19.2-61DAFB?style=flat&logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?style=flat&logo=typescript&logoColor=white)
![Zustand](https://img.shields.io/badge/Zustand-5.0-FF6B00?style=flat)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.1-38B2AC?style=flat&logo=tailwind-css&logoColor=white)

## ✨ Características Principales

- ✅ **Gestión de Estado con Zustand**: Implementación completa de un store global con Zustand
- 💾 **Persistencia de Datos**: Los datos se guardan automáticamente en LocalStorage
- 🔧 **Redux DevTools**: Integración con Redux DevTools para debugging del estado
- 📝 **CRUD Completo**: Crear, leer, actualizar y eliminar clientes
- 🎨 **UI Moderna**: Diseño profesional con Tailwind CSS v4
- ✅ **Validación de Formularios**: Validación robusta con React Hook Form
- 🔔 **Notificaciones**: Feedback al usuario con React Toastify
- 📱 **Responsive Design**: Totalmente adaptable a diferentes dispositivos
- 🎯 **TypeScript**: Tipado estático para mayor seguridad y mantenibilidad

## 🚀 Tecnologías Utilizadas

### Core
- **React 19.2** - Biblioteca de UI
- **TypeScript 5.9** - Superset de JavaScript con tipado estático
- **Vite 7.2** - Build tool y dev server ultrarrápido

### Estado y Gestión de Datos
- **Zustand 5.0** - Librería de gestión de estado global
- **zustand/middleware** - Middlewares para persist y devtools
- **uuid** - Generación de IDs únicos para los clientes

### Formularios y Validación
- **React Hook Form 7.66** - Manejo eficiente de formularios
- **React Toastify 11.0** - Sistema de notificaciones

### Estilos
- **Tailwind CSS 4.1** - Framework de utilidades CSS

## 📦 Instalación

```bash
# Clonar el repositorio
git clone <tu-repositorio>

# Navegar al directorio
cd clientes-zustand

# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm run dev
```

La aplicación estará disponible en `http://localhost:5173`

## 🏗️ Estructura del Proyecto

```
clientes-zustand/
├── src/
│   ├── components/
│   │   ├── ClientDetails.tsx      # Tarjeta de detalles del cliente
│   │   ├── ClientDetailItem.tsx   # Item individual de detalle
│   │   ├── ClientForm.tsx         # Formulario de registro/edición
│   │   ├── ClientList.tsx         # Lista de clientes
│   │   └── Error.tsx              # Componente de mensajes de error
│   ├── types/
│   │   └── index.ts               # Definiciones de tipos TypeScript
│   ├── store.ts                   # ⭐ Store de Zustand
│   ├── App.tsx                    # Componente principal
│   ├── main.tsx                   # Punto de entrada
│   └── index.css                  # Estilos globales y Tailwind
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## 🎯 Implementación del Store con Zustand

### Configuración del Store

El corazón de la aplicación es el store de Zustand ubicado en `src/store.ts`:

```typescript
import { create } from 'zustand';
import { devtools, persist } from 'zustand/middleware';
import { v4 as uuidv4 } from 'uuid';
import type { Client, DraftClient } from './types';

type ClientState = {
    clients: Client[];
    activeId: Client['id'];
    addClient: (data: DraftClient) => void;
    deleteClient: (id: Client['id']) => void;
    getClientById: (id: Client['id']) => void;
    updateClient: (data: DraftClient) => void;
}

export const useClientStore = create<ClientState>()(
    devtools(
        persist(
            (set) => ({
                clients: [],
                activeId: '',
                addClient: (data) => {
                    const newClient = createClient(data);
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
                        clients: state.clients.map(client => 
                            client.id === state.activeId 
                                ? { id: state.activeId, ...data } 
                                : client
                        ),
                        activeId: ''
                    }))
                }
            }),
            {
                name: 'client-storage' // Nombre en LocalStorage
            }
        )
    )
)
```

### Características del Store

#### 1️⃣ **Estado Global**
```typescript
type ClientState = {
    clients: Client[];        // Array de todos los clientes
    activeId: Client['id'];   // ID del cliente en edición
    // ... métodos
}
```

#### 2️⃣ **Middleware de Persistencia**
```typescript
persist(
    (set) => ({ /* estado y acciones */ }),
    { name: 'client-storage' }
)
```
- Guarda automáticamente el estado en `localStorage`
- Recupera el estado al recargar la página
- Clave: `client-storage`

#### 3️⃣ **Integración con DevTools**
```typescript
devtools(
    persist(/* ... */)
)
```
- Permite debuggear el estado con Redux DevTools
- Visualiza todas las acciones y cambios de estado
- Time-travel debugging

#### 4️⃣ **Acciones del Store**

**Agregar Cliente**
```typescript
addClient: (data: DraftClient) => {
    const newClient = createClient(data);
    set((state) => ({
        clients: [...state.clients, newClient]
    }))
}
```

**Eliminar Cliente**
```typescript
deleteClient: (id: Client['id']) => {
    set((state) => ({
        clients: state.clients.filter(client => client.id !== id)
    }))
}
```

**Obtener Cliente para Editar**
```typescript
getClientById: (id: Client['id']) => {
    set(() => ({
        activeId: id
    }))
}
```

**Actualizar Cliente**
```typescript
updateClient: (data: DraftClient) => {
    set((state) => ({
        clients: state.clients.map(client => 
            client.id === state.activeId 
                ? { id: state.activeId, ...data } 
                : client
        ),
        activeId: '' // Limpia el ID activo después de actualizar
    }))
}
```

## 🔌 Uso del Store en Componentes

### Ejemplo en ClientForm

```typescript
import { useClientStore } from '../store';

export default function ClientForm() {
    // Seleccionar estado y acciones específicas
    const addClient = useClientStore(state => state.addClient);
    const updateClient = useClientStore(state => state.updateClient);
    const activeId = useClientStore(state => state.activeId);
    const clients = useClientStore(state => state.clients);
    const getClientById = useClientStore(state => state.getClientById);

    const registerClient = (data: DraftClient) => {
        if(activeId) {
            updateClient(data); // Actualizar cliente existente
            toast.success('Cliente actualizado correctamente');
        } else {
            addClient(data); // Agregar nuevo cliente
            toast.success('Cliente agregado correctamente');
        }
        reset();
        getClientById(''); // Limpiar estado activo
    }
}
```

### Ejemplo en ClientList

```typescript
import { useClientStore } from '../store';

export default function ClientList() {
    const clients = useClientStore(state => state.clients);
    
    return (
        <div>
            {clients.map((client) => (
                <ClientDetails key={client.id} client={client} />
            ))}
        </div>
    );
}
```

## 📝 Tipos TypeScript

```typescript
export type Client = {
    id: string;
    name: string;
    email: string;
    phone: number | string;
    role: string;
    date: Date;
}

export type DraftClient = Omit<Client, 'id'>; // Cliente sin ID para creación
```

## 🎨 Características de la UI

- **Gradientes modernos**: Uso de gradientes en fondos y textos
- **Iconos SVG**: Iconos personalizados en formularios y detalles
- **Efectos hover**: Transiciones suaves y efectos interactivos
- **Badges dinámicos**: Colores según tipo de cliente (VIP, Frecuente, Nuevo)
- **Scrollbar personalizado**: Estilo púrpura personalizado
- **Animaciones**: Shake en errores, elevación en botones
- **Responsive**: Adaptable a móviles, tablets y escritorio

## 🛠️ Scripts Disponibles

```bash
npm run dev      # Iniciar servidor de desarrollo
npm run build    # Compilar para producción
npm run preview  # Previsualizar build de producción
npm run lint     # Ejecutar ESLint
```

## 🎓 Conceptos Aprendidos

### Ventajas de Zustand

1. **Simplicidad**: Menos boilerplate que Redux
2. **Performance**: Renderizados optimizados automáticamente
3. **TypeScript**: Excelente soporte de tipos
4. **Middleware**: Persist y DevTools fáciles de integrar
5. **Sin Context**: No necesita providers envolviendo la app
6. **Tamaño**: Librería muy ligera (~2KB)

### Patrones Implementados

- ✅ Separación de concerns (componentes, tipos, store)
- ✅ Componentes reutilizables (ClientDetailItem)
- ✅ Custom hooks implícitos con Zustand
- ✅ Inmutabilidad en actualizaciones de estado
- ✅ TypeScript para type safety

## 🐛 Debugging con Redux DevTools

1. Instala [Redux DevTools Extension](https://chrome.google.com/webstore/detail/redux-devtools/)
2. Abre las DevTools en el navegador
3. Selecciona la pestaña "Redux"
4. Visualiza todas las acciones y cambios de estado en tiempo real

## 📚 Recursos

- [Zustand Documentation](https://docs.pmnd.rs/zustand/getting-started/introduction)
- [React Hook Form](https://react-hook-form.com/)
- [Tailwind CSS](https://tailwindcss.com/)
- [TypeScript](https://www.typescriptlang.org/)

## 📄 Licencia

Este proyecto es de código abierto y está disponible bajo la licencia MIT.

---

⭐ **Desarrollado con Zustand para una gestión de estado simple y efectiva**
    },
  },
])
```
