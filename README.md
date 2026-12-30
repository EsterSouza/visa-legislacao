# @visa/legislacao

Base unificada de legislação sanitária brasileira — fonte única do InspecVISA, do
PastaVISA e, adiante, do ERP da TreinaVISA.

São **118 atos** com autoria ABNT curada, alcance territorial (UF e município),
segmento de estabelecimento e situação de vigência. Nasceu da união das duas bases
que existiam em paralelo: 87 atos do InspecVISA (com curadoria de vigência) e 47 do
PastaVISA (com referência ABNT NBR 6023 completa), 16 deles em comum.

## Onde está a letra da lei

Este pacote é o **catálogo**: nome, autoria, situação de vigência, link oficial e
citação ABNT. O **texto integral** das normas, baixado da fonte oficial e salvo em
texto puro para consulta, fica no repositório do InspecVISA:

    C:\Saas\App\docs\referencias\textos\

Um `.txt` por ato, com o índice em `README.md` na mesma pasta. O `researchNotes` de
cada verbete diz qual artigo sustenta qual item de roteiro; o artigo, na íntegra,
está lá.

## Risco, multa e taxa por CNAE

`src/riscoCnae.ts` traz, para os 39 CNAEs que a consultoria atende, o risco sanitário (e a
complexidade, onde a norma usa) em 13 lugares: Rio capital, estado do RJ, São Paulo capital e
estado, MG, DF, SC, RS, PA, Manaus, AM, BA e o federal (IN Anvisa 66/2020). Cada lugar traz
também a multa sanitária, a taxa de licença e as normas lidas, com link e como a vigência foi
conferida (pesquisa de 06/11/2026).

```ts
import { RISCO_CNAE, LUGARES_RISCO_CNAE, opcoesDoRisco } from '@visa/legislacao';

const r = RISCO_CNAE['federal']['8650-0/01'];
opcoesDoRisco(r, true); // com procedimento invasivo: nível III
```

`provisorio` marca o que vem de norma revogada (o Rio usa o Decreto 45.585/2018 até o IVISA
publicar o enquadramento do 57.501); `segueFederal`, o lugar sem classificação própria.

## Uso

```ts
import { searchLegislation, applicableLegislation, formatAbnt } from '@visa/legislacao';

applicableLegislation({ uf: 'PR', municipio: 'Curitiba', segment: 'estetica' });
searchLegislation({ texto: 'residuos', uf: 'BR' });
formatAbnt('RDC 222/2018');
```

Pela linha de comando: `npm run consultar -- --help`.

## Distribuição

O `dist/` é versionado de propósito: os consumidores instalam pelo tarball https do
GitHub, sem git e sem chave SSH no pipeline (npm normaliza dependência `github:` para
`git+ssh` no lockfile, o que quebra build na Vercel e no Docker).

`npm install` roda `prepare`, que recompila o `dist`. **Commite o `dist` junto com a
mudança do `src`** e publique uma tag nova; é ela que os apps apontam.

## O que cada norma exige do embelezamento

`src/exigencias.ts` diz, para cada norma estadual ou municipal, o que ela exige e em que artigo
(`EXIGENCIAS_EMBELEZAMENTO`). O estado e a cidade vêm do verbete em `library.ts`. O módulo é um
acréscimo: quem só usa a biblioteca de normas não muda nada.

- Só entra exigência lida na fonte oficial, com a norma em vigor. O teste cobra o verbete e a data.
- Estufa: a base registra o que cada norma diz, mas os apps pedem autoclave de todo mundo (decisão da
  Ester, 30/12/2026). A Anvisa entra como orientação (`ORIENTACAO_DA_ANVISA_SOBRE_AUTOCLAVE`), e não como lei.

## Editar a base

Os verbetes ficam em [`src/library.ts`](src/library.ts), que é a única cópia — nos
apps o arquivo antigo virou reexportação. As regras de cada campo estão no cabeçalho
do arquivo. Depois de editar:

```bash
npm test
```

O teste barra chave canônica duplicada, verbete sem autoria, revogada sem substituta e
ato afirmando vigência sem data de verificação.

## Vigência

`status` vale `vigente`, `vigente_com_alteracoes`, `revogada` ou `nao_verificado`.
Os 31 atos herdados do PastaVISA entraram como `nao_verificado`: são normas reais e
continuam sendo sugeridas, mas ninguém apurou se seguem valendo. `npm run consultar --
--pendentes` lista a fila.
