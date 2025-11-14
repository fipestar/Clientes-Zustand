 import { ToastContainer } from 'react-toastify'
 import ClientForm from './components/ClientForm'
 import ClientList from './components/ClientList'
 import "react-toastify/dist/ReactToastify.css";

export default function App() {
  return (
    <main className="min-h-screen bg-linear-to-br from-blue-50 via-white to-purple-50">
      <header className="bg-white/80 backdrop-blur-sm shadow-lg border-b border-gray-200 py-10 px-6 sticky top-0 z-10">
        <div className="container mx-auto">
          <h1 className="font-extrabold text-5xl md:text-6xl text-center tracking-tight bg-linear-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Gestión de Clientes
          </h1>
          <p className="text-center text-gray-600 mt-3 text-lg">
            Registra, edita y controla tus clientes de forma profesional ✨
          </p>
        </div>
      </header>

      <section className="container mx-auto px-4 md:px-6 py-8 md:py-12">
        <div className="grid lg:grid-cols-2 gap-8 max-w-7xl mx-auto">
          <div className="bg-white rounded-3xl shadow-xl border border-gray-200 overflow-hidden hover:shadow-2xl transition-shadow duration-300">
            <div className="bg-linear-to-r from-blue-600 to-blue-500 px-8 py-6">
              <h2 className="font-bold text-2xl text-white flex items-center gap-2">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
                </svg>
                Registrar Cliente
              </h2>
            </div>
            <div className="p-8">
              <ClientForm /> 
            </div>
          </div>

          <div className="bg-white rounded-3xl shadow-xl border border-gray-200 overflow-hidden hover:shadow-2xl transition-shadow duration-300">
            <div className="bg-linear-to-r from-purple-600 to-purple-500 px-8 py-6">
              <h2 className="font-bold text-2xl text-white flex items-center gap-2">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
                Lista de Clientes
              </h2>
            </div>
            <div className="p-8">
              <ClientList />
            </div>
          </div>
        </div>
      </section>
      <ToastContainer />
    </main>
  )
}
