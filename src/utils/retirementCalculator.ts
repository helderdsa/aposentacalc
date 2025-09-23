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

  // Requisitos baseados no sexo e categoria (Servidor Geral ou Professor RN)
  const requisitos = {
    idade: data.categoria === 'Professor' ? 
      (data.sexo === 'Mulher' ? 53 : 58) : 
      (data.sexo === 'Mulher' ? 60 : 65),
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
  let idadeNaAposentadoria = idadeAtualExata;
  
  if (!podeAposentar) {
    const anosRestantesIdade = Math.max(0, requisitos.idade - idadeAtualExata);
    const anosRestantesContribuicao = Math.max(0, requisitos.tempoContribuicao - tempoContribuicaoTotal);
    const anosRestantesServicoPublico = Math.max(0, requisitos.tempoServicoPublico - tempoServicoPublicoEmAnos);

    const maiorTempoRestante = Math.max(anosRestantesIdade, anosRestantesContribuicao, anosRestantesServicoPublico);
    const anos = Math.floor(maiorTempoRestante);
    const meses = Math.round((maiorTempoRestante - anos) * 12);

    // Calcular data de aposentadoria
    const dataAposentadoria = new Date(hoje);
    dataAposentadoria.setFullYear(dataAposentadoria.getFullYear() + anos);
    dataAposentadoria.setMonth(dataAposentadoria.getMonth() + meses);

    // Arredondar para o próximo mês (sempre dia 1)
    dataAposentadoria.setDate(1);
    dataAposentadoria.setMonth(dataAposentadoria.getMonth() + 1);

    // Calcular idade exata na data de aposentadoria
    const anosNaAposentadoria = dataAposentadoria.getFullYear() - nascimento.getFullYear();
    const jaFezAniversarioNaAposentadoria = dataAposentadoria.getMonth() > nascimento.getMonth() || 
      (dataAposentadoria.getMonth() === nascimento.getMonth() && dataAposentadoria.getDate() >= nascimento.getDate());
    
    idadeNaAposentadoria = jaFezAniversarioNaAposentadoria ? anosNaAposentadoria : anosNaAposentadoria - 1;

    // Formatar data para mostrar apenas mês/ano
    const mesesNomes = [
      'Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
      'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'
    ];
    const dataFormatada = `${mesesNomes[dataAposentadoria.getMonth()]}/${dataAposentadoria.getFullYear()}`;

    tempoRestante = {
      anos,
      meses,
      dataAposentadoria: dataFormatada,
      idadeNaAposentadoria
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