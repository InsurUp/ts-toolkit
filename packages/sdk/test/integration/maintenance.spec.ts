import { describe, it, expect } from 'vitest';
import { http, HttpResponse } from 'msw';
import { MaintenanceMode } from '@insurup/contracts';
import type { UpdateMaintenanceRequest } from '@insurup/contracts';
import { DefaultInsurUpClient } from '../../src/client/client';
import { InsurUpServerErrorType } from '../../src/core/result';
import { BASE_URL, server } from './server';
import { notFound, problemResponse, setupIntegrationTest } from './setup';
import { sampleMaintenance, sampleMaintenanceStatus } from './fixtures/maintenance';

const t = setupIntegrationTest();
const SETTINGS = `${BASE_URL}/system/maintenance`;
const STATUS = `${BASE_URL}/system/maintenance/status`;

const readOnlyRefusal = () =>
  problemResponse({
    status: 503,
    type: 'https://api.insurup.com/problems/maintenance',
    title: 'Bakım Çalışması',
    detail: 'Bakım çalışması nedeniyle sistem şu an salt okunur; değişiklikler kaydedilemiyor.',
  });

describe('SystemClient', () => {
  it('getMaintenanceStatus GETs /system/maintenance/status', async () => {
    server.use(http.get(STATUS, () => HttpResponse.json(sampleMaintenanceStatus)));

    const result = await t.client.system.getMaintenanceStatus();

    expect(result.kind).toBe('success');
    if (result.kind === 'success') {
      expect(result.data.mode).toBe(MaintenanceMode.Closed);
      expect(result.data.inEffect).toBe(false);
      expect(result.data.startsAt).toBe('2026-11-30T22:00:00+00:00');
      expect(result.data.message).toBeNull();
    }
  });
});

describe('AdminMaintenanceClient', () => {
  it('get GETs /system/maintenance', async () => {
    server.use(http.get(SETTINGS, () => HttpResponse.json(sampleMaintenance)));

    const result = await t.client.admin.maintenance.get();

    expect(result.kind).toBe('success');
    if (result.kind === 'success') {
      expect(result.data.mode).toBe(MaintenanceMode.ReadOnly);
      expect(result.data.messageResourceKey).toBe('maintenance.bulutpark');
      expect(result.data.updatedBy?.name).toBe('Admin');
    }
  });

  it('update PUTs the maintenance as it is to be', async () => {
    let methodSeen: string | undefined;
    let receivedBody: unknown;
    server.use(
      http.put(SETTINGS, async ({ request }) => {
        methodSeen = request.method;
        receivedBody = await request.json();
        return HttpResponse.json(sampleMaintenance);
      })
    );
    const request: UpdateMaintenanceRequest = {
      mode: MaintenanceMode.ReadOnly,
      estimatedEndAt: '2026-11-30T09:00:00+00:00',
      messageResourceKey: 'maintenance.bulutpark',
    };

    const result = await t.client.admin.maintenance.update(request);

    expect(methodSeen).toBe('PUT');
    expect(receivedBody).toEqual(request);
    expect(result.kind).toBe('success');
  });

  it('update with a null mode ends the maintenance', async () => {
    let receivedBody: unknown;
    server.use(
      http.put(SETTINGS, async ({ request }) => {
        receivedBody = await request.json();
        return HttpResponse.json({ ...sampleMaintenance, mode: null, inEffect: false });
      })
    );

    const result = await t.client.admin.maintenance.update({ mode: null });

    expect(receivedBody).toEqual({ mode: null });
    expect(result.kind === 'success' && result.data.mode).toBeNull();
  });

  it('update with an unknown message key is refused with 404', async () => {
    server.use(http.put(SETTINGS, () => notFound()));

    const result = await t.client.admin.maintenance.update({
      mode: MaintenanceMode.Notice,
      messageResourceKey: 'no.such.key',
    });

    expect(result.kind === 'server-error' && result.type).toBe(
      InsurUpServerErrorType.ResourceNotFound
    );
  });
});

describe('maintenance refusals', () => {
  it('are read as the Maintenance server error, with the platform’s message', async () => {
    server.use(http.get(`${BASE_URL}/customers/:id`, () => readOnlyRefusal()));

    const result = await t.client.customers.getCustomer('019acb40-0000-7000-8000-000000000002');

    expect(result.kind).toBe('server-error');
    if (result.kind === 'server-error') {
      expect(result.type).toBe(InsurUpServerErrorType.Maintenance);
      expect(result.status).toBe(503);
      expect(result.detail).toContain('salt okunur');
    }
  });

  it('are not retried, while another 503 is', async () => {
    const client = new DefaultInsurUpClient({
      baseUrl: BASE_URL,
      timeoutMs: 5000,
      retry: { retries: 2, minTimeout: 1, factor: 1 },
    });
    let maintenanceCalls = 0;
    let otherCalls = 0;
    server.use(
      http.get(STATUS, () => {
        maintenanceCalls++;
        return readOnlyRefusal();
      }),
      http.get(SETTINGS, () => {
        otherCalls++;
        return problemResponse({
          status: 503,
          type: 'https://api.insurup.com/problems/upstream-service',
          title: 'Unavailable',
        });
      })
    );

    await client.system.getMaintenanceStatus();
    await client.admin.maintenance.get();

    expect(maintenanceCalls).toBe(1);
    expect(otherCalls).toBe(3);
  });
});
