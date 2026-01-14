"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Snapshot = void 0;
const api_client_1 = require("./api-client");
const get_credentials_1 = require("./utils/get-credentials");
/**
 * A Snapshot is a saved state of a Sandbox that can be used to create new Sandboxes
 *
 * Use {@link Sandbox.snapshot} or {@link Snapshot.get} to construct.
 * @hideconstructor
 */
class Snapshot {
    /**
     * Unique ID of this snapshot.
     */
    get snapshotId() {
        return this.snapshot.id;
    }
    /**
     * The ID the sandbox from which this snapshot was created.
     */
    get sourceSandboxId() {
        return this.snapshot.sourceSandboxId;
    }
    /**
     * The status of the snapshot.
     */
    get status() {
        return this.snapshot.status;
    }
    /**
     * Create a new Snapshot instance.
     *
     * @param client - API client used to communicate with the backend
     * @param snapshot - Snapshot metadata
     */
    constructor({ client, snapshot, }) {
        this.client = client;
        this.snapshot = snapshot;
    }
    /**
     * Retrieve an existing snapshot.
     *
     * @param params - Get parameters and optional credentials.
     * @returns A promise resolving to the {@link Sandbox}.
     */
    static async get(params) {
        const credentials = await (0, get_credentials_1.getCredentials)(params);
        const client = new api_client_1.APIClient({
            teamId: credentials.teamId,
            token: credentials.token,
        });
        const sandbox = await client.getSnapshot({
            snapshotId: params.snapshotId,
            signal: params.signal,
        });
        return new Snapshot({
            client,
            snapshot: sandbox.json.snapshot,
        });
    }
    /**
     * Delete this snapshot.
     *
     * @param opts - Optional parameters.
     * @param opts.signal - An AbortSignal to cancel the operation.
     * @returns A promise that resolves once the snapshot has been deleted.
     */
    async delete(opts) {
        const response = await this.client.deleteSnapshot({
            snapshotId: this.snapshot.id,
            signal: opts?.signal,
        });
        this.snapshot = response.json.snapshot;
    }
}
exports.Snapshot = Snapshot;
//# sourceMappingURL=snapshot.js.map