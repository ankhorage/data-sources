import type { CredentialRef, DataContractValue } from '@ankhorage/contracts/data';

export type OpenApiHttpMethod = 'delete' | 'get' | 'head' | 'options' | 'patch' | 'post' | 'put';

export interface OpenApiServerObject {
  readonly url: string;
  readonly description?: string;
}

export interface OpenApiSchemaObject {
  readonly $ref?: string;
  readonly additionalProperties?: boolean | OpenApiSchemaObject;
  readonly allOf?: readonly OpenApiSchemaObject[];
  readonly anyOf?: readonly OpenApiSchemaObject[];
  readonly const?: DataContractValue;
  readonly default?: DataContractValue;
  readonly description?: string;
  readonly enum?: readonly DataContractValue[];
  readonly format?: string;
  readonly items?: OpenApiSchemaObject;
  readonly nullable?: boolean;
  readonly oneOf?: readonly OpenApiSchemaObject[];
  readonly properties?: Readonly<Record<string, OpenApiSchemaObject>>;
  readonly required?: readonly string[];
  readonly title?: string;
  readonly type?: readonly string[] | string;
}

export interface OpenApiMediaTypeObject {
  readonly schema?: OpenApiSchemaObject;
}

export interface OpenApiRequestBodyObject {
  readonly content?: Readonly<Record<string, OpenApiMediaTypeObject>>;
  readonly description?: string;
  readonly required?: boolean;
}

export interface OpenApiResponseObject {
  readonly content?: Readonly<Record<string, OpenApiMediaTypeObject>>;
  readonly description?: string;
}

export interface OpenApiParameterObject {
  readonly in: string;
  readonly name: string;
  readonly description?: string;
  readonly required?: boolean;
  readonly schema?: OpenApiSchemaObject;
}

export interface OpenApiOperationObject {
  readonly deprecated?: boolean;
  readonly description?: string;
  readonly operationId?: string;
  readonly parameters?: readonly OpenApiParameterObject[];
  readonly requestBody?: OpenApiRequestBodyObject;
  readonly responses?: Readonly<Record<string, OpenApiResponseObject>>;
  readonly summary?: string;
}

export type OpenApiPathItemObject = Partial<Record<OpenApiHttpMethod, OpenApiOperationObject>> & {
  readonly parameters?: readonly OpenApiParameterObject[];
};

export interface OpenApiComponentsObject {
  readonly schemas?: Readonly<Record<string, OpenApiSchemaObject>>;
  readonly securitySchemes?: Readonly<Record<string, DataContractValue>>;
}

export interface OpenApiDocumentObject {
  readonly components?: OpenApiComponentsObject;
  readonly info?: {
    readonly description?: string;
    readonly title?: string;
    readonly version?: string;
  };
  readonly openapi?: string;
  readonly paths?: Readonly<Record<string, OpenApiPathItemObject>>;
  readonly servers?: readonly OpenApiServerObject[];
}

export interface OpenApiImportInput {
  readonly document: OpenApiDocumentObject;
  readonly id: string;
  readonly baseUrl?: string;
  readonly credential?: CredentialRef;
  readonly description?: string;
  readonly documentId?: string;
  readonly documentUrl?: string;
  readonly metadata?: DataContractValue;
  readonly name?: string;
}
