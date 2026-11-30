/**
 * @fileoverview Admin Maintenance Client - Setting the platform's maintenance
 */

import type { HttpTransport } from '../../client/http.js';
import type { InsurUpResult } from '../../core/result.js';
import type { RequestOptions } from '../../core/options.js';
import { admin } from '../../core/endpoints.js';
import type { MaintenanceResult, UpdateMaintenanceRequest } from '@insurup/contracts';

/**
 * The platform's maintenance: notice, read-only or closed, optionally planned for later. Both calls are answered in
 * every mode, so an admin can always change or end a maintenance. What everyone else sees is read with
 * `system.getMaintenanceStatus()`.
 *
 * Platformun bakım durumu: duyuru, salt okunur ya da kapalı; isteğe bağlı olarak ileri bir tarihe planlı. İki çağrı da
 * her modda yanıtlanır, böylece yönetici bakımı her zaman değiştirebilir ya da bitirebilir. Diğer herkesin gördüğü
 * `system.getMaintenanceStatus()` ile okunur.
 */
export class InsurUpAdminMaintenanceClient {
  constructor(private readonly http: HttpTransport) {}

  /**
   * The maintenance as it is stored, with its message in the admin's language. Needs `maintenance:read`.
   *
   * Bakımın kayıtlı hali; mesajı yöneticinin dilinde. `maintenance:read` gerektirir.
   */
  async get(options?: RequestOptions): Promise<InsurUpResult<MaintenanceResult>> {
    return this.http.get<MaintenanceResult>(admin.maintenance.settings, options);
  }

  /**
   * Starts, changes or ends the maintenance; a null `mode` ends it. Needs `maintenance:manage`. A message resource
   * key that doesn't exist is refused with 404 before anything is saved.
   *
   * Bakımı başlatır, değiştirir ya da bitirir; `mode` null ise bitirir. `maintenance:manage` gerektirir. Var olmayan
   * bir mesaj kaynak anahtarı, hiçbir şey kaydedilmeden 404 ile reddedilir.
   */
  async update(
    request: UpdateMaintenanceRequest,
    options?: RequestOptions
  ): Promise<InsurUpResult<MaintenanceResult>> {
    return this.http.put<MaintenanceResult>(admin.maintenance.settings, request, options);
  }
}
