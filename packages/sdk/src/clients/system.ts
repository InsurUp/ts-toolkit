/**
 * @fileoverview System Client - The platform's own state
 * @description Reads what the platform says about itself without signing in, such as its maintenance.
 */

import type { HttpTransport } from '../client/http.js';
import type { InsurUpResult } from '../core/result.js';
import type { RequestOptions } from '../core/options.js';
import { system } from '../core/endpoints.js';
import type { MaintenanceStatusResult } from '@insurup/contracts';

/**
 * The platform's own state, readable without a token.
 *
 * Platformun kendi durumu; token olmadan okunur.
 */
export class InsurUpSystemClient {
  constructor(private readonly http: HttpTransport) {}

  /**
   * The platform's maintenance: none, planned for later, or in effect, with its message in the request's language.
   * Needs no sign-in, so a sign-in page or a closed screen can read it. Answered in every mode.
   *
   * Platformun bakım durumu: yok, ileri bir tarihe planlı ya da yürürlükte; mesajı isteğin dilinde. Oturum
   * gerektirmez, böylece giriş sayfası ya da kapalı ekranı da okuyabilir. Her modda yanıtlanır.
   */
  async getMaintenanceStatus(
    options?: RequestOptions
  ): Promise<InsurUpResult<MaintenanceStatusResult>> {
    return this.http.get<MaintenanceStatusResult>(system.getMaintenanceStatus, options);
  }
}
