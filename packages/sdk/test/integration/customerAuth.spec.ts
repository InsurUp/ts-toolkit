import { describe, it, expect } from 'vitest';
import { http, HttpResponse } from 'msw';
import { Channel, ConsentChannel, ConsentType } from '@insurup/contracts';
import type { CustomerTokenResult, LoginOrRegisterCustomerRequest } from '@insurup/contracts';
import { InsurUpServerErrorType } from '../../src/core/result';
import { BASE_URL, server } from './server';
import { problemResponse, setupIntegrationTest, unauthorized } from './setup';

const t = setupIntegrationTest();
const LOGIN = `${BASE_URL}/auth/customer/login-or-register`;
const AGENT_ID = '019acb40-0000-7000-8000-000000000001';

const sampleTokens: CustomerTokenResult = {
  tokenType: 'Bearer',
  accessToken: 'access-1',
  expiresIn: 3600,
  refreshToken: 'refresh-1',
};

const individual: LoginOrRegisterCustomerRequest = {
  phoneNumber: { countryCode: 90, number: '5321234567' },
  agentId: AGENT_ID,
  identityNumber: 11111111110,
  birthDate: '1990-01-15',
  approvedConsentTypes: [ConsentType.KVKK],
  consentChannel: ConsentChannel.Web,
  creationChannel: Channel.Website,
  $type: 'individual',
};

describe('CustomerAuthClient', () => {
  it('loginOrRegister POSTs the request with $type as the first property', async () => {
    let receivedBody = '';
    server.use(
      http.post(LOGIN, async ({ request }) => {
        receivedBody = await request.text();
        return HttpResponse.json({ token: 'mfa-1' });
      })
    );

    const result = await t.client.customerAuth.loginOrRegister(individual);

    expect(receivedBody.startsWith('{"$type":"individual"')).toBe(true);
    expect(JSON.parse(receivedBody)).toEqual(individual);
    expect(result.kind === 'success' && result.data.token).toBe('mfa-1');
  });

  it('loginOrRegister sends a foreign customer’s passport and a company’s tax number', async () => {
    const receivedBodies: unknown[] = [];
    server.use(
      http.post(LOGIN, async ({ request }) => {
        receivedBodies.push(await request.json());
        return HttpResponse.json({ token: 'mfa-1' });
      })
    );
    const phoneNumber = { countryCode: 90, number: '5321234567' };
    const foreign = { $type: 'foreign', passportNumber: 'U1234567' } as const;
    const company = { $type: 'company', taxNumber: '1234567890' } as const;

    await t.client.customerAuth.loginOrRegister({ ...foreign, phoneNumber, agentId: AGENT_ID });
    await t.client.customerAuth.loginOrRegister({ ...company, phoneNumber, agentId: AGENT_ID });

    expect(receivedBodies).toEqual([
      { ...foreign, phoneNumber, agentId: AGENT_ID },
      { ...company, phoneNumber, agentId: AGENT_ID },
    ]);
  });

  it('loginOrRegister keeps the error codes of a refusal', async () => {
    server.use(
      http.post(LOGIN, () =>
        problemResponse({
          status: 404,
          type: 'https://api.insurup.com/problems/resource-not-found',
          title: 'Not Found',
          codes: ['RESOURCE_NOT_FOUND_DATABASE'],
        })
      )
    );

    const result = await t.client.customerAuth.loginOrRegister(individual);

    expect(result.kind).toBe('server-error');
    if (result.kind === 'server-error') {
      expect(result.type).toBe(InsurUpServerErrorType.ResourceNotFound);
      expect(result.codes).toEqual(['RESOURCE_NOT_FOUND_DATABASE']);
    }
  });

  it('verifyMfa POSTs the token and code, and returns the tokens', async () => {
    let receivedBody: unknown;
    server.use(
      http.post(`${BASE_URL}/auth/customer/verify-mfa`, async ({ request }) => {
        receivedBody = await request.json();
        return HttpResponse.json(sampleTokens);
      })
    );

    const result = await t.client.customerAuth.verifyMfa({ token: 'mfa-1', code: '123456' });

    expect(receivedBody).toEqual({ token: 'mfa-1', code: '123456' });
    expect(result.kind === 'success' && result.data).toEqual(sampleTokens);
  });

  it('verifyMfa maps a wrong code to Unauthorized', async () => {
    server.use(http.post(`${BASE_URL}/auth/customer/verify-mfa`, () => unauthorized()));

    const result = await t.client.customerAuth.verifyMfa({ token: 'mfa-1', code: '000000' });

    expect(result.kind === 'server-error' && result.type).toBe(InsurUpServerErrorType.Unauthorized);
  });

  it('refresh POSTs the refresh token and returns new tokens', async () => {
    let receivedBody: unknown;
    server.use(
      http.post(`${BASE_URL}/auth/customer/refresh`, async ({ request }) => {
        receivedBody = await request.json();
        return HttpResponse.json({ ...sampleTokens, refreshToken: 'refresh-2' });
      })
    );

    const result = await t.client.customerAuth.refresh({ refreshToken: 'refresh-1' });

    expect(receivedBody).toEqual({ refreshToken: 'refresh-1' });
    expect(result.kind === 'success' && result.data.refreshToken).toBe('refresh-2');
  });

  it('refresh reports an expired session, answered with an empty 401, by its status', async () => {
    server.use(
      http.post(`${BASE_URL}/auth/customer/refresh`, () => new HttpResponse(null, { status: 401 }))
    );

    const result = await t.client.customerAuth.refresh({ refreshToken: 'expired' });

    expect(result.kind === 'server-error' && result.status).toBe(401);
  });
});
