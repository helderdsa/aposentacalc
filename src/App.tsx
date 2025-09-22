import React from 'react'

function App() {
  return (
    <div className="min-h-screen bg-gray-100">
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold text-center text-gray-800 mb-8">
          Calculadora de Aposentadoria
        </h1>
        <div className="max-w-md mx-auto bg-white rounded-lg shadow-md p-6">
          <p className="text-lg text-gray-600 text-center">
            Sua aplicação React + TypeScript + Tailwind está funcionando!
          </p>
          <div className="mt-6 flex justify-center">
            <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
              Começar Cálculo
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App