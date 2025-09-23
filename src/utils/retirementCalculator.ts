import { CalculationData, CalculationResult } from '../types';

export const calculateRetirement = (data: CalculationData): CalculationResult => {
  const hoje = new Date();
  const nascimento = new Date(data.dataDeNascimento);
  const ingressoServicoPublico = new Date(data.dataDeIngressoServicoPublico);
  const dataReferenciaPedagio = new Date('2020-09-30');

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

  // Função para calcular tempo restante
  const calcularTempoRestante = (requisitos: any) => {
    const anosRestantesIdade = Math.max(0, requisitos.idade - idadeAtualExata);
    const anosRestantesContribuicao = Math.max(0, requisitos.tempoContribuicao - tempoContribuicaoTotal);
    const anosRestantesServicoPublico = Math.max(0, requisitos.tempoServicoPublico - tempoServicoPublicoEmAnos);

    const maiorTempoRestante = Math.max(anosRestantesIdade, anosRestantesContribuicao, anosRestantesServicoPublico);
    
    if (maiorTempoRestante === 0) return undefined;

    const anos = Math.floor(maiorTempoRestante);
    const meses = Math.round((maiorTempoRestante - anos) * 12);

    // Calcular data de aposentadoria
    const dataAposentadoria = new Date(hoje);
    dataAposentadoria.setFullYear(dataAposentadoria.getFullYear() + anos);
    dataAposentadoria.setMonth(dataAposentadoria.getMonth() + meses);
    dataAposentadoria.setDate(1);
    dataAposentadoria.setMonth(dataAposentadoria.getMonth() + 1);

    // Calcular idade exata na data de aposentadoria
    const anosNaAposentadoria = dataAposentadoria.getFullYear() - nascimento.getFullYear();
    const jaFezAniversarioNaAposentadoria = dataAposentadoria.getMonth() > nascimento.getMonth() || 
      (dataAposentadoria.getMonth() === nascimento.getMonth() && dataAposentadoria.getDate() >= nascimento.getDate());
    
    const idadeNaAposentadoria = jaFezAniversarioNaAposentadoria ? anosNaAposentadoria : anosNaAposentadoria - 1;

    // Formatar data para mostrar apenas mês/ano
    const mesesNomes = [
      'Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
      'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'
    ];
    const dataFormatada = `${mesesNomes[dataAposentadoria.getMonth()]}/${dataAposentadoria.getFullYear()}`;

    return {
      anos,
      meses,
      dataAposentadoria: dataFormatada,
      idadeNaAposentadoria
    };
  };

  // Função auxiliar para converter anos decimais em anos e meses
  const converterParaAnosEMeses = (anosDecimais: number) => {
    const anos = Math.floor(anosDecimais);
    const meses = Math.round((anosDecimais % 1) * 12);
    return { anos, meses };
  };

  // Requisitos baseados no sexo e categoria (Servidor Geral ou Professor RN)
  const requisitos = {
    idade: data.categoria === 'Professor' ? 
      (data.sexo === 'Mulher' ? 53 : 58) : 
      (data.sexo === 'Mulher' ? 60 : 65),
    tempoContribuicao: 25,
    tempoServicoPublico: 10,
    tempoNoCargo: 5
  };

  // Verificar se atende cada requisito da regra normal
  const atendeIdade = idadeAtualExata >= requisitos.idade;
  const atendeTempoContribuicao = tempoContribuicaoTotal >= requisitos.tempoContribuicao;
  const atendeTempoServicoPublico = tempoServicoPublicoEmAnos >= requisitos.tempoServicoPublico;
  const atendeTempoNoCargo = data.maisde5AnosNoCargo;

  // Verificar se pode aposentar pela regra normal
  const podeAposentar = atendeIdade && atendeTempoContribuicao && 
                       atendeTempoServicoPublico && atendeTempoNoCargo;

  // Calcular tempo restante da regra normal
  const tempoRestante = calcularTempoRestante(requisitos);

  // Calcular regra de transição com pedágio (para Servidor e Professor)
  let regraTransicao;
  if (data.categoria === 'Servidor' || data.categoria === 'Professor') {
    // Definir tempo de contribuição base para cálculo do pedágio
    const tempoContribuicaoBase = data.categoria === 'Professor' ? 
      (data.sexo === 'Mulher' ? 23 : 28) : 30;
    
    // Calcular tempo de contribuição que a pessoa tinha em 30/09/2020
    const anosDesde2020 = (hoje.getTime() - dataReferenciaPedagio.getTime()) / (365.25 * 24 * 60 * 60 * 1000);
    const tempoContribuicaoEm2020 = Math.max(0, tempoContribuicaoTotal - anosDesde2020);
    
    // Calcular quantos anos faltavam para o tempo base em 30/09/2020
    const tempoFaltanteEm2020 = Math.max(0, tempoContribuicaoBase - tempoContribuicaoEm2020);
    
    // Calcular pedágio (50% do tempo que faltava)
    const pedagio = tempoFaltanteEm2020 * 0.5;
    
    // Requisitos da regra de transição baseados na categoria
    const requisitosTransicao = {
      idade: data.categoria === 'Professor' ? 
        (data.sexo === 'Mulher' ? 48 : 53) : 
        (data.sexo === 'Mulher' ? 55 : 60),
      tempoContribuicao: tempoContribuicaoBase + pedagio,
      tempoServicoPublico: 20,
      tempoNoCargo: 5
    };

    // Verificar se atende cada requisito da regra de transição
    const atendeIdadeTransicao = idadeAtualExata >= requisitosTransicao.idade;
    const atendeTempoContribuicaoTransicao = tempoContribuicaoTotal >= requisitosTransicao.tempoContribuicao;
    const atendeTempoServicoPublicoTransicao = tempoServicoPublicoEmAnos >= requisitosTransicao.tempoServicoPublico;
    const atendeTempoNoCargoTransicao = data.maisde5AnosNoCargo;

    const podeAposentarTransicao = atendeIdadeTransicao && atendeTempoContribuicaoTransicao && 
                                  atendeTempoServicoPublicoTransicao && atendeTempoNoCargoTransicao;

    regraTransicao = {
      podeAposentar: podeAposentarTransicao,
      requisitos: {
        idade: {
          atual: idadeAtualExata,
          necessaria: requisitosTransicao.idade,
          atende: atendeIdadeTransicao
        },
        tempoContribuicao: {
          atual: Math.floor(tempoContribuicaoTotal),
          necessario: Math.round(requisitosTransicao.tempoContribuicao),
          atende: atendeTempoContribuicaoTransicao
        },
        tempoServicoPublico: {
          atual: tempoServicoPublicoEmAnos,
          necessario: requisitosTransicao.tempoServicoPublico,
          atende: atendeTempoServicoPublicoTransicao
        },
        tempoNoCargo: {
          atual: data.maisde5AnosNoCargo ? 'Sim (≥ 5 anos)' : 'Não (< 5 anos)',
          necessario: requisitosTransicao.tempoNoCargo,
          atende: atendeTempoNoCargoTransicao
        }
      },
      tempoRestante: calcularTempoRestante(requisitosTransicao),
      pedagio: converterParaAnosEMeses(pedagio),
      tempoFaltanteEm2020: converterParaAnosEMeses(tempoFaltanteEm2020),
      tempoContribuicaoComPedagio: converterParaAnosEMeses(requisitosTransicao.tempoContribuicao)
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
    tempoRestante,
    regraTransicao
  };
};