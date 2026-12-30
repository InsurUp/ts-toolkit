import { describe, it, expect } from 'vitest';
import { http, HttpResponse } from 'msw';
import { Channel, ProductBranch, SupporterClub } from '@insurup/contracts';
import type { CreateProposalRequest, CreditCard } from '@insurup/contracts';
import { InsurUpServerErrorType } from '../../src/core/result';
import { BASE_URL, server } from './server';
import { notFound, setupIntegrationTest } from './setup';
import { emptyCoverage } from './fixtures/coverage';
import { sampleProposal, sampleProposalProductPremiumDetail } from './fixtures/proposal';

const t = setupIntegrationTest();

const sampleCard: CreditCard = {
  holderName: 'Ayşe Yılmaz',
  number: '4111111111111111',
  cvc: '123',
  expiryMonth: '12',
  expiryYear: '2030',
};

describe('ProposalClient', () => {
  it('getProposalDetail embeds id in path and returns parsed proposal', async () => {
    server.use(
      http.get(`${BASE_URL}/proposals/:id`, ({ params }) => {
        expect(params.id).toBe(sampleProposal.proposalId);
        return HttpResponse.json(sampleProposal);
      })
    );

    const result = await t.client.proposals.getProposalDetail(sampleProposal.proposalId);

    expect(result.kind).toBe('success');
    if (result.kind === 'success') {
      expect(result.data.proposalId).toBe(sampleProposal.proposalId);
      expect(result.data.totalProductsCount).toBe(sampleProposal.totalProductsCount);
    }
  });

  it('getProposalDetail maps 404 to ResourceNotFound', async () => {
    server.use(http.get(`${BASE_URL}/proposals/:id`, () => notFound()));

    const result = await t.client.proposals.getProposalDetail('missing');

    expect(result.kind).toBe('server-error');
    if (result.kind === 'server-error') {
      expect(result.type).toBe(InsurUpServerErrorType.ResourceNotFound);
    }
  });

  it('getProposalProductCoverage embeds proposalId + productId in path', async () => {
    server.use(
      http.get(`${BASE_URL}/proposals/:id/products/:pid/coverage`, ({ params }) => {
        expect(params.id).toBe('PR-1');
        expect(params.pid).toBe('PP-9');
        return HttpResponse.json({ coverage: emptyCoverage });
      })
    );

    const result = await t.client.proposals.getProposalProductCoverage('PR-1', 'PP-9');

    expect(result.kind).toBe('success');
    if (result.kind === 'success') {
      expect(result.data.coverage.productBranch).toBe(emptyCoverage.productBranch);
    }
  });

  it('getProposalProductPremiumDetail embeds installmentNumber in path', async () => {
    server.use(
      http.get(`${BASE_URL}/proposals/:id/products/:pid/premiums/:n`, ({ params }) => {
        expect(params.id).toBe('PR-1');
        expect(params.pid).toBe('PP-1');
        expect(params.n).toBe('3');
        return HttpResponse.json(sampleProposalProductPremiumDetail);
      })
    );

    const result = await t.client.proposals.getProposalProductPremiumDetail('PR-1', 'PP-1', 3);

    expect(result.kind).toBe('success');
    if (result.kind === 'success') {
      expect(result.data.proposalProductId).toBe(
        sampleProposalProductPremiumDetail.proposalProductId
      );
    }
  });

  it('retryFailedProposalProduct POSTs to retry path', async () => {
    let methodSeen: string | undefined;
    server.use(
      http.post(`${BASE_URL}/proposals/:id/products/:pid/retry`, ({ request, params }) => {
        methodSeen = request.method;
        expect(params.id).toBe('PR-1');
        expect(params.pid).toBe('PP-1');
        return new HttpResponse(null, { status: 204 });
      })
    );

    await t.client.proposals.retryFailedProposalProduct('PR-1', 'PP-1');

    expect(methodSeen).toBe('POST');
  });

  it('createProposal sends the discount codes, club and metadata as given', async () => {
    let receivedBody: unknown;
    server.use(
      http.post(`${BASE_URL}/proposals`, async ({ request }) => {
        receivedBody = await request.json();
        return HttpResponse.json({ proposalId: 'PR-1' });
      })
    );
    const request: CreateProposalRequest = {
      $type: 'kasko',
      productBranch: ProductBranch.Kasko,
      vehicleId: 'V-1',
      insurerCustomerId: 'C-1',
      insuredCustomerId: 'C-1',
      channel: Channel.Website,
      insurerDiscountCodes: [{ insuranceCompanyId: 1, code: 'YENI10' }],
      supporterClub: SupporterClub.Trabzonspor,
      ignoreOldPolicyEndDate: true,
      requestCrossSell: true,
      representativeId: 'AU-1',
      metadata: { attribution: { utm_source: 'google' } },
    };

    await t.client.proposals.createProposal(request);

    expect(receivedBody).toEqual(request);
  });

  it('purchaseProposalProductSync POSTs $type as the first property', async () => {
    let receivedBody = '';
    server.use(
      http.post(`${BASE_URL}/proposals/PR-1/products/PP-1/purchase/sync`, async ({ request }) => {
        receivedBody = await request.text();
        return HttpResponse.json({ policyId: 'PO-1' });
      })
    );

    const result = await t.client.proposals.purchaseProposalProductSync({
      proposalId: 'PR-1',
      proposalProductId: 'PP-1',
      installmentNumber: 1,
      card: sampleCard,
      metadata: { attribution: { utm_source: 'google' } },
      isAutoRenewal: true,
      $type: 'credit-card',
    });

    expect(receivedBody.startsWith('{"$type":"credit-card"')).toBe(true);
    expect(JSON.parse(receivedBody)).toEqual({
      $type: 'credit-card',
      proposalId: 'PR-1',
      proposalProductId: 'PP-1',
      installmentNumber: 1,
      card: sampleCard,
      metadata: { attribution: { utm_source: 'google' } },
      isAutoRenewal: true,
    });
    expect(result.kind === 'success' && result.data.policyId).toBe('PO-1');
  });

  it('purchaseProposalProductSync leaves the body as it was when no $type is given', async () => {
    let receivedBody: unknown;
    server.use(
      http.post(`${BASE_URL}/proposals/PR-1/products/PP-1/purchase/sync`, async ({ request }) => {
        receivedBody = await request.json();
        return HttpResponse.json({ policyId: 'PO-1' });
      })
    );
    const request = { proposalId: 'PR-1', proposalProductId: 'PP-1', installmentNumber: 1 };

    await t.client.proposals.purchaseProposalProductSync(request);

    expect(receivedBody).toEqual(request);
  });

  it('purchaseProposalProductAsync POSTs a third-party 3D Secure purchase', async () => {
    let receivedBody = '';
    server.use(
      http.post(`${BASE_URL}/proposals/PR-1/products/PP-1/purchase/async`, async ({ request }) => {
        receivedBody = await request.text();
        return HttpResponse.json({ redirectUrl: 'https://pay.example.com/3d' });
      })
    );

    const result = await t.client.proposals.purchaseProposalProductAsync({
      proposalId: 'PR-1',
      proposalProductId: 'PP-1',
      installmentNumber: 3,
      callbackUrl: 'https://www.example.com/result',
      card: sampleCard,
      $type: 'third-party-3d-secure',
    });

    expect(receivedBody.startsWith('{"$type":"third-party-3d-secure"')).toBe(true);
    expect(JSON.parse(receivedBody)).toMatchObject({ installmentNumber: 3, card: sampleCard });
    expect(result.kind === 'success' && result.data.redirectUrl).toBe('https://pay.example.com/3d');
  });
});
