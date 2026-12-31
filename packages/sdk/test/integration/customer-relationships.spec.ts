import { describe, it, expect } from 'vitest';
import { http, HttpResponse } from 'msw';
import { CustomerType, Gender, RelationType, Surgery } from '@insurup/contracts';
import type {
  CreateCurrentCustomerRelationshipRequest,
  GetCustomerRelationshipsResultItem,
  UpdateCurrentCustomerRelationshipRequest,
} from '@insurup/contracts';
import { InsurUpServerErrorType } from '../../src/core/result';
import { BASE_URL, server } from './server';
import { notFound, setupIntegrationTest } from './setup';

const t = setupIntegrationTest();
const CUSTOMER_ID = '019acb40-0000-7000-8000-000000000001';
const RELATED_ID = '019acb40-0000-7000-8000-000000000002';
const RELATIONSHIP_ID = '019acb40-0000-7000-8000-000000000003';
const OF_CUSTOMER = `${BASE_URL}/customers/${CUSTOMER_ID}/relationships`;
const OF_CURRENT = `${BASE_URL}/customers/me/relationships`;

const sampleRelationship: GetCustomerRelationshipsResultItem = {
  id: RELATIONSHIP_ID,
  customerId: CUSTOMER_ID,
  relatedCustomerId: RELATED_ID,
  relatedCustomerType: CustomerType.Individual,
  relationType: RelationType.Child,
  relatedCustomerName: 'Can Yılmaz',
  relatedCustomerEmail: null,
  relatedCustomerPhoneNumber: null,
  createdAt: '2026-12-01T10:00:00Z',
  isCustomerCreated: true,
  profile: null,
};

describe('CustomerClient relationships of any customer', () => {
  it('getCustomerRelationships GETs the customer’s relatives', async () => {
    server.use(http.get(OF_CUSTOMER, () => HttpResponse.json([sampleRelationship])));

    const result = await t.client.customers.getCustomerRelationships(CUSTOMER_ID);

    expect(result.kind === 'success' && result.data).toEqual([sampleRelationship]);
  });

  it('createCustomerRelationship POSTs the related customer and returns every created id', async () => {
    let receivedBody: unknown;
    server.use(
      http.post(OF_CUSTOMER, async ({ request }) => {
        receivedBody = await request.json();
        return HttpResponse.json({ ids: [RELATIONSHIP_ID, 'derived'] });
      })
    );
    const request = {
      customerId: CUSTOMER_ID,
      relatedCustomerId: RELATED_ID,
      relationType: RelationType.Spouse,
    };

    const result = await t.client.customers.createCustomerRelationship(request);

    expect(receivedBody).toEqual(request);
    expect(result.kind === 'success' && result.data.ids).toEqual([RELATIONSHIP_ID, 'derived']);
  });

  it('deleteCustomerRelationship DELETEs the relationship', async () => {
    let called = false;
    server.use(
      http.delete(`${OF_CUSTOMER}/${RELATIONSHIP_ID}`, () => {
        called = true;
        return new HttpResponse(null, { status: 204 });
      })
    );

    const result = await t.client.customers.deleteCustomerRelationship(
      CUSTOMER_ID,
      RELATIONSHIP_ID
    );

    expect(called).toBe(true);
    expect(result.kind).toBe('success');
  });
});

describe('CustomerClient relationships of the signed-in customer', () => {
  it('getCurrentCustomerRelationships GETs /customers/me/relationships', async () => {
    server.use(http.get(OF_CURRENT, () => HttpResponse.json([sampleRelationship])));

    const result = await t.client.customers.getCurrentCustomerRelationships();

    expect(result.kind === 'success' && result.data).toEqual([sampleRelationship]);
  });

  it('createCurrentCustomerRelationship POSTs the relative’s details', async () => {
    let receivedBody: unknown;
    server.use(
      http.post(OF_CURRENT, async ({ request }) => {
        receivedBody = await request.json();
        return HttpResponse.json({ ids: [RELATIONSHIP_ID] });
      })
    );
    const request: CreateCurrentCustomerRelationshipRequest = {
      relationType: RelationType.Child,
      identityNumber: '11111111110',
      fullName: 'Can Yılmaz',
      birthDate: '2015-04-23',
      gender: Gender.Male,
    };

    const result = await t.client.customers.createCurrentCustomerRelationship(request);

    expect(receivedBody).toEqual(request);
    expect(result.kind === 'success' && result.data.ids).toEqual([RELATIONSHIP_ID]);
  });

  it('updateCurrentCustomerRelationship PUTs the details to the relationship', async () => {
    let receivedBody: unknown;
    server.use(
      http.put(`${OF_CURRENT}/${RELATIONSHIP_ID}`, async ({ request }) => {
        receivedBody = await request.json();
        return new HttpResponse(null, { status: 204 });
      })
    );
    const request: UpdateCurrentCustomerRelationshipRequest = {
      relationshipId: RELATIONSHIP_ID,
      fullName: 'Can Yılmaz',
      birthDate: '2015-04-23',
      surgeries: [Surgery.HeartSurgery],
      diseases: [],
    };

    const result = await t.client.customers.updateCurrentCustomerRelationship(request);

    expect(receivedBody).toEqual(request);
    expect(result.kind).toBe('success');
  });

  it('deleteCurrentCustomerRelationship maps 404 to ResourceNotFound', async () => {
    server.use(http.delete(`${OF_CURRENT}/${RELATIONSHIP_ID}`, () => notFound()));

    const result = await t.client.customers.deleteCurrentCustomerRelationship(RELATIONSHIP_ID);

    expect(result.kind === 'server-error' && result.type).toBe(
      InsurUpServerErrorType.ResourceNotFound
    );
  });
});
