import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace signQcReleaseAttestation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    attestationId: {
      displayName: 'AttestationId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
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
    passed: {
      displayName: 'Passed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    shelfLifeMonths: {
      displayName: 'ShelfLifeMonths';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    testDate: {
      displayName: 'TestDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    testerName: {
      displayName: 'TesterName';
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
   * Applies a formal QC release signature to an attestation record.
   */
  export interface Params {
    readonly attestationId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly passed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly shelfLifeMonths?: ActionParam.PrimitiveType<'integer'> | null;

    readonly testDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly testerName: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Applies a formal QC release signature to an attestation record.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: signQcReleaseAttestation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<signQcReleaseAttestation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Applies a formal QC release signature to an attestation record.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} attestationId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [passed]
 * @param {ActionParam.PrimitiveType<"integer">} [shelfLifeMonths]
 * @param {ActionParam.PrimitiveType<"timestamp">} testDate
 * @param {ActionParam.PrimitiveType<"string">} testerName
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface signQcReleaseAttestation extends ActionDefinition<signQcReleaseAttestation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'signQcReleaseAttestation';
    description: 'Applies a formal QC release signature to an attestation record.';
    displayName: 'Sign QC Release Attestation';
    modifiedEntities: {
      QcReleaseAttestation: {
        created: true;
        modified: false;
      };
    };
    parameters: signQcReleaseAttestation.ParamsDefinition;
    rid: 'ri.action.sign-qc-release-attestation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'sign-qc-release-attestation';

    signatures: signQcReleaseAttestation.Signatures;
  };
  apiName: 'signQcReleaseAttestation';
  type: 'action';
  unsanitizedApiName: 'sign-qc-release-attestation';
  osdkMetadata: typeof $osdkMetadata;
}

export const signQcReleaseAttestation: signQcReleaseAttestation = {
  apiName: 'signQcReleaseAttestation',
  type: 'action',
  unsanitizedApiName: 'sign-qc-release-attestation',
  osdkMetadata: $osdkMetadata,
};
