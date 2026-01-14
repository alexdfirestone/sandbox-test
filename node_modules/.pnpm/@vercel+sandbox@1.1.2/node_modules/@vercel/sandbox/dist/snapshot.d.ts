import type { SnapshotMetadata } from "./api-client";
import { APIClient } from "./api-client";
import { Credentials } from "./utils/get-credentials";
/** @inline */
interface GetSnapshotParams {
    /**
     * Unique identifier of the snapshot.
     */
    snapshotId: string;
    /**
     * An AbortSignal to cancel the operation.
     */
    signal?: AbortSignal;
}
/**
 * A Snapshot is a saved state of a Sandbox that can be used to create new Sandboxes
 *
 * Use {@link Sandbox.snapshot} or {@link Snapshot.get} to construct.
 * @hideconstructor
 */
export declare class Snapshot {
    private readonly client;
    /**
     * Unique ID of this snapshot.
     */
    get snapshotId(): string;
    /**
     * The ID the sandbox from which this snapshot was created.
     */
    get sourceSandboxId(): string;
    /**
     * The status of the snapshot.
     */
    get status(): SnapshotMetadata["status"];
    /**
     * Internal metadata about this snapshot.
     */
    private snapshot;
    /**
     * Create a new Snapshot instance.
     *
     * @param client - API client used to communicate with the backend
     * @param snapshot - Snapshot metadata
     */
    constructor({ client, snapshot, }: {
        client: APIClient;
        snapshot: SnapshotMetadata;
    });
    /**
     * Retrieve an existing snapshot.
     *
     * @param params - Get parameters and optional credentials.
     * @returns A promise resolving to the {@link Sandbox}.
     */
    static get(params: GetSnapshotParams | (GetSnapshotParams & Credentials)): Promise<Snapshot>;
    /**
     * Delete this snapshot.
     *
     * @param opts - Optional parameters.
     * @param opts.signal - An AbortSignal to cancel the operation.
     * @returns A promise that resolves once the snapshot has been deleted.
     */
    delete(opts?: {
        signal?: AbortSignal;
    }): Promise<void>;
}
export {};
