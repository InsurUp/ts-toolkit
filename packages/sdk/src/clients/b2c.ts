/**
 * @fileoverview B2C Client - An agency's website settings as its visitors read them
 * @description Finds an agency by its website's domain and reads that website's settings
 */

import type { HttpTransport } from '../client/http.js';
import type { InsurUpResult } from '../core/result.js';
import type { RequestOptions } from '../core/options.js';
import { b2c } from '../core/endpoints.js';
import type { B2CConfig, GetB2CBootstrapByDomainResult } from '@insurup/contracts';

/**
 * Reads the settings of an agency's website by its domain, without a token.
 *
 * Acentenin web sitesi ayarlarını alan adına göre okur; token gerektirmez.
 */
export class InsurUpB2CClient {
  constructor(private readonly http: HttpTransport) {}

  /**
   * The website's settings, with the agency's id added as `id`. A domain no agency uses is a 404.
   *
   * Sitenin ayarları; acentenin kimliği `id` alanına eklenir. Hiçbir acentenin kullanmadığı alan adı 404 döner.
   */
  async getConfigByDomain(
    domain: string,
    options?: RequestOptions
  ): Promise<InsurUpResult<B2CConfig>> {
    return this.http.get<B2CConfig>(b2c.getConfig.render(domain), options);
  }

  /**
   * The agency, the website's settings and which coverages its customers may revise. A domain no
   * agency uses is a 404.
   *
   * Acente, sitenin ayarları ve müşterilerin değiştirebileceği teminatlar. Hiçbir acentenin
   * kullanmadığı alan adı 404 döner.
   */
  async getBootstrapByDomain(
    domain: string,
    options?: RequestOptions
  ): Promise<InsurUpResult<GetB2CBootstrapByDomainResult>> {
    return this.http.get<GetB2CBootstrapByDomainResult>(b2c.getBootstrap.render(domain), options);
  }
}
