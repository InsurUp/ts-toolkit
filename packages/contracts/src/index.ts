/**
 * @fileoverview Contract Types Index - Main export file for all contract types
 * @description Re-exports all request/response types
 */

export * from './common.js';
export * from './common.date.js';
export * from './customers.js';
export * from './vehicles.js';
export * from './policies.js';
export * from './policy-transfers.js';
export * from './properties.js';
export * from './cases.js';
export * from './agents.js';
export * from './agentBranches.js';
export * from './files.js';
export * from './languages.js';
export * from './me.js';
export * from './templates.js';
export * from './webhooks.js';
export * from './plugins.js';
export * from './oauthClients.js';
export * from './coverage.js';
export * from './insurance.js';
export * from './travel.js';
export * from './proposals.js';
export * from './proposal-events.js';
export * from './maintenance.js';
export * from './customerAuth.js';
export * from './contactForm.js';
export * from './b2c.js';

// Meta types (hand-written)
export type {
  FieldMeta,
  ModelMeta,
  StringFieldMeta,
  NumberFieldMeta,
  BooleanFieldMeta,
  DateTimeFieldMeta,
  DateOnlyFieldMeta,
  EnumFieldMeta,
  FilterOperator,
  SearchOperator,
} from './meta-types.js';

// GraphQL types
export * from './graphql/index.js';

// Admin panel types
export * from './admin/index.js';

// Note: Additional contract modules will be added as they are implemented
// This file will be expanded with more exports as we port more contract types
