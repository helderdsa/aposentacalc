import { useState } from 'react'
import CalculationForm from './components/CalculationForm'
import ResultDisplay from './components/ResultDisplay'
import { CalculationData, CalculationResult } from './types'
import { calculateRetirement } from './utils/retirementCalculator'

function App() {
  const [calculationResult, setCalculationResult] = useState<CalculationResult | null>(null);

  const handleFormSubmit = (data: CalculationData) => {
    const result = calculateRetirement(data);
    setCalculationResult(result);
  };

  const resetForm = () => {
    setCalculationResult(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold text-center text-gray-800 mb-8">
          Calculadora de Aposentadoria
        </h1>
        
        {!calculationResult ? (
          <CalculationForm onSubmit={handleFormSubmit} />
        ) : (
          <ResultDisplay result={calculationResult} onNewCalculation={resetForm} />
        )}
      </div>
    </div>
  )
}

export default App