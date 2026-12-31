/**
 * @fileoverview Contact Form Contracts - A visitor's message to an agency
 * @description TypeScript contracts for the anonymous `contact-form` endpoint, which mails the message to the agency
 */

/**
 * A visitor's message to an agency, mailed to the agency's own address.
 *
 * Bir ziyaretçinin acenteye mesajı; acentenin kendi e-posta adresine gönderilir.
 */
export interface SubmitContactFormRequest {
  readonly firstName: string;
  readonly lastName: string;
  readonly phoneNumber: string;
  readonly subject: string;
  readonly message: string;
  /** The agency the message is for. / Mesajın gönderildiği acente. */
  readonly agentId: string;
}
