import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace releaseRawMaterialLot {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    intakeDate: {
      displayName: 'IntakeDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    lotNumber: {
      displayName: 'LotNumber';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    qcPassed: {
      displayName: 'QcPassed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    quantityGrams: {
      displayName: 'QuantityGrams';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    supplierName: {
      displayName: 'SupplierName';
      multiplicity: false;
      nullable: false;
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
   * Releases a raw material lot from incoming QC into available inventory for synthesis.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly intakeDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly lotNumber: ActionParam.PrimitiveType<'string'>;

    readonly qcPassed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly quantityGrams: ActionParam.PrimitiveType<'double'>;

    readonly supplierName: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Releases a raw material lot from incoming QC into available inventory for synthesis.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: releaseRawMaterialLot.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<releaseRawMaterialLot.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Releases a raw material lot from incoming QC into available inventory for synthesis.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [intakeDate]
 * @param {ActionParam.PrimitiveType<"string">} lotNumber
 * @param {ActionParam.PrimitiveType<"boolean">} [qcPassed]
 * @param {ActionParam.PrimitiveType<"double">} quantityGrams
 * @param {ActionParam.PrimitiveType<"string">} supplierName
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface releaseRawMaterialLot extends ActionDefinition<releaseRawMaterialLot.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'releaseRawMaterialLot';
    description: 'Releases a raw material lot from incoming QC into available inventory for synthesis.';
    displayName: 'Release Raw Material Lot';
    modifiedEntities: {
      RawMaterialLot: {
        created: true;
        modified: false;
      };
    };
    parameters: releaseRawMaterialLot.ParamsDefinition;
    rid: 'ri.action.release-raw-material-lot';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'release-raw-material-lot';

    signatures: releaseRawMaterialLot.Signatures;
  };
  apiName: 'releaseRawMaterialLot';
  type: 'action';
  unsanitizedApiName: 'release-raw-material-lot';
  osdkMetadata: typeof $osdkMetadata;
}

export const releaseRawMaterialLot: releaseRawMaterialLot = {
  apiName: 'releaseRawMaterialLot',
  type: 'action',
  unsanitizedApiName: 'release-raw-material-lot',
  osdkMetadata: $osdkMetadata,
};
