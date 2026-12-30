import { describe, it, expect } from 'vitest';
import { http, HttpResponse } from 'msw';
import { ProductBranch } from '@insurup/contracts';
import type { GetB2CBootstrapByDomainResult } from '@insurup/contracts';
import { InsurUpServerErrorType } from '../../src/core/result';
import { BASE_URL, server } from './server';
import { notFound, setupIntegrationTest } from './setup';

const t = setupIntegrationTest();

const sampleBootstrap: GetB2CBootstrapByDomainResult = {
  agentId: '019acb40-0000-7000-8000-000000000001',
  config: { theme: { primary: '#0a0a0a' } },
  coverageRevision: {
    enabled: true,
    enabledBranches: [ProductBranch.Kasko],
    hiddenCoverages: [{ branch: ProductBranch.Kasko, coverages: ['KiralikArac'] }],
  },
};

describe('B2CClient', () => {
  it('getConfigByDomain GETs /b2c/config with the domain, encoded', async () => {
    let receivedUrl = '';
    server.use(
      http.get(`${BASE_URL}/b2c/config`, ({ request }) => {
        receivedUrl = request.url;
        return HttpResponse.json({ id: sampleBootstrap.agentId, ...sampleBootstrap.config });
      })
    );

    const result = await t.client.b2c.getConfigByDomain('www.acente.com&x=1');

    expect(receivedUrl).toBe(`${BASE_URL}/b2c/config?domain=www.acente.com%26x%3D1`);
    expect(result.kind === 'success' && result.data).toEqual({
      id: sampleBootstrap.agentId,
      theme: { primary: '#0a0a0a' },
    });
  });

  it('getConfigByDomain maps an unknown domain to ResourceNotFound', async () => {
    server.use(http.get(`${BASE_URL}/b2c/config`, () => notFound()));

    const result = await t.client.b2c.getConfigByDomain('unknown.com');

    expect(result.kind === 'server-error' && result.type).toBe(
      InsurUpServerErrorType.ResourceNotFound
    );
  });

  it('getBootstrapByDomain GETs /b2c/bootstrap with the domain', async () => {
    let receivedDomain: string | null = null;
    server.use(
      http.get(`${BASE_URL}/b2c/bootstrap`, ({ request }) => {
        receivedDomain = new URL(request.url).searchParams.get('domain');
        return HttpResponse.json(sampleBootstrap);
      })
    );

    const result = await t.client.b2c.getBootstrapByDomain('www.acente.com');

    expect(receivedDomain).toBe('www.acente.com');
    expect(result.kind === 'success' && result.data).toEqual(sampleBootstrap);
  });
});
