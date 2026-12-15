import type {
  CredentialRef,
  DataContractValue,
  DataSchema,
  OperationId,
} from '@ankhorage/contracts/data';

export type GraphQlOperationKind = 'mutation' | 'query' | 'subscription';

export interface GraphQlIntrospectionTypeRef {
  readonly kind: string;
  readonly name?: null | string;
  readonly ofType?: GraphQlIntrospectionTypeRef | null;
}

export interface GraphQlIntrospectionInputValue {
  readonly name: string;
  readonly type: GraphQlIntrospectionTypeRef;
  readonly defaultValue?: null | string;
  readonly description?: null | string;
}

export interface GraphQlIntrospectionField {
  readonly name: string;
  readonly type: GraphQlIntrospectionTypeRef;
  readonly args?: null | readonly GraphQlIntrospectionInputValue[];
  readonly description?: null | string;
}

export interface GraphQlIntrospectionEnumValue {
  readonly name: string;
  readonly description?: null | string;
}

export interface GraphQlIntrospectionType {
  readonly kind: string;
  readonly description?: null | string;
  readonly enumValues?: null | readonly GraphQlIntrospectionEnumValue[];
  readonly fields?: null | readonly GraphQlIntrospectionField[];
  readonly inputFields?: null | readonly GraphQlIntrospectionInputValue[];
  readonly name?: null | string;
  readonly possibleTypes?: null | readonly GraphQlIntrospectionTypeRef[];
}

export interface GraphQlIntrospectionSchema {
  readonly mutationType?: null | { readonly name?: null | string };
  readonly queryType?: null | { readonly name?: null | string };
  readonly subscriptionType?: null | { readonly name?: null | string };
  readonly types?: null | readonly GraphQlIntrospectionType[];
}

export interface GraphQlIntrospectionResult {
  readonly __schema?: GraphQlIntrospectionSchema;
}

export interface GraphQlOperationDefinition {
  readonly id: OperationId;
  readonly kind: GraphQlOperationKind;
  readonly description?: string;
  readonly document?: string;
  readonly metadata?: DataContractValue;
  readonly name?: string;
  readonly response?: DataSchema;
  readonly selectionPath?: string;
  readonly variables?: DataSchema;
}

export interface GraphQlApiDefinition {
  readonly endpointUrl: string;
  readonly id: string;
  readonly credential?: CredentialRef;
  readonly description?: string;
  readonly introspection?: GraphQlIntrospectionResult;
  readonly introspectionEnabled?: boolean;
  readonly metadata?: DataContractValue;
  readonly name?: string;
  readonly operations?: readonly GraphQlOperationDefinition[];
  readonly schemaVersion?: string;
}
