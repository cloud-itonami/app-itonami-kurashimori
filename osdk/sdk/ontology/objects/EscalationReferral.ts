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

export namespace EscalationReferral {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isAcknowledged'
    | 'reasonCode'
    | 'referralDate'
    | 'referralId'
    | 'referralTarget'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly sessionReferrals: ComplaintSession.ObjectSet;
  }

  export interface Props {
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
     *   display name: 'IsAcknowledged'
     */
    readonly isAcknowledged: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ReasonCode'
     */
    readonly reasonCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ReferralDate'
     */
    readonly referralDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ReferralId'
     */
    readonly referralId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ReferralTarget'
     */
    readonly referralTarget: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<EscalationReferral, EscalationReferral.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof EscalationReferral.Props = keyof EscalationReferral.Props,
  > = $Osdk.Instance<EscalationReferral, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof EscalationReferral.Props = keyof EscalationReferral.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface EscalationReferral extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'EscalationReferral';
  primaryKeyApiName: 'referralId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: EscalationReferral.ObjectSet;
    props: EscalationReferral.Props;
    linksType: EscalationReferral.Links;
    strictProps: EscalationReferral.StrictProps;
    requiredProps: 'referralId';
    apiName: 'EscalationReferral';
    description: 'A referral record routing a stalled self-help matter to the 消費生活センター, 消費者ホットライン 188, or a designated ADR organization.';
    displayName: 'エスカレーション紹介';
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
      sessionReferrals: $ObjectMetadata.Link<ComplaintSession, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'referralId';
    primaryKeyType: 'string';
    properties: {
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
       *   display name: 'IsAcknowledged'
       */
      isAcknowledged: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ReasonCode'
       */
      reasonCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ReferralDate'
       */
      referralDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ReferralId'
       */
      referralId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ReferralTarget'
       */
      referralTarget: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.EscalationReferral';
    status: 'ACTIVE';
    titleProperty: 'referralId';
    type: 'object';
    visibility: undefined;
  };
}

export const EscalationReferral = {
  type: 'object',
  apiName: 'EscalationReferral',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'referralId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.EscalationReferral',
  },
} satisfies EscalationReferral & { internalDoNotUseMetadata: { rid: string } } as EscalationReferral;
