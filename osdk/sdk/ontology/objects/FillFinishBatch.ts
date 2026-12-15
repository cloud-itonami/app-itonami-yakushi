import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ApiSynthesisRecord } from './ApiSynthesisRecord.js';
import type { QcReleaseAttestation } from './QcReleaseAttestation.js';
import type { AdverseEventReport } from './AdverseEventReport.js';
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

export namespace FillFinishBatch {
  export type PropertyKeys =
    | 'batchNumber'
    | 'containerType'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'fillDate'
    | 'fillVolumeMl'
    | 'governanceStatus'
    | 'isSterile'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly adverseEventReports: AdverseEventReport.ObjectSet;
    readonly qcAttestations: QcReleaseAttestation.ObjectSet;
    readonly synthesisRecord: $SingleLinkAccessor<ApiSynthesisRecord>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'BatchNumber'
     */
    readonly batchNumber: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ContainerType'
     */
    readonly containerType: $PropType['string'] | undefined;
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
     *   display name: 'FillDate'
     */
    readonly fillDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FillVolumeMl'
     */
    readonly fillVolumeMl: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsSterile'
     */
    readonly isSterile: $PropType['boolean'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<FillFinishBatch, FillFinishBatch.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof FillFinishBatch.Props = keyof FillFinishBatch.Props,
  > = $Osdk.Instance<FillFinishBatch, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof FillFinishBatch.Props = keyof FillFinishBatch.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface FillFinishBatch extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'FillFinishBatch';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: FillFinishBatch.ObjectSet;
    props: FillFinishBatch.Props;
    linksType: FillFinishBatch.Links;
    strictProps: FillFinishBatch.StrictProps;
    requiredProps: 'entityId';
    apiName: 'FillFinishBatch';
    description: 'Represents a sterile fill-finish batch produced from a completed API synthesis record.';
    displayName: 'Fill-Finish Batch';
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
      adverseEventReports: $ObjectMetadata.Link<AdverseEventReport, true>;
      qcAttestations: $ObjectMetadata.Link<QcReleaseAttestation, true>;
      synthesisRecord: $ObjectMetadata.Link<ApiSynthesisRecord, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'BatchNumber'
       */
      batchNumber: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ContainerType'
       */
      containerType: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'FillDate'
       */
      fillDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FillVolumeMl'
       */
      fillVolumeMl: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsSterile'
       */
      isSterile: $PropertyDef<'boolean', 'nullable', 'single'>;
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
    rid: 'ri.FillFinishBatch';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const FillFinishBatch = {
  type: 'object',
  apiName: 'FillFinishBatch',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.FillFinishBatch',
  },
} satisfies FillFinishBatch & { internalDoNotUseMetadata: { rid: string } } as FillFinishBatch;
