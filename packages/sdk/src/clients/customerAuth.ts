/**
 * @fileoverview Customer Auth Client - A customer's phone-verified sign-in
 * @description Signs a customer in with an identity number and an SMS code, and renews the session
 */

import type { HttpTransport } from '../client/http.js';
import type { InsurUpResult } from '../core/result.js';
import type { RequestOptions } from '../core/options.js';
import { customerAuth } from '../core/endpoints.js';
import type {
  CustomerTokenResult,
  LoginOrRegisterCustomerRequest,
  LoginOrRegisterCustomerResult,
  RefreshCustomerTokenRequest,
  VerifyCustomerMfaRequest,
} from '@insurup/contracts';

/**
 * Signs an agency's customers in with an identity number and an SMS code. None of its methods needs
 * a token or keeps one: the caller stores what they return. A `tokenProvider` that calls
 * {@link refresh} must do so on another client, created without that `tokenProvider`; every request
 * asks the provider for a token, so on the same client it would call itself endlessly.
 *
 * Acentenin müşterilerini kimlik numarası ve SMS koduyla giriş yaptırır. Metotları token gerektirmez
 * ve saklamaz; dönen token'ları çağıran saklar. {@link refresh} çağıran bir `tokenProvider`, bunu
 * kendisinin tanımlı olmadığı ayrı bir istemciyle yapmalıdır; aynı istemcide kendini sonsuza dek çağırır.
 */
export class InsurUpCustomerAuthClient {
  constructor(private readonly http: HttpTransport) {}

  /**
   * Starts a sign-in and sends the customer an SMS code, registering them with the agency when they
   * are not on record yet. Complete it with {@link verifyMfa}.
   *
   * Girişi başlatır ve müşteriye SMS kodu gönderir; müşteri kayıtlı değilse acenteye kaydeder.
   * Giriş {@link verifyMfa} ile tamamlanır.
   */
  async loginOrRegister(
    request: LoginOrRegisterCustomerRequest,
    options?: RequestOptions
  ): Promise<InsurUpResult<LoginOrRegisterCustomerResult>> {
    // The backend reads `$type` only as the FIRST property of the JSON body, so it always leads.
    const { $type, ...rest } = request;
    return this.http.post<LoginOrRegisterCustomerResult>(
      customerAuth.loginOrRegister,
      { $type, ...rest },
      options
    );
  }

  /**
   * Completes a sign-in with the SMS code and returns the customer's tokens.
   *
   * Girişi SMS koduyla tamamlar ve müşterinin token'larını döndürür.
   */
  async verifyMfa(
    request: VerifyCustomerMfaRequest,
    options?: RequestOptions
  ): Promise<InsurUpResult<CustomerTokenResult>> {
    return this.http.post<CustomerTokenResult>(customerAuth.verifyMfa, request, options);
  }

  /**
   * Exchanges a refresh token for new tokens. A 401 means the customer has to sign in again.
   *
   * Yenileme token'ı ile yeni token'lar alır. 401 yanıtı, müşterinin yeniden giriş yapması gerektiğini belirtir.
   */
  async refresh(
    request: RefreshCustomerTokenRequest,
    options?: RequestOptions
  ): Promise<InsurUpResult<CustomerTokenResult>> {
    return this.http.post<CustomerTokenResult>(customerAuth.refreshToken, request, options);
  }
}
