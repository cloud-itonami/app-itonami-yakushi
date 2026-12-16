import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace certifyFillFinishBatch {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    batchNumber: {
      displayName: 'BatchNumber';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    dosageForm: {
      displayName: 'DosageForm';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    fillDate: {
      displayName: 'FillDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    fillVolumeMl: {
      displayName: 'FillVolumeMl';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isCertified: {
      displayName: 'IsCertified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Certifies a fill-finish batch as complete and ready for QC review, setting isCertified to true.
   */
  export interface Params {
    readonly batchNumber: ActionParam.PrimitiveType<'string'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly dosageForm: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly fillDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly fillVolumeMl: ActionParam.PrimitiveType<'double'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isCertified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Certifies a fill-finish batch as complete and ready for QC review, setting isCertified to true.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: certifyFillFinishBatch.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<certifyFillFinishBatch.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Certifies a fill-finish batch as complete and ready for QC review, setting isCertified to true.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} batchNumber
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} dosageForm
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} [fillDate]
 * @param {ActionParam.PrimitiveType<"double">} fillVolumeMl
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isCertified]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface certifyFillFinishBatch extends ActionDefinition<certifyFillFinishBatch.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'certifyFillFinishBatch';
    description: 'Certifies a fill-finish batch as complete and ready for QC review, setting isCertified to true.';
    displayName: 'Certify Fill-Finish Batch';
    modifiedEntities: {
      FillFinishBatch: {
        created: true;
        modified: false;
      };
    };
    parameters: certifyFillFinishBatch.ParamsDefinition;
    rid: 'ri.action.certify-fill-finish-batch';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'certify-fill-finish-batch';

    signatures: certifyFillFinishBatch.Signatures;
  };
  apiName: 'certifyFillFinishBatch';
  type: 'action';
  unsanitizedApiName: 'certify-fill-finish-batch';
  osdkMetadata: typeof $osdkMetadata;
}

export const certifyFillFinishBatch: certifyFillFinishBatch = {
  apiName: 'certifyFillFinishBatch',
  type: 'action',
  unsanitizedApiName: 'certify-fill-finish-batch',
  osdkMetadata: $osdkMetadata,
};
