import { describe, expect, it } from 'vitest';
import { EXIGENCIAS_EMBELEZAMENTO, LEGISLATION_LIBRARY, ORIENTACAO_DA_ANVISA_SOBRE_AUTOCLAVE, REQUISITOS_EMBELEZAMENTO } from '../src/index.js';

const verbete = (nome: string) => LEGISLATION_LIBRARY.find((l) => l.name === nome);

describe('exigências de embelezamento por estado e cidade', () => {
  it('toda norma tem verbete do lugar, com vigência apurada', () => {
    for (const e of EXIGENCIAS_EMBELEZAMENTO) {
      const v = verbete(e.norma);
      expect(v, e.norma).toBeDefined();
      expect(v!.uf, e.norma).toBeTruthy();
      expect(['vigente', 'vigente_com_alteracoes'], e.norma).toContain(v!.status);
      expect(v!.verifiedAt, e.norma).toBeTruthy();
    }
    expect(new Set(EXIGENCIAS_EMBELEZAMENTO.map((e) => e.norma)).size).toBe(EXIGENCIAS_EMBELEZAMENTO.length);
  });

  it('a citação diz o lugar: a sigla do estado, ou a cidade entre parênteses', () => {
    for (const e of EXIGENCIAS_EMBELEZAMENTO) {
      const { uf, municipio } = verbete(e.norma)!;
      expect(e.citacao, e.norma).toMatch(municipio ? new RegExp(`\\(${municipio}/${uf}\\)$`) : new RegExp(`\\b${uf}\\b`));
    }
  });

  it('toda exigência existe no catálogo e traz o artigo', () => {
    for (const e of EXIGENCIAS_EMBELEZAMENTO)
      for (const [requisito, artigo] of Object.entries(e.exigencias)) {
        expect(REQUISITOS_EMBELEZAMENTO, `${e.citacao} ${requisito}`).toHaveProperty([requisito]);
        const [texto, atividades] = Array.isArray(artigo) ? artigo : [artigo];
        expect(texto, `${e.citacao} ${requisito}`).toMatch(/\b(arts?\.|ite(m|ns)|anexo)/);
        if (e.atividades && atividades) expect(e.atividades, `${e.citacao} ${requisito}`).toEqual(expect.arrayContaining(atividades));
      }
  });

  // Ester, 30/12/2026: autoclave é o mínimo, e estufa não se aceita.
  it('a norma que ainda aceita outro método não é citada para a autoclave, e a nota diz por quê', () => {
    for (const lugar of ['Lei ES 4.416/1990', 'Lei MS 1.337/1992']) {
      const e = EXIGENCIAS_EMBELEZAMENTO.find((x) => x.citacao === lugar)!;
      expect(e.exigencias).not.toHaveProperty('autoclave');
      expect(e.nota).toMatch(/decisão da Ester/);
    }
    expect(Object.values(REQUISITOS_EMBELEZAMENTO).filter((t) => /estufa/.test(t))).toEqual(['A esterilização é em autoclave, nunca em estufa']);
  });

  it('a orientação da Anvisa tem verbete e se apresenta como orientação', () => {
    for (const o of ORIENTACAO_DA_ANVISA_SOBRE_AUTOCLAVE) {
      expect(verbete(o.norma)?.authority).toMatch(/ANVISA/);
      expect(o.citacao).toMatch(/^Orientação da Anvisa/);
    }
  });

  it('o texto da cliente não manda perguntar a ninguém e não usa travessão', () => {
    for (const t of Object.values(REQUISITOS_EMBELEZAMENTO)) expect(t).not.toMatch(/consulte|confirme|pergunte|—|salão/i);
  });
});
