import React from 'react';
import { CalculationResult } from '../types';
import { FaCheck, FaTimes, FaClock, FaCalendarAlt } from 'react-icons/fa';

interface ResultDisplayProps {
  result: CalculationResult;
  onNewCalculation: () => void;
}

const ResultDisplay: React.FC<ResultDisplayProps> = ({ result, onNewCalculation }) => {
  const { podeAposentar, requisitos, tempoRestante } = result;

  const RequirementRow = ({ 
    label, 
    atual, 
    necessario, 
    atende, 
    unit = '' 
  }: { 
    label: string; 
    atual: string | number; 
    necessario: number; 
    atende: boolean; 
    unit?: string; 
  }) => (
    <div className="flex items-center justify-between py-3 border-b border-gray-200 last:border-b-0">
      <div className="flex items-center space-x-3">
        {atende ? (
          <FaCheck className="text-green-500 text-lg" />
        ) : (
          <FaTimes className="text-red-500 text-lg" />
        )}
        <span className="font-medium text-gray-700">{label}</span>
      </div>
      <div className="text-right">
        <div className={`font-semibold ${atende ? 'text-green-600' : 'text-red-600'}`}>
          {atual} {unit}
        </div>
        <div className="text-sm text-gray-500">
          Necessário: {necessario} {unit}
        </div>
      </div>
    </div>
  );

  return (
    <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-lg p-8">
      {/* Cabeçalho do resultado */}
      <div className="text-center mb-8">
        <div className={`inline-flex items-center justify-center w-20 h-20 rounded-full mb-4 ${
          podeAposentar ? 'bg-green-100' : 'bg-red-100'
        }`}>
          {podeAposentar ? (
            <FaCheck className="text-green-500 text-3xl" />
          ) : (
            <FaClock className="text-red-500 text-3xl" />
          )}
        </div>
        
        <h2 className={`text-3xl font-bold mb-2 ${
          podeAposentar ? 'text-green-600' : 'text-red-600'
        }`}>
          {podeAposentar ? 'Pode Aposentar!' : 'Ainda não pode aposentar'}
        </h2>
        
        <p className="text-gray-600 text-lg">
          {podeAposentar 
            ? 'Você atende todos os requisitos para aposentadoria voluntária'
            : 'Você ainda não atende todos os requisitos necessários'
          }
        </p>
      </div>

      {/* Detalhamento dos requisitos */}
      <div className="bg-gray-50 rounded-lg p-6 mb-6">
        <h3 className="text-xl font-semibold text-gray-800 mb-4">
          Requisitos para Aposentadoria Voluntária (Servidor Geral - RN)
        </h3>
        
        <div className="space-y-0">
          <RequirementRow
            label="Idade"
            atual={requisitos.idade.atual}
            necessario={requisitos.idade.necessaria}
            atende={requisitos.idade.atende}
            unit="anos"
          />
          
          <RequirementRow
            label="Tempo de Contribuição"
            atual={requisitos.tempoContribuicao.atual}
            necessario={requisitos.tempoContribuicao.necessario}
            atende={requisitos.tempoContribuicao.atende}
            unit="anos"
          />
          
          <RequirementRow
            label="Tempo de Serviço Público"
            atual={requisitos.tempoServicoPublico.atual}
            necessario={requisitos.tempoServicoPublico.necessario}
            atende={requisitos.tempoServicoPublico.atende}
            unit="anos"
          />
          
          <RequirementRow
            label="Tempo no Cargo"
            atual={requisitos.tempoNoCargo.atual}
            necessario={requisitos.tempoNoCargo.necessario}
            atende={requisitos.tempoNoCargo.atende}
            unit="anos"
          />
        </div>
      </div>

      {/* Tempo restante (se não puder aposentar) */}
      {!podeAposentar && tempoRestante && (
        <div className="bg-blue-50 rounded-lg p-6 mb-6">
          <div className="flex items-center mb-3">
            <FaCalendarAlt className="text-blue-500 text-lg mr-2" />
            <h3 className="text-lg font-semibold text-blue-800">
              Previsão para Aposentadoria
            </h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">
                {tempoRestante.anos}
              </div>
              <div className="text-sm text-blue-500">Anos restantes</div>
            </div>
            
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">
                {tempoRestante.meses}
              </div>
              <div className="text-sm text-blue-500">Meses restantes</div>
            </div>
            
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">
                {result.idadeAtual + tempoRestante.anos}
              </div>
              <div className="text-sm text-blue-500">Idade na aposentadoria</div>
            </div>
            
            <div className="text-center">
              <div className="text-lg font-semibold text-blue-600">
                {tempoRestante.dataAposentadoria}
              </div>
              <div className="text-sm text-blue-500">Data prevista</div>
            </div>
          </div>
        </div>
      )}

      {/* Ações */}
      <div className="flex flex-col sm:flex-row gap-4">
        <button
          onClick={onNewCalculation}
          className="flex-1 bg-gray-500 hover:bg-gray-600 text-white font-semibold py-3 px-6 rounded-lg transition duration-200"
        >
          Nova Simulação
        </button>
        
        <button
          onClick={() => window.print()}
          className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition duration-200"
        >
          Imprimir Resultado
        </button>
      </div>

      {/* Aviso legal */}
      <div className="mt-6 p-4 bg-yellow-50 border-l-4 border-yellow-400 rounded-r-lg">
        <p className="text-sm text-yellow-800">
          <strong>Importante:</strong> Este cálculo é apenas uma simulação baseada nas regras gerais. 
          Para informações precisas e oficiais, consulte o órgão previdenciário competente.
        </p>
      </div>
    </div>
  );
};

export default ResultDisplay;