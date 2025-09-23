export interface CalculationData {
  sexo: 'Homem' | 'Mulher';
  dataDeNascimento: string;
  categoria: 'Servidor' | 'Professor';
  tempoDeContribuicao: {
    anos: number;
    meses: number;
  };
  dataDeIngressoServicoPublico: string;
  maisde5AnosNoCargo: boolean;
}

export interface FormErrors {
  sexo?: string;
  dataDeNascimento?: string;
  categoria?: string;
  tempoDeContribuicao?: string;
  dataDeIngressoServicoPublico?: string;
}

export interface CalculationResult {
  podeAposentar: boolean;
  idadeAtual: number;
  idadeParaAposentar: number;
  tempoContribuicaoTotal: number;
  tempoServicoPublico: number;
  requisitos: {
    idade: {
      atual: number;
      necessaria: number;
      atende: boolean;
    };
    tempoContribuicao: {
      atual: number;
      necessario: number;
      atende: boolean;
    };
    tempoServicoPublico: {
      atual: number;
      necessario: number;
      atende: boolean;
    };
    tempoNoCargo: {
      atual: string;
      necessario: number;
      atende: boolean;
    };
  };
  tempoRestante?: {
    anos: number;
    meses: number;
    dataAposentadoria: string;
    idadeNaAposentadoria: number;
  };
  // Regra de transição com pedágio (apenas para Servidor)
  regraTransicao?: {
    podeAposentar: boolean;
    requisitos: {
      idade: {
        atual: number;
        necessaria: number;
        atende: boolean;
      };
      tempoContribuicao: {
        atual: number;
        necessario: number;
        atende: boolean;
      };
      tempoServicoPublico: {
        atual: number;
        necessario: number;
        atende: boolean;
      };
      tempoNoCargo: {
        atual: string;
        necessario: number;
        atende: boolean;
      };
    };
    tempoRestante?: {
      anos: number;
      meses: number;
      dataAposentadoria: string;
      idadeNaAposentadoria: number;
    };
    pedagio: {
      anos: number;
      meses: number;
    };
    tempoFaltanteEm2020: {
      anos: number;
      meses: number;
    };
    tempoContribuicaoComPedagio: {
      anos: number;
      meses: number;
    };
  };
}