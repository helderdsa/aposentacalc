import React from 'react';
import { CalculationResult } from '../types';
import { FaCheck, FaTimes, FaClock, FaCalendarAlt } from 'react-icons/fa';

interface ResultDisplayProps {
  result: CalculationResult;
  onNewCalculation: () => void;
}

const ResultDisplay: React.FC<ResultDisplayProps> = ({ result, onNewCalculation }) => {
  const { podeAposentar, requisitos, tempoRestante } = result;

  const getTituloCategoria = () => {
    // Precisamos acessar a categoria do resultado ou dos dados originais
    // Por enquanto, vamos inferir pela idade necessária
    const idadeNecessaria = requisitos.idade.necessaria;
    const isProfesor = idadeNecessaria === 53 || idadeNecessaria === 58;
    
    return isProfesor 
      ? 'Requisitos para Aposentadoria Voluntária (Professor - RN)'
      : 'Requisitos para Aposentadoria Voluntária (Servidor Geral - RN)';
  };

  const getIdadeMinimaPorCategoria = () => {
    const idadeNecessaria = requisitos.idade.necessaria;
    const isProfesor = idadeNecessaria === 53 || idadeNecessaria === 58;
    
    if (isProfesor) {
      return 'Professor - Mulher: 53 anos | Homem: 58 anos';
    }
    return 'Servidor Geral - Mulher: 60 anos | Homem: 65 anos';
  };

  const getCategoriaBadge = () => {
    const idadeNecessaria = requisitos.idade.necessaria;
    const isProfesor = idadeNecessaria === 53 || idadeNecessaria === 58;
    
    return isProfesor ? '🎓 Professor' : '🏢 Servidor Geral';
  };

  const getCategoriaRegraTransicao = () => {
    if (!result.regraTransicao) return '';
    
    const idadeTransicao = result.regraTransicao.requisitos.idade.necessaria;
    // Professor: 48 (mulher) ou 53 (homem)
    // Servidor: 55 (mulher) ou 60 (homem)
    const isProfessor = idadeTransicao === 48 || idadeTransicao === 53;
    
    return isProfessor ? 'Professor' : 'Servidor';
  };

  const getCategoriaStyle = () => {
    const idadeNecessaria = requisitos.idade.necessaria;
    const isProfesor = idadeNecessaria === 53 || idadeNecessaria === 58;
    
    return isProfesor 
      ? 'bg-purple-100 text-purple-800' 
      : 'bg-blue-100 text-blue-800';
  };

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
        
        {/* Indicador da categoria */}
        <div className="mt-3">
          <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${getCategoriaStyle()}`}>
            {getCategoriaBadge()}
          </span>
        </div>
      </div>

      {/* Informação sobre requisitos por categoria */}
      <div className="bg-indigo-50 rounded-lg p-4 mb-6">
        <h4 className="font-semibold text-indigo-800 mb-2">Requisitos de Idade por Categoria:</h4>
        <p className="text-indigo-700 text-sm">{getIdadeMinimaPorCategoria()}</p>
      </div>

      {/* Detalhamento dos requisitos */}
      <div className="bg-gray-50 rounded-lg p-6 mb-6">
        <h3 className="text-xl font-semibold text-gray-800 mb-4">
          {getTituloCategoria()}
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
                {tempoRestante.idadeNaAposentadoria}
              </div>
              <div className="text-sm text-blue-500">Idade na aposentadoria</div>
            </div>
            
            <div className="text-center">
              <div className="text-lg font-semibold text-blue-600">
                {tempoRestante.dataAposentadoria}
              </div>
              <div className="text-sm text-blue-500">Mês/ano previsto</div>
            </div>
          </div>
        </div>
      )}

      {/* Regra de Transição com Pedágio (apenas para Servidor) */}
      {result.regraTransicao && (
        <div className="bg-orange-50 border-2 border-orange-200 rounded-lg p-6 mb-6">
          <div className="text-center mb-6">
            <div className={`inline-flex items-center justify-center w-20 h-20 rounded-full mb-4 ${
              result.regraTransicao.podeAposentar ? 'bg-orange-100' : 'bg-red-100'
            }`}>
              {result.regraTransicao.podeAposentar ? (
                <FaCheck className="text-orange-500 text-3xl" />
              ) : (
                <FaClock className="text-red-500 text-3xl" />
              )}
            </div>
            
            <h2 className={`text-2xl font-bold mb-2 ${
              result.regraTransicao.podeAposentar ? 'text-orange-600' : 'text-red-600'
            }`}>
              Regra de Transição com Pedágio
            </h2>
            
            <p className="text-gray-600 text-lg mb-3">
              {result.regraTransicao.podeAposentar 
                ? 'Você pode aposentar por esta regra!'
                : 'Você ainda não atende os requisitos desta regra'
              }
            </p>

            {/* Badge indicativo */}
            <div className="mb-4">
              <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-orange-100 text-orange-800">
                ⚖️ {getCategoriaRegraTransicao()} - Regra de Transição
              </span>
            </div>

            {/* Informações do Pedágio */}
            <div className="bg-white rounded-lg p-4 mb-4">
              <h4 className="font-semibold text-orange-800 mb-3">Como funciona o Pedágio:</h4>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-3">
                <div className="text-center p-3 bg-orange-100 rounded">
                  <div className="text-xl font-bold text-orange-700">
                    {result.regraTransicao.tempoFaltanteEm2020.anos}a {result.regraTransicao.tempoFaltanteEm2020.meses}m
                  </div>
                  <div className="text-xs text-orange-600">Faltava em 30/09/2020</div>
                </div>
                
                <div className="text-center p-3 bg-orange-100 rounded">
                  <div className="text-xl font-bold text-orange-700">
                    {result.regraTransicao.pedagio.anos}a {result.regraTransicao.pedagio.meses}m
                  </div>
                  <div className="text-xs text-orange-600">Pedágio (50%)</div>
                </div>
                
                <div className="text-center p-3 bg-orange-100 rounded">
                  <div className="text-xl font-bold text-orange-700">
                    {result.regraTransicao.tempoContribuicaoComPedagio.anos}a {result.regraTransicao.tempoContribuicaoComPedagio.meses}m
                  </div>
                  <div className="text-xs text-orange-600">Total com Pedágio</div>
                </div>
              </div>
              <p className="text-sm text-orange-700">
                Pedágio = 50% do tempo que faltava para o tempo de contribuição mínimo em 30/09/2020
              </p>
            </div>
          </div>

          {/* Requisitos da Regra de Transição */}
          <div className="bg-white rounded-lg p-6 mb-4">
            <h3 className="text-xl font-semibold text-gray-800 mb-4">
              Requisitos da Regra de Transição ({getCategoriaRegraTransicao()} - RN)
            </h3>
            
            <div className="space-y-0">
              <RequirementRow
                label="Idade"
                atual={result.regraTransicao.requisitos.idade.atual}
                necessario={result.regraTransicao.requisitos.idade.necessaria}
                atende={result.regraTransicao.requisitos.idade.atende}
                unit="anos"
              />
              
              <RequirementRow
                label="Tempo de Contribuição (com Pedágio)"
                atual={result.regraTransicao.requisitos.tempoContribuicao.atual}
                necessario={result.regraTransicao.requisitos.tempoContribuicao.necessario}
                atende={result.regraTransicao.requisitos.tempoContribuicao.atende}
                unit="anos"
              />
              
              <RequirementRow
                label="Tempo de Serviço Público"
                atual={result.regraTransicao.requisitos.tempoServicoPublico.atual}
                necessario={result.regraTransicao.requisitos.tempoServicoPublico.necessario}
                atende={result.regraTransicao.requisitos.tempoServicoPublico.atende}
                unit="anos"
              />
              
              <RequirementRow
                label="Tempo no Cargo"
                atual={result.regraTransicao.requisitos.tempoNoCargo.atual}
                necessario={result.regraTransicao.requisitos.tempoNoCargo.necessario}
                atende={result.regraTransicao.requisitos.tempoNoCargo.atende}
                unit="anos"
              />
            </div>
          </div>

          {/* Tempo restante da regra de transição */}
          {!result.regraTransicao.podeAposentar && result.regraTransicao.tempoRestante && (
            <div className="bg-orange-100 rounded-lg p-6">
              <div className="flex items-center mb-3">
                <FaCalendarAlt className="text-orange-600 text-lg mr-2" />
                <h3 className="text-lg font-semibold text-orange-800">
                  Previsão para Aposentadoria (Regra de Transição)
                </h3>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-orange-600">
                    {result.regraTransicao.tempoRestante.anos}
                  </div>
                  <div className="text-sm text-orange-500">Anos restantes</div>
                </div>
                
                <div className="text-center">
                  <div className="text-2xl font-bold text-orange-600">
                    {result.regraTransicao.tempoRestante.meses}
                  </div>
                  <div className="text-sm text-orange-500">Meses restantes</div>
                </div>
                
                <div className="text-center">
                  <div className="text-2xl font-bold text-orange-600">
                    {result.regraTransicao.tempoRestante.idadeNaAposentadoria}
                  </div>
                  <div className="text-sm text-orange-500">Idade na aposentadoria</div>
                </div>
                
                <div className="text-center">
                  <div className="text-lg font-semibold text-orange-600">
                    {result.regraTransicao.tempoRestante.dataAposentadoria}
                  </div>
                  <div className="text-sm text-orange-500">Mês/ano previsto</div>
                </div>
              </div>
            </div>
          )}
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