export type {
  LegislationEntry,
  LegislationSegment,
  LegislationStatus,
} from './types.js';

export { LEGISLATION_LIBRARY } from './library.js';

export {
  applicableLegislation,
  canonicalLegislationKey,
  extractBaseLegislation,
  findLegislation,
  formatAbnt,
  isApplicable,
  matchesScope,
  pendingVerification,
  searchLegislation,
  type LegislationFilter,
  type LegislationScope,
} from './query.js';

export { UF_OPTIONS, isRioState, normalizeStateName, toUF } from './uf.js';

export {
  LUGARES_RISCO_CNAE,
  RISCO_CNAE,
  opcoesDoRisco,
  type FaixaDeMulta,
  type LugarRiscoCnae,
  type MultaSanitaria,
  type OpcaoRiscoCnae,
  type RiscoCnae,
  type TaxaSanitaria,
} from './riscoCnae.js';

export {
  EXIGENCIAS_EMBELEZAMENTO,
  ORIENTACAO_DA_ANVISA_SOBRE_AUTOCLAVE,
  REQUISITOS_EMBELEZAMENTO,
  type AtividadeDeEmbelezamento,
  type ExigenciasDaNorma,
  type RequisitoDeEmbelezamento,
} from './exigencias.js';
