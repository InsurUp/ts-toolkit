/**
 * @fileoverview Customer Auth Contracts - A customer's phone-verified sign-in
 * @description TypeScript contracts for the anonymous `auth/customer/*` endpoints, which sign a customer in with an
 * identity number and an SMS code. Agency staff and OAuth clients sign in with the SDK's auth module instead.
 */

import type { Channel, CustomerPhoneNumber } from './common.js';
import type { ConsentChannel, ConsentType } from './customers.js';

/**
 * Fields every sign-in request carries, whatever the kind of customer.
 *
 * Müşteri türünden bağımsız olarak her giriş isteğinde bulunan alanlar.
 */
interface LoginOrRegisterCustomerRequestBase {
  /** Receives the SMS code; must be the primary number of a customer already on record. */
  readonly phoneNumber: CustomerPhoneNumber;
  /** The agency the customer signs in to. / Müşterinin giriş yaptığı acente. */
  readonly agentId: string;
  readonly email?: string | null;
  /** Consents the customer approved on the sign-in form. / Müşterinin giriş formunda onayladığı izinler. */
  readonly approvedConsentTypes?: readonly ConsentType[] | null;
  /** Backend default: `WEB` */
  readonly consentChannel?: ConsentChannel;
  /** Stamped on a new customer only. Backend default: `WEBSITE` */
  readonly creationChannel?: Channel;
  /** Applied to a new customer only. / Yalnızca yeni müşteriye uygulanır. */
  readonly agentBranchId?: string | null;
  /** Must belong to an active corporate partner of the same agency. / Aynı acentenin aktif bir partnerine ait olmalıdır. */
  readonly partnerBranchId?: string | null;
}

/**
 * Sign-in request of a Turkish citizen.
 *
 * The backend binds this request polymorphically via System.Text.Json, so the `$type`
 * discriminator is required (and must be serialized first — the SDK guarantees this).
 */
export interface LoginOrRegisterCustomerRequestIndividual extends LoginOrRegisterCustomerRequestBase {
  readonly $type: 'individual';
  readonly identityNumber: number;
  /** YYYY-MM-DD (DateOnly) */
  readonly birthDate?: string | null;
}

/**
 * Sign-in request of a foreign national. At least one of `identityNumber` and `passportNumber` must be given.
 *
 * The backend binds this request polymorphically via System.Text.Json, so the `$type`
 * discriminator is required (and must be serialized first — the SDK guarantees this).
 */
export interface LoginOrRegisterCustomerRequestForeign extends LoginOrRegisterCustomerRequestBase {
  readonly $type: 'foreign';
  readonly identityNumber?: string | null;
  readonly passportNumber?: string | null;
  /** YYYY-MM-DD (DateOnly) */
  readonly birthDate?: string | null;
}

/**
 * Sign-in request of a company.
 *
 * The backend binds this request polymorphically via System.Text.Json, so the `$type`
 * discriminator is required (and must be serialized first — the SDK guarantees this).
 */
export interface LoginOrRegisterCustomerRequestCompany extends LoginOrRegisterCustomerRequestBase {
  readonly $type: 'company';
  readonly taxNumber: string;
}

/**
 * Request to sign a customer in, registering them with the agency when they are not on record yet.
 *
 * Müşterinin girişini başlatma isteği; müşteri kayıtlı değilse acenteye kaydedilir.
 */
export type LoginOrRegisterCustomerRequest =
  | LoginOrRegisterCustomerRequestIndividual
  | LoginOrRegisterCustomerRequestForeign
  | LoginOrRegisterCustomerRequestCompany;

/**
 * The sign-in the SMS code completes. `token` is not an access token: it goes back with the code in
 * {@link VerifyCustomerMfaRequest}.
 *
 * SMS koduyla tamamlanacak giriş. `token` erişim token'ı değildir; kodla birlikte doğrulama isteğinde gönderilir.
 */
export interface LoginOrRegisterCustomerResult {
  readonly token: string;
}

/**
 * Request to complete a sign-in with the code sent by SMS.
 *
 * SMS ile gönderilen kodla girişi tamamlama isteği.
 */
export interface VerifyCustomerMfaRequest {
  /** The token `loginOrRegister` returned. / `loginOrRegister` yanıtındaki token. */
  readonly token: string;
  readonly code: string;
}

/**
 * Request to renew a customer's session.
 *
 * Müşteri oturumunu yenileme isteği.
 */
export interface RefreshCustomerTokenRequest {
  readonly refreshToken: string;
}

/**
 * A signed-in customer's tokens. A refresh returns a new `refreshToken` too.
 *
 * Giriş yapmış müşterinin token'ları. Yenileme, yeni bir `refreshToken` da döndürür.
 */
export interface CustomerTokenResult {
  readonly tokenType: string;
  readonly accessToken: string;
  /** Lifetime of `accessToken` in seconds. / `accessToken` geçerlilik süresi (saniye). */
  readonly expiresIn: number;
  readonly refreshToken: string;
}
