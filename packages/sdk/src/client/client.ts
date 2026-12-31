/**
 * @fileoverview Default InsurUp Client - Main SDK client implementation
 * @description Main SDK client implementation
 */

import { HttpTransport } from './http.js';
import { GraphQLTransport } from './graphql.js';
import { SignalRTransport } from './signalr.js';
import type { ContextUserType, InsurUpClientOptions, TokenProvider } from '../core/options.js';

// Import specialized clients
import { InsurUpAgentClient } from '../clients/agent.js';
import { InsurUpAgentBranchClient } from '../clients/agentBranch.js';
import { InsurUpAgentRoleClient } from '../clients/agentRole.js';
import { InsurUpAgentSetupClient } from '../clients/agentSetup.js';
import { InsurUpAgentUserClient } from '../clients/agentUser.js';
import { InsurUpCustomerClient } from '../clients/customer.js';
import { InsurUpVehicleClient } from '../clients/vehicle.js';
import { InsurUpPropertyClient } from '../clients/property.js';
import { InsurUpPolicyClient } from '../clients/policy.js';
import { InsurUpCaseClient } from '../clients/case.js';
import { InsurUpWebhookClient } from '../clients/webhook.js';
import { InsurUpPluginClient } from '../clients/plugin.js';
import { InsurUpCoverageClient } from '../clients/coverage.js';
import { InsurUpInsuranceClient } from '../clients/insurance.js';
import { InsurUpProposalClient } from '../clients/proposal.js';
import { InsurUpFileClient } from '../clients/file.js';
import { InsurUpLanguageClient } from '../clients/language.js';
import { InsurUpTemplateClient } from '../clients/template.js';
import { InsurUpOAuthClientClient } from '../clients/oauthClient.js';
import { InsurUpMeClient } from '../clients/me.js';
import { InsurUpSystemClient } from '../clients/system.js';
import { InsurUpCustomerAuthClient } from '../clients/customerAuth.js';
import { InsurUpContactFormClient } from '../clients/contactForm.js';
import { InsurUpB2CClient } from '../clients/b2c.js';
import { InsurUpAdminClient } from '../clients/admin.js';

/**
 * Main unified client providing comprehensive access to all InsurUp platform operations.
 * Aggregates specialized client interfaces for authentication, agent management, customer operations,
 * vehicle and property insurance, coverage management, and policy administration.
 */
export class DefaultInsurUpClient<TContext = void> {
  private readonly http: HttpTransport;
  private readonly graphql: GraphQLTransport;
  private readonly signalR: SignalRTransport;

  /**
   * Agent Management Client
   *
   * Provides agent management operations for handling agent profiles, insurance company connections,
   * and business relationships within the insurance ecosystem.
   */
  public readonly agents: InsurUpAgentClient;

  /**
   * Agent Branch Management Client
   *
   * Provides branch management operations for insurance agents, enabling the creation and administration
   * of organizational branches within agency structures.
   */
  public readonly agentBranches: InsurUpAgentBranchClient;

  /**
   * Agent Role Management Client
   *
   * Provides role management operations for insurance agents, enabling the creation and administration
   * of role-based access control within agency hierarchies and permission structures.
   */
  public readonly agentRoles: InsurUpAgentRoleClient;

  /**
   * Agent Setup Client
   *
   * Provides agent onboarding and setup operations for new insurance agents joining the InsurUp platform,
   * facilitating the complete registration and configuration process required for business operations.
   */
  public readonly agentSetup: InsurUpAgentSetupClient;

  /**
   * Agent User Management Client
   *
   * Provides comprehensive user management operations for insurance agency staff, enabling agencies to manage
   * their team members, permissions, and access control within the InsurUp platform ecosystem.
   */
  public readonly agentUsers: InsurUpAgentUserClient;

  /**
   * Customer Management Client
   *
   * Provides comprehensive customer management operations for handling customer profiles, contact information,
   * health data, communication flows, and external customer data integration.
   */
  public readonly customers: InsurUpCustomerClient;

  /**
   * Vehicle Management Client
   *
   * Provides comprehensive vehicle management operations for handling customer vehicles, vehicle data lookups,
   * brand and model queries, and vehicle-based insurance operations within the automotive insurance ecosystem.
   */
  public readonly vehicles: InsurUpVehicleClient;

  /**
   * Property Management Client
   *
   * Provides comprehensive property management operations for handling customer properties, Turkish address hierarchy queries,
   * DASK earthquake insurance lookups, and property-based insurance operations within the real estate insurance ecosystem.
   */
  public readonly properties: InsurUpPropertyClient;

  /**
   * Policy Management Client
   *
   * Provides comprehensive policy management operations for handling insurance policies, policy documents,
   * representative assignments, and policy administration.
   */
  public readonly policies: InsurUpPolicyClient;

  /**
   * Case Management Client
   *
   * Provides comprehensive case management operations for handling customer service requests, claims processing,
   * sales opportunities, and complaint resolution within the insurance workflow.
   */
  public readonly cases: InsurUpCaseClient;

  /**
   * Webhook Management Client
   *
   * Provides comprehensive webhook management operations for configuring event notifications, monitoring delivery status,
   * and managing external system integrations within the InsurUp platform ecosystem.
   */
  public readonly webhooks: InsurUpWebhookClient;

  /**
   * Plugin Management Client
   *
   * Provides server-side plugin management operations for installing and upgrading plugin bundles,
   * selecting the active version, toggling enablement, configuring per-agent settings, and inspecting
   * invocation logs within the InsurUp platform ecosystem.
   */
  public readonly plugins: InsurUpPluginClient;

  /**
   * Coverage Management Client
   *
   * Provides coverage management operations for configuring insurance product coverages, managing coverage groups,
   * and retrieving available coverage options for different insurance branches within the InsurUp platform.
   */
  public readonly coverage: InsurUpCoverageClient;

  /**
   * Insurance Industry Data Client
   *
   * Provides comprehensive insurance industry data access for retrieving insurance companies, products, resource keys,
   * release notes, and financial institution information essential for platform operations and integrations.
   */
  public readonly insurance: InsurUpInsuranceClient;

  /**
   * Proposal Management Client
   *
   * Provides comprehensive proposal management operations for creating insurance proposals, managing proposal lifecycle,
   * document generation, product purchasing, and comparison tools within the insurance sales process.
   */
  public readonly proposals: InsurUpProposalClient;

  /**
   * File Management Client
   *
   * Provides file management operations for the InsurUp platform, enabling agents to upload and manage files
   * within the insurance ecosystem.
   */
  public readonly files: InsurUpFileClient;

  /**
   * Language Management Client
   *
   * Provides language and localization operations for retrieving available languages in the InsurUp platform.
   * Essential for multi-language support and internationalization features.
   */
  public readonly languages: InsurUpLanguageClient;

  /**
   * Template Management Client
   *
   * Provides template management operations for the InsurUp platform, enabling agents to retrieve and update
   * document templates, email templates, and other content templates used in insurance workflows.
   */
  public readonly templates: InsurUpTemplateClient;

  /**
   * OAuth Client Management Client
   *
   * Provides OAuth client management operations for listing, retrieving, creating, updating, and
   * deleting OAuth clients registered for the current agent, enabling automated management of
   * redirect URIs and other client configuration within the InsurUp platform.
   */
  public readonly oauthClients: InsurUpOAuthClientClient;

  public readonly me: InsurUpMeClient;

  /**
   * System Client
   *
   * Reads the platform's own state without a token, such as its maintenance, for a banner or a closed screen.
   */
  public readonly system: InsurUpSystemClient;

  /**
   * Customer Auth Client
   *
   * Signs an agency's customers in with an identity number and an SMS code. Agency staff and OAuth clients sign in
   * with `createInsurUpAuth` instead.
   */
  public readonly customerAuth: InsurUpCustomerAuthClient;

  /**
   * Contact Form Client
   *
   * Sends a website visitor's message to an agency, without a token.
   */
  public readonly contactForm: InsurUpContactFormClient;

  /**
   * B2C Client
   *
   * Reads the settings of an agency's website by its domain, without a token.
   */
  public readonly b2c: InsurUpB2CClient;

  /**
   * Admin Panel Client
   *
   * Provides every admin panel operation, grouped by area (users, roles, agencies and billing, catalog,
   * content, observability, alerts and insights). Needs an admin panel user's token; create the client with
   * `userType: UserType.AdminPanel`.
   */
  public readonly admin: InsurUpAdminClient;

  public readonly options: InsurUpClientOptions<TContext>;

  constructor(options?: InsurUpClientOptions<TContext>) {
    // When an `auth` handle is supplied without an explicit tokenProvider, bind
    // its token provider to `authContext` so HTTP and SignalR inject (and
    // refresh) tokens for this client's session. The resulting provider is
    // context-free, so the transports never need to know about `TContext`.
    const { auth, authContext, ...rest } = options ?? {};
    const tokenProvider: TokenProvider | undefined =
      rest.tokenProvider ?? (auth ? () => auth.tokenProvider(authContext) : undefined);

    const transportOptions: InsurUpClientOptions = { ...rest, tokenProvider };

    this.http = new HttpTransport(transportOptions);
    this.graphql = new GraphQLTransport(this.http);
    this.options = options ?? {};
    this.signalR = new SignalRTransport({
      hubsBaseUrl: transportOptions.hubsBaseUrl ?? deriveHubsBaseUrl(transportOptions.baseUrl),
      tokenProvider,
      logLevel: transportOptions.signalRLogLevel,
    });

    // Initialize all specialized clients
    this.agents = new InsurUpAgentClient(this.http);
    this.agentBranches = new InsurUpAgentBranchClient(this.http);
    this.agentRoles = new InsurUpAgentRoleClient(this.http);
    this.agentSetup = new InsurUpAgentSetupClient(this.http);
    this.agentUsers = new InsurUpAgentUserClient(this.http, this.graphql);
    this.customers = new InsurUpCustomerClient(this.http, this.graphql);
    this.vehicles = new InsurUpVehicleClient(this.http);
    this.properties = new InsurUpPropertyClient(this.http);
    this.policies = new InsurUpPolicyClient(this.http, this.graphql);
    this.cases = new InsurUpCaseClient(this.http, this.graphql);
    this.webhooks = new InsurUpWebhookClient(this.http, this.graphql);
    this.plugins = new InsurUpPluginClient(this.http);
    this.coverage = new InsurUpCoverageClient(this.http);
    this.insurance = new InsurUpInsuranceClient(this.http);
    this.proposals = new InsurUpProposalClient(this.http, this.graphql, this.signalR);
    this.files = new InsurUpFileClient(this.http);
    this.languages = new InsurUpLanguageClient(this.http);
    this.templates = new InsurUpTemplateClient(this.http);
    this.oauthClients = new InsurUpOAuthClientClient(this.http);
    this.me = new InsurUpMeClient(this.http);
    this.system = new InsurUpSystemClient(this.http);
    this.customerAuth = new InsurUpCustomerAuthClient(this.http);
    this.contactForm = new InsurUpContactFormClient(this.http);
    this.b2c = new InsurUpB2CClient(this.http);
    this.admin = new InsurUpAdminClient(this.http);
  }

  /**
   * Sets the agency every following request acts for (`X-Agent-Id`). `null` removes the header.
   *
   * Sonraki isteklerin hangi acente adına yapılacağını belirler (`X-Agent-Id`). `null` başlığı kaldırır.
   */
  setAgentId(agentId: string | null): void {
    this.http.setAgentId(agentId);
  }

  /**
   * Sets the kind of context every following request is made in (`X-User-Type`). `null` removes the header.
   *
   * Sonraki isteklerin hangi tür bağlamda yapılacağını belirler (`X-User-Type`). `null` başlığı kaldırır.
   */
  setUserType(userType: ContextUserType | null): void {
    this.http.setUserType(userType);
  }

  /**
   * Stop any open SignalR connection and drop pending subscribers. Safe to
   * call multiple times. Call this when disposing of the SDK client (e.g. on
   * app teardown or test cleanup).
   */
  async close(): Promise<void> {
    await this.signalR.close();
  }
}

function deriveHubsBaseUrl(baseUrl: string | undefined): string {
  const resolved = baseUrl ?? 'https://api.insurup.com/api/';
  return new URL(resolved).origin;
}
