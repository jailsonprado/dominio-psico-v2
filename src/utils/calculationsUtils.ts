// @ts-ignore
import * as DataBFP from "../services/data/DataBFP.js";

export const calculaClassificacao = (percentil: number): string => {
  if (percentil >= 0 && percentil <= 14) {
    return "Muito Baixo";
  } else if (percentil > 14 && percentil <= 29) {
    return "Baixo";
  } else if (percentil > 29 && percentil <= 70) {
    return "Medio";
  } else if (percentil > 70 && percentil <= 85) {
    return "Alto";
  } else {
    return "Muito Alto";
  }
};

export const calculateResults = (dataValues: any[]): any => {
  const results: any = {
    neuroticismo: 0,
    extroversao: 0,
    socializacao: 0,
    realizacao: 0,
    abertura: 0,
    liberalismo: 0,
    amabilidade: 0,
    altivez: 0,
    buscaPorNovidades: 0,
    confiancaNasPessoas: 0,
    interacoesSociais: 0,
    ponderacao: 0,
    passividadeFaltaEnergia: 0,
    depressao: 0,
    comunicacao: 0,
    proSociabilidade: 0,
    dinamismo: 0,
    aberturaIdeias: 0,
    instabilidadeEmocional: 0,
    competencia: 0,
    empenhoComprometimento: 0,
    vulnerabilidade: 0,
  };

  const escalasFunction: any = {
    LIBERALISMO: (value: number) => {
      results.liberalismo += value;
      results.abertura += value;
    },
    AMABILIDADE: (value: number) => {
      results.amabilidade += value;
      results.socializacao += value;
    },
    ALTIVEZ: (value: number) => {
      results.altivez += value;
      results.extroversao += value;
    },
    "BUSCA POR NOVIDADES": (value: number) => {
      results.buscaPorNovidades += value;
      results.abertura += value;
    },
    "CONFIANÇA NAS PESSOAS": (value: number) => {
      results.confiancaNasPessoas += value;
      results.socializacao += value;
    },
    "INTERAÇÕES SOCIAIS": (value: number) => {
      results.interacoesSociais += value;
      results.extroversao += value;
    },
    PONDERAÇÃO: (value: number) => {
      results.ponderacao += value;
      results.realizacao += value;
    },
    "PASSIVIDADE/FALTA DE ENERGIA": (value: number) => {
      results.passividadeFaltaEnergia += value;
      results.neuroticismo += value;
    },
    DEPRESSÃO: (value: number) => {
      results.depressao += value;
      results.neuroticismo += value;
    },
    COMUNICAÇÃO: (value: number) => {
      results.comunicacao += value;
      results.extroversao += value;
    },
    "PRÓ-SOCIABILIDADE": (value: number) => {
      results.proSociabilidade += value;
      results.socializacao += value;
    },
    DINAMISMO: (value: number) => {
      results.dinamismo += value;
      results.extroversao += value;
    },
    "ABERTURA A IDEIAS": (value: number) => {
      results.aberturaIdeias += value;
      results.abertura += value;
    },
    "INSTABILIDADE EMOCIONAL": (value: number) => {
      results.instabilidadeEmocional += value;
      results.neuroticismo += value;
    },
    COMPETÊNCIA: (value: number) => {
      results.competencia += value;
      results.realizacao += value;
    },
    "EMPENHO/COMPROMETIMENTO": (value: number) => {
      results.empenhoComprometimento += value;
      results.realizacao += value;
    },
    VUNERABILIDADE: (value: number) => {
      results.vulnerabilidade += value;
      results.neuroticismo += value;
    },
  };

  dataValues.forEach((p: any) => {
    escalasFunction[p.escala](p.result);
  });

  // Calcular médias e percentis
  results.vulnerabilidade_eb = results.vulnerabilidade / 9;
  results.vulnerabilidade_percentil = DataBFP.escalaN1[results.vulnerabilidade_eb.toFixed(2)] ?? 99;
  results.vulnerabilidade_classificacao = calculaClassificacao(results.vulnerabilidade_percentil);

  results.instabilidadeEmocional_eb = results.instabilidadeEmocional / 6;
  results.instabilidadeEmocional_percentil = DataBFP.escalaN2[results.instabilidadeEmocional_eb.toFixed(2)] ?? 99;
  results.instabilidadeEmocional_classificacao = calculaClassificacao(results.instabilidadeEmocional_percentil);

  results.passividadeFaltaEnergia_eb = results.passividadeFaltaEnergia / 6;
  results.passividadeFaltaEnergia_percentil = DataBFP.escalaN3[results.passividadeFaltaEnergia_eb.toFixed(2)] ?? 99;
  results.passividadeFaltaEnergia_classificacao = calculaClassificacao(results.passividadeFaltaEnergia_percentil);

  results.depressao_eb = results.depressao / 8;
  results.depressao_percentil = DataBFP.escalaN4[results.depressao_eb.toFixed(2)] ?? 99;
  results.depressao_classificacao = calculaClassificacao(results.depressao_percentil);

  results.neuroticismo_eb = (results.vulnerabilidade_eb + results.instabilidadeEmocional_eb + results.passividadeFaltaEnergia_eb + results.depressao_eb) / 2;
  results.neuroticismo_percentil = DataBFP.escalaNeuroticismo[results.neuroticismo_eb.toFixed(2)] ?? 99;
  results.neuroticismo_classificacao = calculaClassificacao(results.neuroticismo_percentil);

  results.comunicacao_eb = results.comunicacao / 6;
  results.comunicacao_percentil = DataBFP.escalaE1[results.comunicacao_eb.toFixed(2)] ?? 99;
  results.comunicacao_classificacao = calculaClassificacao(results.comunicacao_percentil);

  results.altivez_eb = results.altivez / 7;
  results.altivez_percentil = DataBFP.escalaE2[results.altivez_eb.toFixed(2)] ?? 99;
  results.altivez_classificacao = calculaClassificacao(results.altivez_percentil);

  results.dinamismo_eb = results.dinamismo / 5;
  results.dinamismo_percentil = DataBFP.escalaE3[results.dinamismo_eb.toFixed(2)] ?? 99;
  results.dinamismo_classificacao = calculaClassificacao(results.dinamismo_percentil);

  results.interacoesSociais_eb = results.interacoesSociais / 7;
  results.interacoesSociais_percentil = DataBFP.escalaE4[results.interacoesSociais_eb.toFixed(2)] ?? 99;
  results.interacoesSociais_classificacao = calculaClassificacao(results.interacoesSociais_percentil);

  results.extroversao_eb = (results.comunicacao_eb + results.altivez_eb + results.dinamismo_eb + results.interacoesSociais_eb) / 4;
  results.extroversao_percentil = DataBFP.escalaExtroversao[results.extroversao_eb.toFixed(2)] ?? 99;
  results.extroversao_classificacao = calculaClassificacao(results.extroversao_percentil);

  results.amabilidade_eb = results.amabilidade / 12;
  results.amabilidade_percentil = DataBFP.escalaS1[results.amabilidade_eb.toFixed(2)] ?? 99;
  results.amabilidade_classificacao = calculaClassificacao(results.amabilidade_percentil);

  results.proSociabilidade_eb = results.proSociabilidade / 8;
  results.proSociabilidade_percentil = DataBFP.escalaS2[results.proSociabilidade_eb.toFixed(2)] ?? 99;
  results.proSociabilidade_classificacao = calculaClassificacao(results.proSociabilidade_percentil);

  results.confiancaNasPessoas_eb = results.confiancaNasPessoas / 8;
  results.confiancaNasPessoas_percentil = DataBFP.escalaS3[results.confiancaNasPessoas_eb.toFixed(2)] ?? 99;
  results.confiancaNasPessoas_classificacao = calculaClassificacao(results.confiancaNasPessoas_percentil);

  results.socializacao_eb = (results.amabilidade_eb + results.proSociabilidade_eb + results.confiancaNasPessoas_eb) / 3;
  results.socializacao_percentil = DataBFP.escalaSocializacao[results.socializacao_eb.toFixed(2)] ?? 99;
  results.socializacao_classificacao = calculaClassificacao(results.socialacao_percentil);

  results.competencia_eb = results.competencia / 10;
  results.competencia_percentil = DataBFP.escalaR1[results.competencia_eb.toFixed(2)] ?? 99;
  results.competencia_classificacao = calculaClassificacao(results.competencia_percentil);

  results.ponderacao_eb = results.ponderacao / 4;
  results.ponderacao_percentil = DataBFP.escalaR2[results.ponderacao_eb.toFixed(2)] ?? 99;
  results.ponderacao_classificacao = calculaClassificacao(results.ponderacao_percentil);

  results.empenhoComprometimento_eb = results.empenhoComprometimento / 7;
  results.empenhoComprometimento_percentil = DataBFP.escalaR3[results.empenhoComprometimento_eb.toFixed(2)] ?? 99;
  results.empenhoComprometimento_classificacao = calculaClassificacao(results.empenhoComprometimento_percentil);

  results.realizacao_eb = (results.competencia_eb + results.ponderacao_eb + results.empenhoComprometimento_eb) / 3;
  results.realizacao_percentil = DataBFP.escalaRealizacao[results.realizacao_eb.toFixed(2)] ?? 99;
  results.realizacao_classificacao = calculaClassificacao(results.realizacao_percentil);

  results.aberturaIdeias_eb = results.aberturaIdeias / 10;
  results.aberturaIdeias_percentil = DataBFP.escalaA1[results.aberturaIdeias_eb.toFixed(2)] ?? 99;
  results.aberturaIdeias_classificacao = calculaClassificacao(results.aberturaIdeias_percentil);

  results.liberalismo_eb = results.liberalismo / 7;
  results.liberalismo_percentil = DataBFP.escalaA2[results.liberalismo_eb.toFixed(2)] ?? 99;
  results.liberalismo_classificacao = calculaClassificacao(results.liberalismo_percentil);

  results.buscaPorNovidades_eb = results.buscaPorNovidades / 6;
  results.buscaPorNovidades_percentil = DataBFP.escalaA3[results.buscaPorNovidades_eb.toFixed(2)] ?? 99;
  results.buscaPorNovidades_classificacao = calculaClassificacao(results.buscaPorNovidades_percentil);

  results.abertura_eb = (results.aberturaIdeias_eb + results.liberalismo_eb + results.buscaPorNovidades_eb) / 3;
  results.abertura_percentil = DataBFP.escalaAbertura[results.abertura_eb.toFixed(2)] ?? 99;
  results.abertura_classificacao = calculaClassificacao(results.abertura_percentil);

  return results;
};
