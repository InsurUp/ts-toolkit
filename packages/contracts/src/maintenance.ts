/**
 * @fileoverview Maintenance Contracts - The platform's maintenance as anyone reads it
 * @description Result of the anonymous `system/maintenance/status` endpoint, which clients read to show a banner or a
 * closed screen. Admins set the maintenance with `admin.maintenance`.
 */

/**
 * How far a maintenance limits the platform.
 *
 * Bakım çalışmasının platformu ne kadar kısıtladığı.
 */
export enum MaintenanceMode {
  /** Everything works; users are told that something may fail unexpectedly. */
  Notice = 'NOTICE',
  /** Reads work; every change is refused with 503 `MAINTENANCE_READ_ONLY`. */
  ReadOnly = 'READ_ONLY',
  /** Everything but the maintenance's own endpoints is refused with 503 `MAINTENANCE_CLOSED`. */
  Closed = 'CLOSED',
}

/**
 * The platform's maintenance as anyone reads it, without signing in: none, planned for later, or in effect. Read by
 * `system.getMaintenanceStatus()`.
 *
 * Platformun bakım durumu, oturum açmadan okunduğu haliyle: yok, ileri bir tarihe planlı ya da yürürlükte.
 */
export interface MaintenanceStatusResult {
  /** How far it limits the platform; null when there is no maintenance. */
  readonly mode: MaintenanceMode | null;
  /** Whether it is in effect now; false when there is none or it starts later. */
  readonly inEffect: boolean;
  /** When it takes effect (ISO-8601); null when it took effect as soon as it was set. */
  readonly startsAt: string | null;
  /** When it is expected to end (ISO-8601), as the admin estimated; null for no estimate. Nothing ends it by itself. */
  readonly estimatedEndAt: string | null;
  /**
   * What users are told, in the request's language; null when the admin gave no message or it has no value in that
   * language, and the client shows its own text.
   */
  readonly message: string | null;
}
