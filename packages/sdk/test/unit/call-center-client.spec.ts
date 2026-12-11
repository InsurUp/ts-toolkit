/**
 * @fileoverview Call Center Client Tests - call-center/* endpoints
 */

import { describe, it, expect, beforeEach, vi } from 'vitest';
import { DefaultInsurUpClient } from '../../src/client/client';
import { MockFetchResponseFactory } from '../utils';

const mockFetch = vi.fn<typeof fetch>();
vi.stubGlobal('fetch', mockFetch);

const BASE_URL = 'https://test.api.com/api/';
const CUSTOMER_ID = '0b9f6f5e-6d3c-4a57-9a53-2f5d1c0e7a11';

describe('InsurUpAgentClient call center endpoints', () => {
  let client: DefaultInsurUpClient;

  beforeEach(() => {
    mockFetch.mockReset();
    client = new DefaultInsurUpClient({ baseUrl: BASE_URL });
  });

  it('startCallCenterCall sends POST call-center/calls with the request body', async () => {
    mockFetch.mockResolvedValueOnce(MockFetchResponseFactory.empty());

    const result = await client.agents.startCallCenterCall({
      customerId: CUSTOMER_ID,
      countryCode: 90,
      phoneNumber: '5551112233',
    });

    expect(result.kind).toBe('success');
    const [url, init] = mockFetch.mock.calls[0] ?? [];
    expect(String(url)).toBe(`${BASE_URL}call-center/calls`);
    expect(init?.method).toBe('POST');
    expect(JSON.parse(String(init?.body))).toEqual({
      customerId: CUSTOMER_ID,
      countryCode: 90,
      phoneNumber: '5551112233',
    });
  });

  it('getCallCenterCapabilities sends GET call-center/capabilities and returns canStartCall', async () => {
    mockFetch.mockResolvedValueOnce(MockFetchResponseFactory.json({ canStartCall: true }));

    const result = await client.agents.getCallCenterCapabilities();

    const [url, init] = mockFetch.mock.calls[0] ?? [];
    expect(String(url)).toBe(`${BASE_URL}call-center/capabilities`);
    expect(init?.method).toBe('GET');
    expect(result.kind).toBe('success');
    if (result.kind === 'success') {
      expect(result.data.canStartCall).toBe(true);
    }
  });
});
