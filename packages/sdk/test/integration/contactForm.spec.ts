import { describe, it, expect } from 'vitest';
import { http, HttpResponse } from 'msw';
import type { SubmitContactFormRequest } from '@insurup/contracts';
import { InsurUpServerErrorType } from '../../src/core/result';
import { BASE_URL, server } from './server';
import { setupIntegrationTest, validationError } from './setup';

const t = setupIntegrationTest();
const CONTACT_FORM = `${BASE_URL}/contact-form`;

const request: SubmitContactFormRequest = {
  firstName: 'Ayşe',
  lastName: 'Yılmaz',
  phoneNumber: '+905321234567',
  subject: 'Poliçe',
  message: 'Bilgi almak istiyorum.',
  agentId: '019acb40-0000-7000-8000-000000000001',
};

describe('ContactFormClient', () => {
  it('submit sends the message and every attachment as one multipart form', async () => {
    let receivedContentType: string | null = null;
    let receivedFields: Record<string, FormDataEntryValue> = {};
    let receivedAttachments: FormDataEntryValue[] = [];
    server.use(
      http.post(CONTACT_FORM, async ({ request: received }) => {
        receivedContentType = received.headers.get('content-type');
        const form = await received.formData();
        receivedAttachments = form.getAll('attachments');
        form.delete('attachments');
        receivedFields = Object.fromEntries(form);
        return new HttpResponse(null, { status: 204 });
      })
    );

    const result = await t.client.contactForm.submit(request, [
      new File(['a'], 'police.pdf', { type: 'application/pdf' }),
      new File(['b'], 'ruhsat.png', { type: 'image/png' }),
    ]);

    expect(result.kind).toBe('success');
    expect(receivedContentType).toMatch(/^multipart\/form-data/);
    expect(receivedFields).toEqual(request);
    expect(receivedAttachments.map((file) => file instanceof File && file.name)).toEqual([
      'police.pdf',
      'ruhsat.png',
    ]);
  });

  it('submit sends no attachment when none is given', async () => {
    let receivedAttachments: FormDataEntryValue[] | undefined;
    server.use(
      http.post(CONTACT_FORM, async ({ request: received }) => {
        receivedAttachments = (await received.formData()).getAll('attachments');
        return new HttpResponse(null, { status: 204 });
      })
    );

    await t.client.contactForm.submit(request);

    expect(receivedAttachments).toEqual([]);
  });

  it('submit reports a refused attachment as InputValidation', async () => {
    server.use(http.post(CONTACT_FORM, () => validationError([], 'File too large')));

    const result = await t.client.contactForm.submit(request);

    expect(result.kind === 'server-error' && result.type).toBe(
      InsurUpServerErrorType.InputValidation
    );
  });
});
