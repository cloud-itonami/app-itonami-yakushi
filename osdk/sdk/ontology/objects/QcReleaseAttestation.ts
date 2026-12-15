import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { FillFinishBatch } from './FillFinishBatch.js';
import type { SettlementIntent } from './SettlementIntent.js';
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

export namespace QcReleaseAttestation {
  export type PropertyKeys =
    | 'attestationId'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'passed'
    | 'shelfLifeMonths'
    | 'testDate'
    | 'testerName'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly fillFinishBatch: $SingleLinkAccessor<FillFinishBatch>;
    readonly settlementIntents: SettlementIntent.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AttestationId'
     */
    readonly attestationId: $PropType['string'] | undefined;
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
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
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
     *   display name: 'Passed'
     */
    readonly passed: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ShelfLifeMonths'
     */
    readonly shelfLifeMonths: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TestDate'
     */
    readonly testDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TesterName'
     */
    readonly testerName: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<QcReleaseAttestation, QcReleaseAttestation.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof QcReleaseAttestation.Props = keyof QcReleaseAttestation.Props,
  > = $Osdk.Instance<QcReleaseAttestation, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof QcReleaseAttestation.Props = keyof QcReleaseAttestation.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface QcReleaseAttestation extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'QcReleaseAttestation';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: QcReleaseAttestation.ObjectSet;
    props: QcReleaseAttestation.Props;
    linksType: QcReleaseAttestation.Links;
    strictProps: QcReleaseAttestation.StrictProps;
    requiredProps: 'entityId';
    apiName: 'QcReleaseAttestation';
    description: 'Quality control release attestation certifying that a fill-finish batch meets pharmaceutical specifications.';
    displayName: 'QC Release Attestation';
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
      fillFinishBatch: $ObjectMetadata.Link<FillFinishBatch, false>;
      settlementIntents: $ObjectMetadata.Link<SettlementIntent, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AttestationId'
       */
      attestationId: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
       *   display name: 'Passed'
       */
      passed: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ShelfLifeMonths'
       */
      shelfLifeMonths: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TestDate'
       */
      testDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TesterName'
       */
      testerName: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.QcReleaseAttestation';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const QcReleaseAttestation = {
  type: 'object',
  apiName: 'QcReleaseAttestation',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.QcReleaseAttestation',
  },
} satisfies QcReleaseAttestation & { internalDoNotUseMetadata: { rid: string } } as QcReleaseAttestation;
