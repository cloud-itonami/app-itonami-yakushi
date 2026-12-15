import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace executeSettlementIntent {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    counterpartyName: {
      displayName: 'CounterpartyName';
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
    intentDate: {
      displayName: 'IntentDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    intentId: {
      displayName: 'IntentId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isSettled: {
      displayName: 'IsSettled';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    settlementAmount: {
      displayName: 'SettlementAmount';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
   * Executes a pending settlement intent for a pharmaceutical supply chain transaction.
   */
  export interface Params {
    readonly counterpartyName: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly intentDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly intentId: ActionParam.PrimitiveType<'string'>;

    readonly isSettled?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly settlementAmount: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Executes a pending settlement intent for a pharmaceutical supply chain transaction.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: executeSettlementIntent.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<executeSettlementIntent.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Executes a pending settlement intent for a pharmaceutical supply chain transaction.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} counterpartyName
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [intentDate]
 * @param {ActionParam.PrimitiveType<"string">} intentId
 * @param {ActionParam.PrimitiveType<"boolean">} [isSettled]
 * @param {ActionParam.PrimitiveType<"double">} settlementAmount
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface executeSettlementIntent extends ActionDefinition<executeSettlementIntent.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'executeSettlementIntent';
    description: 'Executes a pending settlement intent for a pharmaceutical supply chain transaction.';
    displayName: 'Execute Settlement Intent';
    modifiedEntities: {
      SettlementIntent: {
        created: true;
        modified: false;
      };
    };
    parameters: executeSettlementIntent.ParamsDefinition;
    rid: 'ri.action.execute-settlement-intent';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'execute-settlement-intent';

    signatures: executeSettlementIntent.Signatures;
  };
  apiName: 'executeSettlementIntent';
  type: 'action';
  unsanitizedApiName: 'execute-settlement-intent';
  osdkMetadata: typeof $osdkMetadata;
}

export const executeSettlementIntent: executeSettlementIntent = {
  apiName: 'executeSettlementIntent',
  type: 'action',
  unsanitizedApiName: 'execute-settlement-intent',
  osdkMetadata: $osdkMetadata,
};
