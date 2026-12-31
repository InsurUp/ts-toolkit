/**
 * @fileoverview Proposal Contract Types - Request and response types for proposal management
 * @description All contract types for proposal operations including creation, revision, purchase, and document management
 */

import type {
  ProductBranch,
  Channel,
  UserReference,
  Currency,
  PaymentOption,
  Coverage,
  CoverageCheck,
  CreditCard,
  InsuranceProductType,
  InsuranceParameter,
  CustomerType,
  CustomerEmail,
  IndividualCustomerIdentityNumber,
  BirthDate,
  TaxNumber,
  ForeignCustomerIdentityNumber,
  PersonHeight,
  PersonWeight,
  ProposalSnapshotVehicle,
  ProposalSnapshotProperty,
  CoverageTable,
} from './common.js';
import type { CustomerPhoneNumber } from './common.js';
import type { Gender, Job, Surgery, Disease } from './customers.js';
import type { DaskOldPolicy } from './common.js';
import type { TravelCountry, TravelOption, TravelReason } from './travel.js';

// ============================================================================
// PROPOSAL ENUMS
// ============================================================================

/**
 * Proposal State
 *
 * Represents the current state of an insurance proposal in its lifecycle.
 * Used to track proposal status from creation to completion or expiration.
 *
 * Bir sigorta teklifinin yaşam döngüsündeki mevcut durumunu temsil eder.
 * Teklif durumunu oluşturulmasından tamamlanmasına kadar takip etmek için kullanılır.
 */
export enum ProposalState {
  /**
   * The proposal is waiting for processing
   * Teklif işleme için bekliyor
   */
  Waiting = 'WAITING',

  /**
   * The proposal is active and available for purchase
   * Teklif aktif ve satın alınabilir
   */
  Active = 'ACTIVE',

  /**
   * The proposal purchase process is in progress
   * Teklif satın alma süreci devam ediyor
   */
  Purchasing = 'PURCHASING',

  /**
   * The proposal has been purchased and converted to a policy
   * Teklif satın alınmış ve poliçeye dönüştürülmüş
   */
  Purchased = 'PURCHASED',

  /**
   * The proposal processing has failed
   * Teklif işleme başarısız oldu
   */
  Failed = 'FAILED',
}

/**
 * Proposal Product State
 *
 * Represents the processing state of an individual insurance product within a proposal.
 * Tracks the status of product quote generation and processing.
 *
 * Bir teklif içindeki bireysel sigorta ürününün işleme durumunu temsil eder.
 * Ürün teklif oluşturma ve işleme durumunu takip eder.
 */
export enum ProposalProductState {
  /**
   * The product is waiting for processing or pricing
   * Ürün işleme veya fiyatlandırma için bekliyor
   */
  Waiting = 'WAITING',

  /**
   * The product processing has failed
   * Ürün işleme başarısız oldu
   */
  Failed = 'FAILED',

  /**
   * The product has been successfully processed and priced
   * Ürün başarıyla işlendi ve fiyatlandırıldı
   */
  Active = 'ACTIVE',

  /**
   * The product purchase is currently in progress
   * Ürün satın alma işlemi şu anda devam ediyor
   */
  Purchasing = 'PURCHASING',

  /**
   * The product has been successfully purchased
   * Ürün başarıyla satın alındı
   */
  Purchased = 'PURCHASED',
}

/**
 * Earthquake Coverage Option
 *
 * Whether earthquake coverage is requested in a Konut (housing) proposal.
 * Mirrors the backend `EarthquakeCoverageOption` enum, which carries no
 * `JsonStringEnumConverter` and is therefore serialized as its numeric value
 * over the wire.
 *
 * Konut sigortası teklifinde deprem teminatının istenip istenmediğini temsil eder.
 * Tel üzerinde sayısal değeri ile serileştirilen arka uç `EarthquakeCoverageOption`
 * enum'unu yansıtır.
 */
export enum EarthquakeCoverageOption {
  /**
   * Earthquake coverage is not requested.
   * Deprem teminatı istenmemektedir.
   */
  No = 0,

  /**
   * Earthquake coverage is requested.
   * Deprem teminatı istenmektedir.
   */
  Yes = 1,
}

/**
 * Vacancy Duration Option
 *
 * How long a property has been vacant, for Konut (housing) proposals.
 * Mirrors the backend `VacancyDurationOption` enum, which carries no
 * `JsonStringEnumConverter` and is therefore serialized as its numeric value
 * over the wire.
 *
 * Konut sigortası teklifleri için konutun boş kalma süresini temsil eder.
 * Tel üzerinde sayısal değeri ile serileştirilen arka uç `VacancyDurationOption`
 * enum'unu yansıtır.
 */
export enum VacancyDurationOption {
  /**
   * Property has been vacant for less than one month.
   * Konut bir aydan az süredir boş.
   */
  LessThanOneMonth = 0,

  /**
   * Property has been vacant for more than one month.
   * Konut bir aydan fazla süredir boş.
   */
  MoreThanOneMonth = 1,
}

/**
 * Football club of a supporter's Kasko.
 *
 * Taraftar kaskosu için futbol kulübü.
 */
export enum SupporterClub {
  /** Not specified / Belirsiz */
  Belirsiz = 'BELIRSIZ',
  Fenerbahce = 'FENERBAHCE',
  Konyaspor = 'KONYASPOR',
  Trabzonspor = 'TRABZONSPOR',
}

// ============================================================================
// PROPOSAL SNAPSHOT TYPES
// ============================================================================

// ============================================================================
// CUSTOMER TYPES FOR PROPOSAL SNAPSHOTS
// ============================================================================

/**
 * Union type for all customer snapshot types in proposals
 * Tekliflerdeki tüm müşteri anlık görüntü türleri için birleşim türü
 */
export type ProposalSnapshotCustomer =
  | ({
      readonly type: CustomerType.Individual;
      readonly identityNumber: IndividualCustomerIdentityNumber;
      readonly birthDate: BirthDate;
      readonly job?: Job;
      readonly gender?: Gender;
      readonly fullName: string;
    } & ProposalSnapshotCustomerBase)
  | ({
      readonly type: CustomerType.Company;
      readonly title: string;
      readonly taxNumber: TaxNumber;
    } & ProposalSnapshotCustomerBase)
  | ({
      readonly type: CustomerType.Foreign;
      readonly identityNumber: ForeignCustomerIdentityNumber;
      readonly birthDate: BirthDate;
      readonly job?: Job;
      readonly gender?: Gender;
      readonly fullName: string;
    } & ProposalSnapshotCustomerBase);

type ProposalSnapshotCustomerBase = {
  readonly id: string;
  readonly name: string;
  readonly city?: InsuranceParameter;
  readonly district?: InsuranceParameter;
  readonly email?: CustomerEmail;
  readonly phoneNumber?: CustomerPhoneNumber;
};

// ============================================================================
// PROPOSAL SNAPSHOT TYPES
// ============================================================================

/**
 * Union type for all proposal snapshot types
 * Tüm teklif anlık görüntü türleri için birleşim türü
 */
export type ProposalSnapshot =
  | ({
      readonly productBranch: ProductBranch.Tss;
      readonly height?: PersonHeight;
      readonly weight?: PersonWeight;
      readonly surgeries: Surgery[];
      readonly diseases: Disease[];
    } & ProposalSnapshotBase)
  | ({
      readonly productBranch: ProductBranch.Kasko;
      readonly vehicle: ProposalSnapshotVehicle;
    } & ProposalSnapshotBase)
  | ({
      readonly productBranch: ProductBranch.Trafik;
      readonly vehicle: ProposalSnapshotVehicle;
    } & ProposalSnapshotBase)
  | ({
      readonly productBranch: ProductBranch.Imm;
      readonly vehicle: ProposalSnapshotVehicle;
    } & ProposalSnapshotBase)
  | ({
      readonly productBranch: ProductBranch.Konut;
      readonly property: ProposalSnapshotProperty;
    } & ProposalSnapshotBase)
  | ({
      readonly productBranch: ProductBranch.Dask;
      readonly property: ProposalSnapshotProperty;
      readonly oldPolicy?: DaskOldPolicy;
    } & ProposalSnapshotBase);

type ProposalSnapshotBase = {
  readonly insurerCustomer: ProposalSnapshotCustomer;
  readonly insuredCustomer: ProposalSnapshotCustomer;
  readonly isInsuredCustomerSameAsInsurerCustomer: boolean;
};

// ============================================================================
// REQUEST TYPES
// ============================================================================

/**
 * A discount code of one insurance company.
 *
 * Bir sigorta şirketine ait indirim kodu.
 */
export interface InsuranceCompanyDiscountCode {
  readonly insuranceCompanyId: number;
  readonly code: string;
}

/**
 * Union type for all proposal creation requests
 * Tüm teklif oluşturma talepleri için birleşim türü
 */
export type CreateProposalRequest =
  | ({
      readonly $type: 'kasko';
      readonly productBranch: ProductBranch.Kasko;
      readonly vehicleId: string;
      /** At most one per insurance company, each forwarded to its company / Şirket başına en fazla bir kod */
      readonly insurerDiscountCodes?: readonly InsuranceCompanyDiscountCode[] | null;
      /** For the insurance products made for a club's supporters / Taraftar kaskosu için seçilen kulüp */
      readonly supporterClub?: `${SupporterClub}` | null;
      readonly coverage?: Extract<Coverage, { productBranch: ProductBranch.Kasko }> | null;
    } & CreateProposalRequestBase)
  | ({
      readonly $type: 'dask';
      readonly productBranch: ProductBranch.Dask;
      readonly propertyId: string;
    } & CreateProposalRequestBase)
  | ({
      readonly $type: 'konut';
      readonly productBranch: ProductBranch.Konut;
      readonly propertyId: string;
      readonly furniturePrice: number;
      readonly electronicDevicePrice: number;
      readonly insulationPrice: number;
      readonly windowPrice: number;
      readonly constructionCostPerSquareMeter?: number | null;
      readonly earthquakeCoverageOption: EarthquakeCoverageOption;
      readonly vacancyDurationOption: VacancyDurationOption;
      readonly coverage?: Extract<Coverage, { productBranch: ProductBranch.Konut }> | null;
    } & CreateProposalRequestBase)
  | ({
      readonly $type: 'trafik';
      readonly productBranch: ProductBranch.Trafik;
      readonly vehicleId: string;
    } & CreateProposalRequestBase)
  | ({
      readonly $type: 'tss';
      readonly productBranch: ProductBranch.Tss;
      readonly coverage?: Extract<Coverage, { productBranch: ProductBranch.Tss }> | null;
      /**
       * Ids of additional insured customers (family members). Each must be a CRM relative of
       * `insuredCustomerId`; the relation type is resolved server-side. Children must be under 20.
       * Aile üyesi ek sigortalı müşteri id'leri; yakınlık sunucuda CRM kaydından çözülür.
       */
      readonly additionalInsuredCustomers?: readonly string[];
    } & CreateProposalRequestBase)
  | ({
      readonly $type: 'oss';
      readonly productBranch: ProductBranch.Oss;
      /** Same rules as TSS `additionalInsuredCustomers` / TSS ile aynı kurallar */
      readonly additionalInsuredCustomers?: readonly string[];
    } & CreateProposalRequestBase)
  | ({
      readonly $type: 'imm';
      readonly productBranch: ProductBranch.Imm;
      readonly vehicleId: string;
      readonly coverage?: Extract<Coverage, { productBranch: ProductBranch.Imm }> | null;
    } & CreateProposalRequestBase)
  | ({
      readonly $type: 'seyahat-saglik';
      readonly productBranch: ProductBranch.Seyahat;
      /** YYYY-MM-DD (DateOnly) */
      readonly travelStartDate: string;
      /** YYYY-MM-DD (DateOnly) */
      readonly travelEndDate: string;
      readonly travelOption: TravelOption;
      readonly country?: TravelCountry | null;
      /** Backend default: `TOURIST_TRIP` */
      readonly travelReason?: TravelReason;
    } & CreateProposalRequestBase)
  | ({
      readonly $type: 'incoming-travel-health';
      readonly productBranch: ProductBranch.IncomingSeyahatSaglik;
      /** YYYY-MM-DD (DateOnly) */
      readonly travelStartDate: string;
      /** YYYY-MM-DD (DateOnly) */
      readonly travelEndDate: string;
      readonly travelCity: InsuranceParameter;
      readonly addressId: string;
    } & CreateProposalRequestBase)
  | ({
      readonly $type: 'saglik';
      readonly productBranch: ProductBranch.Saglik;
    } & CreateProposalRequestBase)
  | ({
      readonly $type: 'ferdi_kaza';
      readonly productBranch: ProductBranch.FerdiKaza;
      readonly vehicleId?: string | null;
    } & CreateProposalRequestBase)
  | ({
      readonly $type: 'yabanci-saglik';
      readonly productBranch: ProductBranch.YabanciSaglik;
      readonly addressId: string;
      readonly residenceCity: InsuranceParameter;
    } & CreateProposalRequestBase)
  | ({
      readonly $type: 'pet';
      readonly productBranch: ProductBranch.Pet;
      /** Id of the insured pet; must belong to `insuredCustomerId` / Sigortalının evcil hayvanı */
      readonly petId: string;
    } & CreateProposalRequestBase)
  | ({
      readonly $type: 'tehlikeli-hastaliklar';
      readonly productBranch: ProductBranch.TehlikeliHastaliklar;
    } & CreateProposalRequestBase);

type CreateProposalRequestBase = {
  readonly insurerCustomerId: string;
  readonly insuredCustomerId: string;
  readonly coverageGroupIds?: string[] | null;
  readonly coverageTable?: CoverageTable | null;
  readonly channel: Channel;
  readonly agentBranchId?: string | null;
  /**
   * Policy start date, YYYY-MM-DD (DateOnly wire shape — same convention as
   * CreateCustomerVehicleRequest.registrationDate).
   */
  readonly policyStartDate?: string | null;
  /**
   * Bypasses the Kasko/Trafik renewal-period precheck after the agent accepts the
   * "Yenileme Dönemi Dışında" warning. Ignored by other branches.
   */
  readonly forceBypassRenewalPeriod?: boolean;
  /**
   * Starts a Kasko/Trafik proposal on `policyStartDate` (today without one) instead of the old
   * policy's end date.
   */
  readonly ignoreOldPolicyEndDate?: boolean;
  /**
   * Also takes the paired branch's proposal (Trafik for Kasko, Kasko for Trafik) for the same
   * customers and vehicle. Ignored by other branches and for customer users.
   */
  readonly requestCrossSell?: boolean;
  /**
   * The agent user to represent the proposal, when it is not the caller. Needs the proposal assign
   * permission.
   */
  readonly representativeId?: string | null;
  /**
   * The caller's own data to keep with the proposal, such as raw UTM and click identifiers: a JSON
   * object of at most 16 KB, without personal, health, credential or payment data.
   */
  readonly metadata?: Readonly<Record<string, unknown>> | null;
};

/**
 * Get Proposal Product Premium Detail Request
 *
 * Request to retrieve detailed premium information for a specific insurance product and installment option.
 *
 * Belirli bir sigorta ürünü ve taksit seçeneği için detaylı prim bilgilerini alma talebi.
 */
export interface GetProposalProductPremiumDetailRequest {
  /**
   * The unique identifier of the proposal
   * Teklifin benzersiz tanımlayıcısı
   */
  readonly proposalId: string;

  /**
   * The unique identifier of the product within the proposal
   * Teklif içindeki ürünün benzersiz tanımlayıcısı
   */
  readonly proposalProductId: string;

  /**
   * The number of installments for the premium calculation
   * Prim hesaplaması için taksit sayısı
   */
  readonly installmentNumber: number;
}

/**
 * Purchase Proposal Product Sync Request
 *
 * Polymorphic request for synchronous proposal product purchase with different payment methods.
 *
 * Farklı ödeme yöntemleri ile senkron teklif ürün satın alma için polimorfik istek.
 */
export interface PurchaseProposalProductSyncRequest {
  /**
   * Polymorphic discriminator naming the payment method. The backend refuses a purchase without it;
   * it is optional here only so that existing callers keep compiling.
   *
   * Ödeme yöntemini belirten ayırt edici alan. Sunucu bu alan olmadan satın almayı reddeder; burada
   * yalnızca mevcut çağrılar derlenmeye devam etsin diye isteğe bağlıdır.
   */
  readonly $type?: 'credit-card' | 'open-account';

  /**
   * Unique identifier of the proposal containing the product to be purchased
   * Satın alınacak ürünü içeren teklifin benzersiz tanımlayıcısı
   */
  readonly proposalId: string;

  /**
   * Unique identifier of the specific product within the proposal to be purchased
   * Satın alınacak teklif içindeki belirli ürünün benzersiz tanımlayıcısı
   */
  readonly proposalProductId: string;

  /**
   * Number of installments for the premium payment plan
   * Prim ödeme planı için taksit sayısı
   */
  readonly installmentNumber: number;

  /**
   * The caller's own data to keep with the purchase: a JSON object of at most 16 KB
   * Satın alma ile birlikte saklanacak, çağıranın kendi verisi: en fazla 16 KB'lık bir JSON nesnesi
   */
  readonly metadata?: Readonly<Record<string, unknown>> | null;

  /**
   * Whether the customer wants the policy renewed every year; reaches the insurance company for Konut only.
   * Leave it out when the customer was not asked.
   *
   * Müşterinin poliçenin her yıl yenilenmesini isteyip istemediği; sigorta şirketine yalnızca Konut'ta iletilir.
   * Müşteriye sorulmadıysa gönderilmez.
   */
  readonly isAutoRenewal?: boolean | null;
}

/**
 * Credit Card Purchase Request
 * Kredi kartı satın alma talebi
 */
export interface PurchaseProposalProductSyncCreditCardRequest extends PurchaseProposalProductSyncRequest {
  readonly $type?: 'credit-card';

  /**
   * Credit card information for payment processing
   * Ödeme işlemi için kredi kartı bilgileri
   */
  readonly card: CreditCard;
}

/**
 * Open Account Purchase Request
 * Açık hesap satın alma talebi
 */
export interface PurchaseProposalProductSyncOpenAccountRequest extends PurchaseProposalProductSyncRequest {
  readonly $type?: 'open-account';
}

/**
 * Purchase Proposal Product Async Request
 *
 * Request to purchase an insurance product from a proposal using asynchronous processing.
 *
 * Asenkron işleme kullanarak bir tekliften sigorta ürünü satın alma talebi.
 */
export interface PurchaseProposalProductAsyncRequest {
  /**
   * Polymorphic discriminator naming the payment method. The backend refuses a purchase without it;
   * it is optional here only so that existing callers keep compiling.
   *
   * Ödeme yöntemini belirten ayırt edici alan. Sunucu bu alan olmadan satın almayı reddeder; burada
   * yalnızca mevcut çağrılar derlenmeye devam etsin diye isteğe bağlıdır.
   */
  readonly $type?: '3d-secure' | 'insurance-company-redirect' | 'third-party-3d-secure';

  /**
   * Unique identifier of the insurance proposal containing the product to purchase
   * Satın alınacak ürünü içeren sigorta teklifinin benzersiz tanımlayıcısı
   */
  readonly proposalId: string;

  /**
   * Unique identifier of the specific product within the proposal to purchase
   * Satın alınacak teklif içindeki belirli ürünün benzersiz tanımlayıcısı
   */
  readonly proposalProductId: string;

  /**
   * Number of installments for the premium payment schedule
   * Prim ödeme programı için taksit sayısı
   */
  readonly installmentNumber: number;

  /**
   * URL where the customer should be redirected after completing the payment process
   * Ödeme sürecini tamamladıktan sonra müşterinin yönlendirilmesi gereken URL
   */
  readonly callbackUrl: string;

  /**
   * The caller's own data to keep with the purchase: a JSON object of at most 16 KB
   * Satın alma ile birlikte saklanacak, çağıranın kendi verisi: en fazla 16 KB'lık bir JSON nesnesi
   */
  readonly metadata?: Readonly<Record<string, unknown>> | null;

  /**
   * Whether the customer wants the policy renewed every year; reaches the insurance company for Konut only.
   * Leave it out when the customer was not asked.
   *
   * Müşterinin poliçenin her yıl yenilenmesini isteyip istemediği; sigorta şirketine yalnızca Konut'ta iletilir.
   * Müşteriye sorulmadıysa gönderilmez.
   */
  readonly isAutoRenewal?: boolean | null;
}

/**
 * 3D Secure Async Purchase Request
 * 3D Secure asenkron satın alma talebi
 */
export interface PurchaseProposalProductAsync3DSecureRequest extends PurchaseProposalProductAsyncRequest {
  readonly $type?: '3d-secure';

  /**
   * Credit card information for processing the payment
   * Ödemeyi işlemek için kredi kartı bilgileri
   */
  readonly card: CreditCard;
}

/**
 * Third-Party 3D Secure Async Purchase Request
 *
 * Takes the payment through an external payment provider's 3D Secure instead of the insurance company's.
 *
 * Ödemeyi sigorta şirketi yerine harici bir ödeme sağlayıcısının 3D Secure adımıyla alır.
 */
export interface PurchaseProposalProductAsyncThirdParty3DSecureRequest extends PurchaseProposalProductAsyncRequest {
  readonly $type: 'third-party-3d-secure';

  /**
   * Credit card information for processing the payment
   * Ödemeyi işlemek için kredi kartı bilgileri
   */
  readonly card: CreditCard;
}

/**
 * Insurance Company Redirect Async Purchase Request
 * Sigorta şirketi yönlendirme asenkron satın alma talebi
 */
export interface PurchaseProposalProductAsyncInsuranceCompanyRedirectRequest extends PurchaseProposalProductAsyncRequest {
  readonly $type?: 'insurance-company-redirect';
}

/**
 * Get Proposal Product Coverage Request
 *
 * Request to retrieve coverage details for a specific insurance product within a proposal.
 *
 * Bir teklif içindeki belirli bir sigorta ürünü için teminat detaylarını alma talebi.
 */
export interface GetProposalProductCoverageRequest {
  /**
   * The unique identifier of the proposal
   * Teklifin benzersiz tanımlayıcısı
   */
  readonly proposalId: string;

  /**
   * The unique identifier of the product within the proposal
   * Teklif içindeki ürünün benzersiz tanımlayıcısı
   */
  readonly proposalProductId: string;
}

/**
 * Revise Proposal Request
 *
 * Request to revise an existing insurance proposal with updated coverage options.
 *
 * Mevcut bir sigorta teklifini güncellenmiş teminat seçenekleri ile revize etme talebi.
 */
export interface ReviseProposalRequest {
  /**
   * The unique identifier of the proposal to revise
   * Revize edilecek teklifin benzersiz tanımlayıcısı
   */
  readonly proposalId: string;

  /**
   * Coverage group identifiers to rerun the proposal with, or null/empty to
   * keep the proposal's current coverage groups (mirrors the backend
   * ReviseProposalEndpointRequest.CoverageGroupIds)
   * Teklifin yeniden çalıştırılacağı teminat grubu tanımlayıcıları;
   * mevcut teminat gruplarını korumak için null/boş
   */
  readonly coverageGroupIds?: readonly string[] | null;
}

/**
 * Revise Proposal Product Request
 *
 * Request to revise a specific insurance product within a proposal with updated parameters.
 *
 * Bir teklif içindeki belirli bir sigorta ürününü güncellenmiş parametrelerle revize etme talebi.
 */
export interface ReviseProposalProductRequest {
  /**
   * The unique identifier of the proposal
   * Teklifin benzersiz tanımlayıcısı
   */
  readonly proposalId: string;

  /**
   * The unique identifier of the product to revise
   * Revize edilecek ürünün benzersiz tanımlayıcısı
   */
  readonly proposalProductId: string;

  /**
   * The optional guarantee group identifier to apply
   * Uygulanacak isteğe bağlı garanti grubu tanımlayıcısı
   */
  readonly guaranteeGroupId?: string | null;

  /**
   * The updated coverage configuration, or null to keep existing coverage
   * Güncellenmiş teminat konfigürasyonu veya mevcut teminatı korumak için null
   */
  readonly coverage?: Coverage | null;
}

/**
 * Fetch Proposal Product Document Request
 *
 * Request to fetch a specific proposal product document.
 *
 * Belirli bir teklif ürün belgesini alma talebi.
 */
export interface FetchProposalProductDocumentRequest {
  /**
   * The unique identifier of the proposal
   * Teklifin benzersiz tanımlayıcısı
   */
  readonly proposalId: string;

  /**
   * The unique identifier of the product within the proposal
   * Teklif içindeki ürünün benzersiz tanımlayıcısı
   */
  readonly proposalProductId: string;

  /**
   * Optional document language code (e.g. "tr", "en") for branches that issue multilingual documents
   * Çok dilli belge sunan branşlar için isteğe bağlı belge dil kodu (örn. "tr", "en")
   */
  readonly language?: string | null;
}

/**
 * Fetch Proposal Information Form Document Request
 *
 * Request to fetch the information form document for a proposal.
 *
 * Bir teklif için bilgi formu belgesini alma talebi.
 */
export interface FetchProposalInformationFormDocumentRequest {
  /**
   * The unique identifier of the proposal
   * Teklifin benzersiz tanımlayıcısı
   */
  readonly proposalId: string;

  /**
   * The unique identifier of the product within the proposal
   * Teklif içindeki ürünün benzersiz tanımlayıcısı
   */
  readonly proposalProductId: string;

  /**
   * Optional document language code (e.g. "tr", "en") for branches that issue multilingual documents
   * Çok dilli belge sunan branşlar için isteğe bağlı belge dil kodu (örn. "tr", "en")
   */
  readonly language?: string | null;
}

/**
 * Send Proposal Product Document Request
 *
 * Request to send a specific proposal product document to a customer via communication channels.
 *
 * Müşteriye iletişim kanalları aracılığıyla belirli bir teklif ürün belgesi gönderme talebi.
 */
export interface SendProposalProductDocumentRequest {
  /**
   * Unique identifier of the insurance proposal
   * Sigorta teklifinin benzersiz tanımlayıcısı
   */
  readonly proposalId: string;

  /**
   * Unique identifier of the specific product within the proposal
   * Teklif içindeki belirli ürünün benzersiz tanımlayıcısı
   */
  readonly proposalProductId: string;

  /**
   * Customer identifier for document delivery
   * Belge teslimatı için müşteri tanımlayıcısı
   */
  readonly customerId: string;

  /**
   * Communication method and details for document delivery
   * Belge teslimatı için iletişim yöntemi ve detayları
   */
  readonly communication: Communication;
}

/**
 * Communication Method Base
 *
 * Abstract base class defining the contract for different communication methods.
 *
 * Farklı iletişim yöntemleri için sözleşmeyi tanımlayan soyut temel sınıf.
 */
/**
 * Union type for all communication methods
 * Tüm iletişim yöntemleri için birleşim türü
 */
export type Communication =
  | {
      readonly type: 'email';
      readonly email: string;
    }
  | {
      readonly type: 'sms';
      readonly phoneNumber: CustomerPhoneNumber;
    };

/**
 * Send Proposal Information Form Document Request
 *
 * Request to send the information form document to a customer.
 *
 * Müşteriye bilgi formu belgesini gönderme talebi.
 */
export interface SendProposalInformationFormDocumentRequest {
  /**
   * Unique identifier of the insurance proposal
   * Sigorta teklifinin benzersiz tanımlayıcısı
   */
  readonly proposalId: string;

  /**
   * Unique identifier of the specific product within the proposal
   * Teklif içindeki belirli ürünün benzersiz tanımlayıcısı
   */
  readonly proposalProductId: string;

  /**
   * Customer identifier for document delivery
   * Belge teslimatı için müşteri tanımlayıcısı
   */
  readonly customerId: string;

  /**
   * Communication method and details for document delivery
   * Belge teslimatı için iletişim yöntemi ve detayları
   */
  readonly communication: Communication;
}

/**
 * Generate Compare Proposal Products PDF Request
 *
 * Request to generate a comparison PDF document for multiple proposal products.
 *
 * Birden fazla teklif ürünü için karşılaştırma PDF belgesi oluşturma talebi.
 */
export interface GenerateCompareProposalProductsPdfRequest {
  /**
   * Unique identifier of the insurance proposal
   * Sigorta teklifinin benzersiz tanımlayıcısı
   */
  readonly proposalId: string;

  /**
   * Array of product identifiers to include in the comparison
   * Karşılaştırmaya dahil edilecek ürün tanımlayıcıları dizisi
   */
  readonly proposalProductIds: readonly string[];

  /**
   * Array of coverage field names to exclude from the comparison document
   * Karşılaştırma belgesinden hariç tutulacak teminat alan adları dizisi
   */
  readonly excludedCoverageFields: readonly string[];
}

/**
 * Send Compare Proposal Products PDF Request
 *
 * Request to send a comparison PDF document of multiple proposal products to a customer.
 *
 * Müşteriye birden fazla teklif ürününün karşılaştırma PDF belgesini gönderme talebi.
 */
export interface SendCompareProposalProductsPdfRequest {
  /**
   * Unique identifier of the insurance proposal
   * Sigorta teklifinin benzersiz tanımlayıcısı
   */
  readonly proposalId: string;

  /**
   * Array of product identifiers to include in the comparison
   * Karşılaştırmaya dahil edilecek ürün tanımlayıcıları dizisi
   */
  readonly proposalProductIds: readonly string[];

  /**
   * Array of coverage field names to exclude from the comparison document
   * Karşılaştırma belgesinden hariç tutulacak teminat alan adları dizisi
   */
  readonly excludedCoverageFields: readonly string[];

  /**
   * Customer identifier for document delivery
   * Belge teslimatı için müşteri tanımlayıcısı
   */
  readonly customerId: string;

  /**
   * Communication method and details for document delivery
   * Belge teslimatı için iletişim yöntemi ve detayları
   */
  readonly communication: SendCompareProposalCommunication;
}

/**
 * Send Compare Proposal Communication Method Base
 *
 * Abstract base class defining the contract for different communication methods for comparison documents.
 *
 * Karşılaştırma belgeleri için farklı iletişim yöntemleri için sözleşmeyi tanımlayan soyut temel sınıf.
 */
/**
 * Union type for all compare proposal communication methods
 * Tüm karşılaştırma teklifi iletişim yöntemleri için birleşim türü
 */
export type SendCompareProposalCommunication =
  | {
      readonly type: 'email';
      readonly email: string;
    }
  | {
      readonly type: 'sms';
      readonly phoneNumber: CustomerPhoneNumber;
    };

/**
 * Set Proposal Representative Request
 *
 * Request to assign or change the representative agent for an insurance proposal.
 *
 * Bir sigorta teklifi için temsilci acente atama veya değiştirme talebi.
 */
export interface SetProposalRepresentativeRequest {
  /**
   * The unique identifier of the proposal
   * Teklifin benzersiz tanımlayıcısı
   */
  readonly proposalId: string;

  /**
   * The user ID of the agent to assign as representative, or null to remove assignment
   * Temsilci olarak atanacak acentenin kullanıcı ID'si veya atamayı kaldırmak için null
   */
  readonly representativeAgentUserId?: string | null;
}

/**
 * Retry Failed Proposal Product Request
 *
 * Request to retry processing of a failed insurance product within a proposal.
 *
 * Bir teklif içindeki başarısız sigorta ürününün işlenmesini yeniden deneme talebi.
 */
export interface RetryFailedProposalProductRequest {
  /**
   * The unique identifier of the proposal
   * Teklifin benzersiz tanımlayıcısı
   */
  readonly proposalId: string;

  /**
   * The unique identifier of the failed product to retry
   * Yeniden denenecek başarısız ürünün benzersiz tanımlayıcısı
   */
  readonly proposalProductId: string;
}

/**
 * Add Manual Product Request
 *
 * Request to attach a manually-quoted insurance product to an existing proposal,
 * optionally with an agent-uploaded proposal PDF (sent as a multipart file).
 *
 * Mevcut bir teklife manuel fiyatlanmış sigorta ürünü ekleme talebi;
 * isteğe bağlı olarak acente tarafından yüklenen teklif PDF'i ile (multipart dosya olarak gönderilir).
 */
export interface AddManualProductRequest {
  /**
   * The unique identifier of the proposal to attach the product to
   * Ürünün ekleneceği teklifin benzersiz tanımlayıcısı
   */
  readonly proposalId: string;

  /**
   * Identifier of the insurance company providing the manual quote
   * Manuel teklifi sunan sigorta şirketinin tanımlayıcısı
   */
  readonly insuranceCompanyId: number;

  /**
   * Identifier of the insurance product the manual quote belongs to
   * Manuel teklifin ait olduğu sigorta ürününün tanımlayıcısı
   */
  readonly insuranceProductId: number;

  /**
   * Customer-paid total premium of the manual quote
   * Manuel teklifin müşteri tarafından ödenen toplam primi
   */
  readonly grossPremium: number;

  /**
   * Insurance company's own proposal reference for the manual quote
   * Manuel teklif için sigorta şirketinin kendi teklif referansı
   */
  readonly insuranceCompanyProposalNumber: string;
}

// ============================================================================
// RESPONSE TYPES
// ============================================================================

/**
 * Create Proposal Response
 *
 * Response returned after successfully creating a new insurance proposal.
 *
 * Yeni bir sigorta teklifini başarıyla oluşturduktan sonra döndürülen yanıt.
 */
export interface CreateProposalResult {
  /**
   * Unique identifier of the newly created insurance proposal
   * Yeni oluşturulan sigorta teklifinin benzersiz tanımlayıcısı
   */
  readonly proposalId: string;
}

/**
 * Get Proposal By ID Response
 *
 * Response for retrieving detailed information about a specific insurance proposal by its ID.
 *
 * Belirli bir sigorta teklifinin ID'sine göre detaylı bilgilerini alma yanıtı.
 */
export interface GetProposalByIdResult {
  /**
   * Unique identifier of the insurance proposal
   * Sigorta teklifinin benzersiz tanımlayıcısı
   */
  readonly proposalId: string;

  /**
   * Insurance product branch that this proposal belongs to
   * Bu teklifin ait olduğu sigorta ürün dalı
   */
  readonly productBranch: ProductBranch;

  /**
   * Total number of insurance products included in this proposal
   * Bu teklifte yer alan toplam sigorta ürün sayısı
   */
  readonly totalProductsCount: number;

  /**
   * Number of insurance products that successfully generated quotes
   * Başarıyla teklif üreten sigorta ürün sayısı
   */
  readonly succeedProductsCount: number;

  /**
   * Reference to the agent user who created this proposal
   * Bu teklifi oluşturan acente kullanıcısına referans
   */
  readonly agentUserCreatedBy: UserReference;

  /**
   * Reference to the representative handling this proposal, if any
   * Varsa, bu teklifi işleyen temsilciye referans
   */
  readonly representedBy?: UserReference | null;

  /**
   * Identifier of the agent branch this proposal is scoped to, if any
   * Varsa, bu teklifin bağlı olduğu acente şubesinin tanımlayıcısı
   */
  readonly agentBranchId?: string | null;

  /**
   * Timestamp when this proposal was created
   * Bu teklifin oluşturulduğu zaman damgası
   */
  readonly createdAt: string;

  /**
   * Current state of the proposal in the processing workflow
   * İşleme iş akışındaki teklifin mevcut durumu
   */
  readonly state: ProposalState;

  /**
   * Sales channel through which this proposal was created
   * Bu teklifin oluşturulduğu satış kanalı
   */
  readonly channel: Channel;

  /**
   * Lowest premium amount among all successful product quotes
   * Tüm başarılı ürün teklifleri arasındaki en düşük prim tutarı
   */
  readonly lowestPremium?: number | null;

  /**
   * Customer ID of the insurance policy holder/payer
   * Sigorta poliçe sahibi/ödeyicisinin müşteri ID'si
   */
  readonly insurerCustomerId: string;

  /**
   * Customer ID of the person/entity being insured
   * Sigortalanan kişi/kuruluşun müşteri ID'si
   */
  readonly insuredCustomerId: string;

  /**
   * Highest premium amount among all successful product quotes
   * Tüm başarılı ürün teklifleri arasındaki en yüksek prim tutarı
   */
  readonly highestPremium?: number | null;

  /**
   * Initial coverage configuration specified when creating the proposal
   * Teklif oluşturulurken belirtilen başlangıç teminat konfigürasyonu
   */
  readonly initialCoverage?: Coverage | null;

  /**
   * Collection of insurance products and their quotes from various companies
   * Çeşitli şirketlerden sigorta ürünleri ve tekliflerinin koleksiyonu
   */
  readonly products: readonly {
    /**
     * Unique identifier for this product quote
     * Bu ürün teklifinin benzersiz tanımlayıcısı
     */
    readonly id: string;

    /**
     * Identifier of the insurance company providing this quote
     * Bu teklifi sunan sigorta şirketinin tanımlayıcısı
     */
    readonly insuranceCompanyId: number;

    /**
     * Identifier of the specific insurance product
     * Belirli sigorta ürününün tanımlayıcısı
     */
    readonly productId: number;

    /**
     * Premium calculations for different payment installments
     * Farklı ödeme taksitleri için prim hesaplamaları
     */
    readonly premiums: readonly {
      /**
       * The installment number for this premium calculation
       * Bu prim hesaplaması için taksit numarası
       */
      readonly installmentNumber: number;

      /**
       * Net premium amount before taxes and fees
       * Vergi ve ücretler öncesi net prim tutarı
       */
      readonly netPremium: number;

      /**
       * Total premium amount including all taxes and fees
       * Tüm vergi ve ücretler dahil toplam prim tutarı
       */
      readonly grossPremium: number;

      /**
       * Commission amount for the agent or intermediary
       * Acente veya aracı için komisyon tutarı
       */
      readonly commission: number;

      /**
       * Exchange rate used for currency conversion if applicable
       * Uygulanabilirse döviz kuru dönüştürme için kullanılan kur
       */
      readonly exchangeRate: number;

      /**
       * Currency in which this premium is calculated
       * Bu primin hesaplandığı para birimi
       */
      readonly currency: Currency;

      /**
       * Insurance company's internal proposal or quote number
       * Sigorta şirketinin dahili teklif veya fiyat teklifi numarası
       */
      readonly insuranceCompanyProposalNumber?: string | null;
    }[];

    /**
     * Current processing state of this product quote
     * Bu ürün teklifinin mevcut işleme durumu
     */
    readonly state: ProposalProductState;

    /**
     * Indicates if this product requires manual investigation by the insurance company
     * Bu ürünün sigorta şirketi tarafından manuel inceleme gerektirip gerektirmediğini gösterir
     */
    readonly needsInvestigationByCompany: boolean;

    /**
     * Indicates if a vocational discount is applied to this quote
     * Bu teklife mesleki indirim uygulanıp uygulanmadığını gösterir
     */
    readonly hasVocationalDiscount: boolean;

    /**
     * Indicates if an undamaged/no-claims discount is applied
     * Hasarsızlık/talepsizlik indiriminin uygulanıp uygulanmadığını gösterir
     */
    readonly hasUndamagedDiscount: boolean;

    /**
     * No-claims discount rate as a decimal fraction, when one is applied
     * Uygulandığında ondalık oran olarak hasarsızlık indirim oranı
     */
    readonly hasUndamagedDiscountRate?: number | null;

    /**
     * Indicates if this product quote has been revised
     * Bu ürün teklifinin revize edilip edilmediğini gösterir
     */
    readonly revised: boolean;

    /**
     * Indicates if this product was added manually by the agent rather than quoted automatically
     * Bu ürünün otomatik fiyatlandırma yerine acente tarafından manuel eklenip eklenmediğini gösterir
     */
    readonly isManual: boolean;

    /**
     * Storage URL of the agent-uploaded PDF for manual products, when one was attached
     * Manuel ürünler için acentenin yüklediği PDF'in depolama URL'si (eklendiyse)
     */
    readonly manualPdfUrl?: string | null;

    /**
     * Policy identifier if this product has been purchased
     * Bu ürün satın alınmışsa poliçe tanımlayıcısı
     */
    readonly policyId?: string | null;

    /**
     * Error message if the product quote failed
     * Ürün teklifi başarısız olursa hata mesajı
     */
    readonly errorMessage?: string | null;

    /**
     * Coverage as provided by the insurance service provider
     * Sigorta hizmet sağlayıcısı tarafından sağlanan teminat
     */
    readonly insuranceServiceProviderCoverage?: Coverage | null;

    /**
     * Coverage configuration used for PDF document generation
     * PDF belge oluşturma için kullanılan teminat konfigürasyonu
     */
    readonly pdfCoverage?: Coverage | null;

    /**
     * Original coverage requested for this specific product
     * Bu belirli ürün için talep edilen orijinal teminat
     */
    readonly initialCoverage?: Coverage | null;

    /**
     * Merged coverage view (priority: PDF > service provider > initial) — what the UI displays
     * Birleştirilmiş teminat görünümü (öncelik: PDF > servis sağlayıcı > başlangıç) — UI'da gösterilen
     */
    readonly optimalCoverage?: Coverage | null;

    /**
     * Coverages that came differently in the insurer's quote document than asked, or could not be verified from it;
     * null when the agency's coverage check setting is off or the product is manual
     * Sigorta şirketinin teklif belgesinde istenenden farklı gelen veya belgeden doğrulanamayan teminatlar;
     * acentenin teminat kontrolü ayarı kapalıysa veya ürün manuelse null
     */
    readonly coverageCheck?: CoverageCheck | null;

    /**
     * Name of the insurance company providing this quote
     * Bu teklifi sunan sigorta şirketinin adı
     */
    readonly insuranceCompanyName: string;

    /**
     * Logo URL or identifier for the insurance company
     * Sigorta şirketi için logo URL'si veya tanımlayıcısı
     */
    readonly insuranceCompanyLogo?: string | null;

    /**
     * Name of the insurance product
     * Sigorta ürününün adı
     */
    readonly productName: string;

    /**
     * Type/category of the insurance product
     * Sigorta ürününün türü/kategorisi
     */
    readonly productType: InsuranceProductType;

    /**
     * Whether the product is sold for one vehicle make only (branded kasko), as the catalogue says
     * Ürünün yalnızca tek bir araç markası için satılıp satılmadığı (markalı kasko), kataloğa göre
     */
    readonly productBranded: boolean;

    /**
     * Identifier of the coverage group this product belongs to
     * Bu ürünün ait olduğu teminat grubunun tanımlayıcısı
     */
    readonly coverageGroupId?: string | null;

    /**
     * Name of the coverage group this product belongs to
     * Bu ürünün ait olduğu teminat grubunun adı
     */
    readonly coverageGroupName?: string | null;

    /**
     * Payment options supported by this insurance product
     * Bu sigorta ürünü tarafından desteklenen ödeme seçenekleri
     */
    readonly supportedPaymentOptions: readonly PaymentOption[];
  }[];

  /**
   * Snapshot of the customer and asset data at the time of proposal creation
   * Teklif oluşturma anındaki müşteri ve varlık verilerinin anlık görüntüsü
   */
  readonly snapshot: ProposalSnapshot;

  /**
   * Policy coverage start date selected at creation (ISO date), or null for "default to today"
   * Oluşturma sırasında seçilen poliçe başlangıç tarihi (ISO tarih) veya "bugünden itibaren" için null
   */
  readonly policyStartDate?: string | null;

  /**
   * Policy coverage end date (ISO date), when known
   * Bilindiğinde poliçe bitiş tarihi (ISO tarih)
   */
  readonly policyEndDate?: string | null;

  /**
   * Coverage groups the proposal was created with (snapshot of name + coverage table at creation time)
   * Teklifin oluşturulduğu teminat grupları (oluşturma anındaki ad + teminat tablosu anlık görüntüsü)
   */
  readonly coverageGroups: readonly {
    /**
     * Unique identifier for this coverage group
     * Bu teminat grubunun benzersiz tanımlayıcısı
     */
    readonly id: string;

    /**
     * Coverage table as applied to this proposal
     * Bu teklife uygulanan teminat tablosu
     */
    readonly coverageTable: CoverageTable;

    /**
     * Display name for this coverage group
     * Bu teminat grubunun görüntüleme adı
     */
    readonly name: string;

    /**
     * Optional descriptive note for this coverage group
     * Bu teminat grubu için isteğe bağlı açıklayıcı not
     */
    readonly description?: string | null;
  }[];
}

/**
 * Get Proposal Product Premium Detail Response
 *
 * Detailed premium information for a specific insurance product within a proposal.
 *
 * Bir teklif içindeki belirli bir sigorta ürünü için detaylı prim bilgileri.
 */
export interface GetProposalProductPremiumDetailResult {
  /**
   * Unique identifier of the insurance proposal
   * Sigorta teklifinin benzersiz tanımlayıcısı
   */
  readonly proposalId: string;

  /**
   * Unique identifier of the specific product within the proposal
   * Teklif içindeki belirli ürünün benzersiz tanımlayıcısı
   */
  readonly proposalProductId: string;

  /**
   * Customer ID of the policy holder who will pay the premiums
   * Primleri ödeyecek poliçe sahibinin müşteri ID'si
   */
  readonly insurerCustomerId: string;

  /**
   * Customer ID of the person/entity being insured
   * Sigortalanan kişi/kuruluşun müşteri ID'si
   */
  readonly insuredCustomerId: string;

  /**
   * The installment number for this premium calculation
   * Bu prim hesaplaması için taksit numarası
   */
  readonly installmentNumber: number;

  /**
   * Internal identifier used by the insurance services system
   * Sigorta hizmetleri sistemi tarafından kullanılan dahili tanımlayıcı
   */
  readonly insuranceServicesProposalId: string;

  /**
   * Internal identifier for the premium calculation in insurance services
   * Sigorta hizmetlerinde prim hesaplaması için dahili tanımlayıcı
   */
  readonly insuranceServicesPremiumId: string;

  /**
   * Insurance company's internal proposal or quote number
   * Sigorta şirketinin dahili teklif veya fiyat teklifi numarası
   */
  readonly insuranceCompanyProposalNumber?: string | null;
}

/**
 * Purchase Proposal Product Sync Response
 *
 * Response for synchronous purchase of an insurance product from a proposal.
 *
 * Bir tekliften sigorta ürününün senkron satın alınması için yanıt.
 */
export interface PurchaseProposalProductSyncResult {
  /**
   * The unique identifier of the newly created insurance policy
   * Yeni oluşturulan sigorta poliçesinin benzersiz tanımlayıcısı
   */
  readonly policyId: string;
}

/**
 * Purchase Proposal Product Async Response
 *
 * Response for asynchronous purchase of an insurance product from a proposal.
 *
 * Bir tekliften sigorta ürününün asenkron satın alınması için yanıt.
 */
export interface PurchaseProposalProductAsyncResult {
  /**
   * URL where the customer should be redirected to complete the purchase
   * Müşterinin satın almayı tamamlamak için yönlendirilmesi gereken URL
   */
  readonly redirectUrl: string;
}

/**
 * Get Proposal Product Coverage Response
 *
 * Response containing coverage details for a specific insurance product within a proposal.
 *
 * Bir teklif içindeki belirli bir sigorta ürünü için teminat detaylarını içeren yanıt.
 */
export interface GetProposalProductCoverageResult {
  /**
   * The complete coverage configuration for the requested insurance product
   * Talep edilen sigorta ürünü için tam teminat konfigürasyonu
   */
  readonly coverage: Coverage;
}

/**
 * Revise Proposal Response
 *
 * Response after successfully revising an existing insurance proposal.
 *
 * Mevcut bir sigorta teklifini başarıyla revize ettikten sonraki yanıt.
 */
export interface ReviseProposalResult {
  /**
   * The unique identifier of the revised proposal
   * Revize edilmiş teklifin benzersiz tanımlayıcısı
   */
  readonly proposalId: string;
}

/**
 * Fetch Proposal Product Document Response
 *
 * Response containing URL for accessing a specific proposal product document.
 *
 * Belirli bir teklif ürün belgesine erişim için URL içeren yanıt.
 */
export interface FetchProposalProductDocumentResult {
  /**
   * The URL to access or download the proposal product document
   * Teklif ürün belgesine erişmek veya indirmek için URL
   */
  readonly url: string;
}

/**
 * Fetch Proposal Information Form Document Response
 *
 * Response containing URL for accessing the proposal information form document.
 *
 * Teklif bilgi formu belgesine erişim için URL içeren yanıt.
 */
export interface FetchProposalInformationFormDocumentResult {
  /**
   * The URL to access or download the proposal information form document
   * Teklif bilgi formu belgesine erişmek veya indirmek için URL
   */
  readonly url: string;
}

/**
 * Generate Compare Proposal Products PDF Result
 *
 * Result of generating a comparison PDF document for multiple proposal products.
 *
 * Birden fazla teklif ürünü için karşılaştırma PDF belgesi oluşturma sonucu.
 */
export interface GenerateCompareProposalProductsPdfResult {
  /**
   * The URL to access or download the generated comparison PDF document
   * Oluşturulan karşılaştırma PDF belgesine erişmek veya indirmek için URL
   */
  readonly url: string;
}

// ============================================================================
// BRANCH ASSIGNMENT TYPES
// ============================================================================

/**
 * Request to set proposal branch
 */
export interface SetProposalBranchRequest {
  readonly proposalId: string;

  /**
   * The agent branch to assign, or null to remove the current assignment.
   * Wire field name mirrors the backend SetProposalBranchEndpointRequest.AgentBranchId —
   * a differently-named field is silently ignored by the endpoint and clears the branch.
   * Atanacak acente şubesi veya mevcut atamayı kaldırmak için null.
   */
  readonly agentBranchId: string | null;
}

// ============================================================================
// CUSTOMER PROPOSAL DOCUMENT TYPES
// ============================================================================

/**
 * Request to generate customer proposal document PDF
 */
export interface GenerateCustomerProposalDocumentPdfRequest {
  readonly proposalId: string;
  readonly proposalProductIds: readonly string[];
}

/**
 * Response for generated customer proposal document PDF
 */
export interface GenerateCustomerProposalDocumentPdfResult {
  readonly url: string;
}

// ============================================================================
// CONVERSION ANALYTICS TYPES
// ============================================================================

/**
 * Request for proposal conversion trend analytics
 */
export interface GetProposalConversionTrendRequest {
  readonly startDate: string;
  readonly endDate: string;
}

/**
 * Conversion data point
 */
export interface ConversionDataPoint {
  readonly date: string;
  readonly proposalCount: number;
  readonly policyCount: number;
  readonly conversionRate: number;
}

/**
 * Response for proposal conversion trend analytics
 */
export interface GetProposalConversionTrendResult {
  readonly timeSeries: readonly ConversionDataPoint[];
  readonly conversionRate: number;
}
