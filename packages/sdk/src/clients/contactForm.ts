/**
 * @fileoverview Contact Form Client - A visitor's message to an agency
 * @description Sends the message of a website visitor, with its attachments, to the agency
 */

import type { HttpTransport } from '../client/http.js';
import type { InsurUpResult } from '../core/result.js';
import type { RequestOptions } from '../core/options.js';
import { contactForm } from '../core/endpoints.js';
import type { SubmitContactFormRequest } from '@insurup/contracts';

/**
 * Sends a visitor's message to an agency, without a token.
 *
 * Bir ziyaretçinin mesajını acenteye iletir; token gerektirmez.
 */
export class InsurUpContactFormClient {
  constructor(private readonly http: HttpTransport) {}

  /**
   * Mails a visitor's message to the agency.
   * At most 5 attachments of 5MB each, PDF, JPG, JPEG or PNG only.
   *
   * Ziyaretçinin mesajını acenteye e-posta ile gönderir.
   * En fazla 5 ek; her biri en fazla 5MB ve yalnızca PDF, JPG, JPEG ya da PNG.
   */
  async submit(
    request: SubmitContactFormRequest,
    attachments: readonly File[] = [],
    options?: RequestOptions
  ): Promise<InsurUpResult> {
    const formData = new FormData();
    for (const [name, value] of Object.entries(request)) {
      formData.append(name, value);
    }
    for (const attachment of attachments) {
      formData.append('attachments', attachment, attachment.name);
    }

    return this.http.postNoContent(contactForm.submit, formData, options);
  }
}
