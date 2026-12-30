/**
 * @fileoverview B2C Contracts - An agency's website settings as its visitors read them
 * @description Results of the anonymous `b2c/config` and `b2c/bootstrap` endpoints, which find the agency by the
 * website's domain
 */

import type { ProductBranch } from './common.js';

/**
 * An agency's website settings. The agency decides what they hold, so the platform gives them no fixed shape.
 *
 * Acentenin web sitesi ayarları. İçeriğini acente belirler; platform sabit bir yapı tanımlamaz.
 */
export type B2CConfig = Readonly<Record<string, unknown>>;

/**
 * Coverages of one branch that customers may not revise.
 *
 * Bir branşta müşterinin değiştiremeyeceği teminatlar.
 */
export interface B2CCoverageRevisionHiddenCoverages {
  readonly branch: ProductBranch;
  /** Coverage names as core spells them, such as `ImmLimitiAyrimsiz`. / Core'daki yazımıyla teminat adları. */
  readonly coverages: readonly string[];
}

/**
 * Whether customers may revise the coverages of a proposal themselves, and in which branches.
 *
 * Müşterilerin teklif teminatlarını kendilerinin değiştirip değiştiremeyeceği ve bunun geçerli olduğu branşlar.
 */
export interface B2CCoverageRevisionSettings {
  readonly enabled: boolean;
  readonly enabledBranches: readonly ProductBranch[];
  readonly hiddenCoverages: readonly B2CCoverageRevisionHiddenCoverages[];
}

/**
 * What an agency's website needs before anyone signs in.
 *
 * Acentenin web sitesinin, kimse giriş yapmadan önce ihtiyaç duyduğu bilgiler.
 */
export interface GetB2CBootstrapByDomainResult {
  readonly agentId: string;
  readonly config: B2CConfig;
  readonly coverageRevision: B2CCoverageRevisionSettings;
}
