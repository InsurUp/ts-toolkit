/**
 * @fileoverview Admin Maintenance Contracts - Setting the platform's maintenance
 * @description Result and request types of the admin `system/maintenance` endpoints (`maintenance:read` /
 * `maintenance:manage`). They are answered in every mode, so a read-only or closed platform can always be ended.
 */

import type { UserReference } from '../common.js';
import type { MaintenanceMode } from '../maintenance.js';

/**
 * The platform's maintenance as an admin sees it, read straight from the database.
 *
 * Platformun bakım durumu, yöneticinin gördüğü haliyle; doğrudan veritabanından okunur.
 */
export interface MaintenanceResult {
  /** How far it limits the platform; null when there is no maintenance. */
  readonly mode: MaintenanceMode | null;
  /** Whether it is in effect now; false when there is none or it starts later. */
  readonly inEffect: boolean;
  /** When it takes effect (ISO-8601); null when it took effect as soon as it was set. */
  readonly startsAt: string | null;
  /** When it is expected to end (ISO-8601); null for no estimate. */
  readonly estimatedEndAt: string | null;
  /** The resource key of what users are told, one value per language; null for the clients' own text. */
  readonly messageResourceKey: string | null;
  /** The message in the admin's language; null when there is none in it. */
  readonly message: string | null;
  /** When it was last changed (ISO-8601); null when nobody ever set one. */
  readonly updatedAt: string | null;
  /** Who last changed it; null when nobody ever did. */
  readonly updatedBy: UserReference | null;
}

/**
 * Body of `admin.maintenance.update`: the maintenance as it is to be. A null `mode` ends it and clears the rest.
 *
 * `admin.maintenance.update` gövdesi: bakımın olması gereken hali. `mode` null ise bakım biter ve diğer alanlar silinir.
 */
export interface UpdateMaintenanceRequest {
  /** How far it limits the platform; null ends the maintenance. */
  readonly mode: MaintenanceMode | null;
  /** When it takes effect (ISO-8601); null or omitted for at once. */
  readonly startsAt?: string | null;
  /** When it is expected to end (ISO-8601); after now and after the start. Null or omitted for no estimate. */
  readonly estimatedEndAt?: string | null;
  /**
   * The resource key of what users are told. The key has to exist (create it with `admin.resourceKeys` first, one
   * value per language), or the request is refused with 404. Null or omitted for the clients' own text.
   */
  readonly messageResourceKey?: string | null;
}
