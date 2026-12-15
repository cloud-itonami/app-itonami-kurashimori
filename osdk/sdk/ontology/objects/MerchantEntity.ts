import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ComplaintSession } from './ComplaintSession.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace MerchantEntity {
  export type PropertyKeys =
    | 'contactPhone'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isRegistered'
    | 'merchantId'
    | 'merchantName'
    | 'registrationDate'
    | 'sessionId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly merchant: $SingleLinkAccessor<ComplaintSession>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ContactPhone'
     */
    readonly contactPhone: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsRegistered'
     */
    readonly isRegistered: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MerchantId'
     */
    readonly merchantId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'MerchantName'
     */
    readonly merchantName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RegistrationDate'
     */
    readonly registrationDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SessionId'
     */
    readonly sessionId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<MerchantEntity, MerchantEntity.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MerchantEntity.Props = keyof MerchantEntity.Props,
  > = $Osdk.Instance<MerchantEntity, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MerchantEntity.Props = keyof MerchantEntity.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface MerchantEntity extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'MerchantEntity';
  primaryKeyApiName: 'merchantId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: MerchantEntity.ObjectSet;
    props: MerchantEntity.Props;
    linksType: MerchantEntity.Links;
    strictProps: MerchantEntity.StrictProps;
    requiredProps: 'merchantId';
    apiName: 'MerchantEntity';
    description: 'A registered merchant or business operator against which a member may file a complaint or cooling-off cancellation.';
    displayName: '事業者に登録';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      merchant: $ObjectMetadata.Link<ComplaintSession, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'merchantId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ContactPhone'
       */
      contactPhone: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsRegistered'
       */
      isRegistered: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MerchantId'
       */
      merchantId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MerchantName'
       */
      merchantName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RegistrationDate'
       */
      registrationDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SessionId'
       */
      sessionId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.MerchantEntity';
    status: 'ACTIVE';
    titleProperty: 'merchantId';
    type: 'object';
    visibility: undefined;
  };
}

export const MerchantEntity = {
  type: 'object',
  apiName: 'MerchantEntity',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'merchantId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.MerchantEntity',
  },
} satisfies MerchantEntity & { internalDoNotUseMetadata: { rid: string } } as MerchantEntity;
