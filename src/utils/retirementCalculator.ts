import { CalculationData, CalculationResult } from '../types';

export const calculateRetirement = (data: CalculationData): CalculationResult => {
  const hoje = new Date();
  const nascimento = new Date(data.dataDeNascimento);
  const ingressoServicoPublico = new Date(data.dataDeIngressoServicoPublico);

  // Calcular idade atual
  const idadeAtual = hoje.getFullYear() - nascimento.getFullYear();
  const ajusteIdade = hoje < new Date(hoje.getFullYear(), nascimento.getMonth(), nascimento.getDate()) ? -1 : 0;
  const idadeAtualExata = idadeAtual + ajusteIdade;

  // Calcular tempo de serviço público em anos
  const tempoServicoPublicoEmMeses = (hoje.getFullYear() - ingressoServicoPublico.getFullYear()) * 12 + 
    (hoje.getMonth() - ingressoServicoPublico.getMonth());
  const tempoServicoPublicoEmAnos = Math.floor(tempoServicoPublicoEmMeses / 12);

  // Converter tempo de contribuição para decimal
  const tempoContribuicaoTotal = data.tempoDeContribuicao.anos + (data.tempoDeContribuicao.meses / 12);

  // Requisitos baseados no sexo (Servidor Geral RN)
  const requisitos = {
    idade: data.sexo === 'Mulher' ? 60 : 65,
    tempoContribuicao: 25,
    tempoServicoPublico: 10,
    tempoNoCargo: 5
  };

  // Verificar se atende cada requisito
  const atendeIdade = idadeAtualExata >= requisitos.idade;
  const atendeTempoContribuicao = tempoContribuicaoTotal >= requisitos.tempoContribuicao;
  const atendeTempoServicoPublico = tempoServicoPublicoEmAnos >= requisitos.tempoServicoPublico;
  const atendeTempoNoCargo = data.maisde5AnosNoCargo;

  // Verificar se pode aposentar
  const podeAposentar = atendeIdade && atendeTempoContribuicao && 
                       atendeTempoServicoPublico && atendeTempoNoCargo;

  // Calcular tempo restante se não puder aposentar
  let tempoRestante;
  if (!podeAposentar) {
    const anosRestantesIdade = Math.max(0, requisitos.idade - idadeAtualExata);
    const anosRestantesContribuicao = Math.max(0, requisitos.tempoContribuicao - tempoContribuicaoTotal);
    const anosRestantesServicoPublico = Math.max(0, requisitos.tempoServicoPublico - tempoServicoPublicoEmAnos);

    const maiorTempoRestante = Math.max(anosRestantesIdade, anosRestantesContribuicao, anosRestantesServicoPublico);
    const anos = Math.floor(maiorTempoRestante);
    const meses = Math.round((maiorTempoRestante - anos) * 12);

    const dataAposentadoria = new Date(hoje);
    dataAposentadoria.setFullYear(dataAposentadoria.getFullYear() + anos);
    dataAposentadoria.setMonth(dataAposentadoria.getMonth() + meses);

    tempoRestante = {
      anos,
      meses,
      dataAposentadoria: dataAposentadoria.toLocaleDateString('pt-BR')
    };
  }

  return {
    podeAposentar,
    idadeAtual: idadeAtualExata,
    idadeParaAposentar: requisitos.idade,
    tempoContribuicaoTotal,
    tempoServicoPublico: tempoServicoPublicoEmAnos,
    requisitos: {
      idade: {
        atual: idadeAtualExata,
        necessaria: requisitos.idade,
        atende: atendeIdade
      },
      tempoContribuicao: {
        atual: Math.floor(tempoContribuicaoTotal),
        necessario: requisitos.tempoContribuicao,
        atende: atendeTempoContribuicao
      },
      tempoServicoPublico: {
        atual: tempoServicoPublicoEmAnos,
        necessario: requisitos.tempoServicoPublico,
        atende: atendeTempoServicoPublico
      },
      tempoNoCargo: {
        atual: data.maisde5AnosNoCargo ? 'Sim (≥ 5 anos)' : 'Não (< 5 anos)',
        necessario: requisitos.tempoNoCargo,
        atende: atendeTempoNoCargo
      }
    },
    tempoRestante
  };
};