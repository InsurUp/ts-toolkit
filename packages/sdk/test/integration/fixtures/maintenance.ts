import { MaintenanceMode } from '@insurup/contracts';
import type { MaintenanceResult, MaintenanceStatusResult } from '@insurup/contracts';

export const sampleMaintenance: MaintenanceResult = {
  mode: MaintenanceMode.ReadOnly,
  inEffect: true,
  startsAt: null,
  estimatedEndAt: '2026-11-30T09:00:00+00:00',
  messageResourceKey: 'maintenance.bulutpark',
  message: 'Veri merkezi taşınıyor.',
  updatedAt: '2026-11-30T07:00:00+00:00',
  updatedBy: { id: '019acb40-0000-7000-8000-000000000001', name: 'Admin' },
};

export const sampleMaintenanceStatus: MaintenanceStatusResult = {
  mode: MaintenanceMode.Closed,
  inEffect: false,
  startsAt: '2026-11-30T22:00:00+00:00',
  estimatedEndAt: '2026-12-01T02:00:00+00:00',
  message: null,
};
