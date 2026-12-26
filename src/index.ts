export * from './discovery/index.js';
export { createGeoAdminRestApi } from './features/geodata/createGeoAdminRestApi.js';
export { createGeoAdminWmsApi } from './features/geodata/createGeoAdminWmsApi.js';
export { createZurichHydrometricStationsApi } from './features/geodata/createZurichHydrometricStationsApi.js';
export { mapGeoAdminFeature } from './features/geodata/mapGeoAdminFeature.js';
export { mapZurichHydrometricStation } from './features/geodata/mapZurichHydrometricStation.js';
export { createLindasZefixCompanyDiscoveryRequest } from './features/zefix/createLindasZefixCompanyDiscoveryRequest.js';
export { createLindasZefixOpenDataApi } from './features/zefix/createLindasZefixOpenDataApi.js';
export { createZefixPublicRestApi } from './features/zefix/createZefixPublicRestApi.js';
export {
  mapZefixCompanyResult,
  type ZefixCompanyResult,
  type ZefixCompanyResultCompany,
} from './features/zefix/mapZefixCompanyResult.js';
export {
  mapZefixLegalFormResult,
  type ZefixLegalFormResult,
  type ZefixLegalFormResultLegalForm,
} from './features/zefix/mapZefixLegalFormResult.js';
export { verifyZefixAuthenticationAsync } from './features/zefix/verifyZefixAuthenticationAsync.js';
export * from './flow/index.js';
export * from './graphql/index.js';
export * from './openapi/index.js';
export * from './packageInfo.js';
export * from './rest/index.js';
export * from './test-runner/index.js';
export type * from './types/geodata.js';
export type * from './types/lindasZefix.js';
export type * from './types/zefix.js';
