import { z } from "zod";
export type SandboxMetaData = z.infer<typeof Sandbox>;
export declare const Sandbox: z.ZodObject<{
    id: z.ZodString;
    memory: z.ZodNumber;
    vcpus: z.ZodNumber;
    region: z.ZodString;
    runtime: z.ZodString;
    timeout: z.ZodNumber;
    status: z.ZodEnum<["pending", "running", "stopping", "stopped", "failed", "snapshotting"]>;
    requestedAt: z.ZodNumber;
    startedAt: z.ZodOptional<z.ZodNumber>;
    requestedStopAt: z.ZodOptional<z.ZodNumber>;
    stoppedAt: z.ZodOptional<z.ZodNumber>;
    duration: z.ZodOptional<z.ZodNumber>;
    createdAt: z.ZodNumber;
    cwd: z.ZodString;
    updatedAt: z.ZodNumber;
    interactivePort: z.ZodOptional<z.ZodNumber>;
}, "strip", z.ZodTypeAny, {
    region: string;
    status: "pending" | "running" | "stopping" | "stopped" | "failed" | "snapshotting";
    timeout: number;
    cwd: string;
    id: string;
    memory: number;
    vcpus: number;
    runtime: string;
    requestedAt: number;
    createdAt: number;
    updatedAt: number;
    duration?: number | undefined;
    startedAt?: number | undefined;
    requestedStopAt?: number | undefined;
    stoppedAt?: number | undefined;
    interactivePort?: number | undefined;
}, {
    region: string;
    status: "pending" | "running" | "stopping" | "stopped" | "failed" | "snapshotting";
    timeout: number;
    cwd: string;
    id: string;
    memory: number;
    vcpus: number;
    runtime: string;
    requestedAt: number;
    createdAt: number;
    updatedAt: number;
    duration?: number | undefined;
    startedAt?: number | undefined;
    requestedStopAt?: number | undefined;
    stoppedAt?: number | undefined;
    interactivePort?: number | undefined;
}>;
export type SandboxRouteData = z.infer<typeof SandboxRoute>;
export declare const SandboxRoute: z.ZodObject<{
    url: z.ZodString;
    subdomain: z.ZodString;
    port: z.ZodNumber;
}, "strip", z.ZodTypeAny, {
    url: string;
    port: number;
    subdomain: string;
}, {
    url: string;
    port: number;
    subdomain: string;
}>;
export type SnapshotMetadata = z.infer<typeof Snapshot>;
export declare const Snapshot: z.ZodObject<{
    id: z.ZodString;
    sourceSandboxId: z.ZodString;
    region: z.ZodString;
    status: z.ZodEnum<["created", "deleted", "failed"]>;
    sizeBytes: z.ZodNumber;
    expiresAt: z.ZodNumber;
    createdAt: z.ZodNumber;
    updatedAt: z.ZodNumber;
}, "strip", z.ZodTypeAny, {
    region: string;
    status: "failed" | "created" | "deleted";
    id: string;
    createdAt: number;
    updatedAt: number;
    sourceSandboxId: string;
    sizeBytes: number;
    expiresAt: number;
}, {
    region: string;
    status: "failed" | "created" | "deleted";
    id: string;
    createdAt: number;
    updatedAt: number;
    sourceSandboxId: string;
    sizeBytes: number;
    expiresAt: number;
}>;
export declare const Pagination: z.ZodObject<{
    /**
     * Amount of items in the current page.
     * @example 20
     */
    count: z.ZodNumber;
    /**
     * Timestamp that must be used to request the next page.
     * @example 1540095775951
     */
    next: z.ZodNullable<z.ZodNumber>;
    /**
     * Timestamp that must be used to request the previous page.
     * @example 1540095775951
     */
    prev: z.ZodNullable<z.ZodNumber>;
}, "strip", z.ZodTypeAny, {
    count: number;
    next: number | null;
    prev: number | null;
}, {
    count: number;
    next: number | null;
    prev: number | null;
}>;
export type CommandData = z.infer<typeof Command>;
export declare const Command: z.ZodObject<{
    id: z.ZodString;
    name: z.ZodString;
    args: z.ZodArray<z.ZodString, "many">;
    cwd: z.ZodString;
    sandboxId: z.ZodString;
    exitCode: z.ZodNullable<z.ZodNumber>;
    startedAt: z.ZodNumber;
}, "strip", z.ZodTypeAny, {
    name: string;
    args: string[];
    cwd: string;
    id: string;
    startedAt: number;
    sandboxId: string;
    exitCode: number | null;
}, {
    name: string;
    args: string[];
    cwd: string;
    id: string;
    startedAt: number;
    sandboxId: string;
    exitCode: number | null;
}>;
export declare const SandboxResponse: z.ZodObject<{
    sandbox: z.ZodObject<{
        id: z.ZodString;
        memory: z.ZodNumber;
        vcpus: z.ZodNumber;
        region: z.ZodString;
        runtime: z.ZodString;
        timeout: z.ZodNumber;
        status: z.ZodEnum<["pending", "running", "stopping", "stopped", "failed", "snapshotting"]>;
        requestedAt: z.ZodNumber;
        startedAt: z.ZodOptional<z.ZodNumber>;
        requestedStopAt: z.ZodOptional<z.ZodNumber>;
        stoppedAt: z.ZodOptional<z.ZodNumber>;
        duration: z.ZodOptional<z.ZodNumber>;
        createdAt: z.ZodNumber;
        cwd: z.ZodString;
        updatedAt: z.ZodNumber;
        interactivePort: z.ZodOptional<z.ZodNumber>;
    }, "strip", z.ZodTypeAny, {
        region: string;
        status: "pending" | "running" | "stopping" | "stopped" | "failed" | "snapshotting";
        timeout: number;
        cwd: string;
        id: string;
        memory: number;
        vcpus: number;
        runtime: string;
        requestedAt: number;
        createdAt: number;
        updatedAt: number;
        duration?: number | undefined;
        startedAt?: number | undefined;
        requestedStopAt?: number | undefined;
        stoppedAt?: number | undefined;
        interactivePort?: number | undefined;
    }, {
        region: string;
        status: "pending" | "running" | "stopping" | "stopped" | "failed" | "snapshotting";
        timeout: number;
        cwd: string;
        id: string;
        memory: number;
        vcpus: number;
        runtime: string;
        requestedAt: number;
        createdAt: number;
        updatedAt: number;
        duration?: number | undefined;
        startedAt?: number | undefined;
        requestedStopAt?: number | undefined;
        stoppedAt?: number | undefined;
        interactivePort?: number | undefined;
    }>;
}, "strip", z.ZodTypeAny, {
    sandbox: {
        region: string;
        status: "pending" | "running" | "stopping" | "stopped" | "failed" | "snapshotting";
        timeout: number;
        cwd: string;
        id: string;
        memory: number;
        vcpus: number;
        runtime: string;
        requestedAt: number;
        createdAt: number;
        updatedAt: number;
        duration?: number | undefined;
        startedAt?: number | undefined;
        requestedStopAt?: number | undefined;
        stoppedAt?: number | undefined;
        interactivePort?: number | undefined;
    };
}, {
    sandbox: {
        region: string;
        status: "pending" | "running" | "stopping" | "stopped" | "failed" | "snapshotting";
        timeout: number;
        cwd: string;
        id: string;
        memory: number;
        vcpus: number;
        runtime: string;
        requestedAt: number;
        createdAt: number;
        updatedAt: number;
        duration?: number | undefined;
        startedAt?: number | undefined;
        requestedStopAt?: number | undefined;
        stoppedAt?: number | undefined;
        interactivePort?: number | undefined;
    };
}>;
export declare const SandboxAndRoutesResponse: z.ZodObject<{
    sandbox: z.ZodObject<{
        id: z.ZodString;
        memory: z.ZodNumber;
        vcpus: z.ZodNumber;
        region: z.ZodString;
        runtime: z.ZodString;
        timeout: z.ZodNumber;
        status: z.ZodEnum<["pending", "running", "stopping", "stopped", "failed", "snapshotting"]>;
        requestedAt: z.ZodNumber;
        startedAt: z.ZodOptional<z.ZodNumber>;
        requestedStopAt: z.ZodOptional<z.ZodNumber>;
        stoppedAt: z.ZodOptional<z.ZodNumber>;
        duration: z.ZodOptional<z.ZodNumber>;
        createdAt: z.ZodNumber;
        cwd: z.ZodString;
        updatedAt: z.ZodNumber;
        interactivePort: z.ZodOptional<z.ZodNumber>;
    }, "strip", z.ZodTypeAny, {
        region: string;
        status: "pending" | "running" | "stopping" | "stopped" | "failed" | "snapshotting";
        timeout: number;
        cwd: string;
        id: string;
        memory: number;
        vcpus: number;
        runtime: string;
        requestedAt: number;
        createdAt: number;
        updatedAt: number;
        duration?: number | undefined;
        startedAt?: number | undefined;
        requestedStopAt?: number | undefined;
        stoppedAt?: number | undefined;
        interactivePort?: number | undefined;
    }, {
        region: string;
        status: "pending" | "running" | "stopping" | "stopped" | "failed" | "snapshotting";
        timeout: number;
        cwd: string;
        id: string;
        memory: number;
        vcpus: number;
        runtime: string;
        requestedAt: number;
        createdAt: number;
        updatedAt: number;
        duration?: number | undefined;
        startedAt?: number | undefined;
        requestedStopAt?: number | undefined;
        stoppedAt?: number | undefined;
        interactivePort?: number | undefined;
    }>;
} & {
    routes: z.ZodArray<z.ZodObject<{
        url: z.ZodString;
        subdomain: z.ZodString;
        port: z.ZodNumber;
    }, "strip", z.ZodTypeAny, {
        url: string;
        port: number;
        subdomain: string;
    }, {
        url: string;
        port: number;
        subdomain: string;
    }>, "many">;
}, "strip", z.ZodTypeAny, {
    sandbox: {
        region: string;
        status: "pending" | "running" | "stopping" | "stopped" | "failed" | "snapshotting";
        timeout: number;
        cwd: string;
        id: string;
        memory: number;
        vcpus: number;
        runtime: string;
        requestedAt: number;
        createdAt: number;
        updatedAt: number;
        duration?: number | undefined;
        startedAt?: number | undefined;
        requestedStopAt?: number | undefined;
        stoppedAt?: number | undefined;
        interactivePort?: number | undefined;
    };
    routes: {
        url: string;
        port: number;
        subdomain: string;
    }[];
}, {
    sandbox: {
        region: string;
        status: "pending" | "running" | "stopping" | "stopped" | "failed" | "snapshotting";
        timeout: number;
        cwd: string;
        id: string;
        memory: number;
        vcpus: number;
        runtime: string;
        requestedAt: number;
        createdAt: number;
        updatedAt: number;
        duration?: number | undefined;
        startedAt?: number | undefined;
        requestedStopAt?: number | undefined;
        stoppedAt?: number | undefined;
        interactivePort?: number | undefined;
    };
    routes: {
        url: string;
        port: number;
        subdomain: string;
    }[];
}>;
export declare const CommandResponse: z.ZodObject<{
    command: z.ZodObject<{
        id: z.ZodString;
        name: z.ZodString;
        args: z.ZodArray<z.ZodString, "many">;
        cwd: z.ZodString;
        sandboxId: z.ZodString;
        exitCode: z.ZodNullable<z.ZodNumber>;
        startedAt: z.ZodNumber;
    }, "strip", z.ZodTypeAny, {
        name: string;
        args: string[];
        cwd: string;
        id: string;
        startedAt: number;
        sandboxId: string;
        exitCode: number | null;
    }, {
        name: string;
        args: string[];
        cwd: string;
        id: string;
        startedAt: number;
        sandboxId: string;
        exitCode: number | null;
    }>;
}, "strip", z.ZodTypeAny, {
    command: {
        name: string;
        args: string[];
        cwd: string;
        id: string;
        startedAt: number;
        sandboxId: string;
        exitCode: number | null;
    };
}, {
    command: {
        name: string;
        args: string[];
        cwd: string;
        id: string;
        startedAt: number;
        sandboxId: string;
        exitCode: number | null;
    };
}>;
export declare const CommandFinishedResponse: z.ZodObject<{
    command: z.ZodObject<{
        id: z.ZodString;
        name: z.ZodString;
        args: z.ZodArray<z.ZodString, "many">;
        cwd: z.ZodString;
        sandboxId: z.ZodString;
        startedAt: z.ZodNumber;
    } & {
        exitCode: z.ZodNumber;
    }, "strip", z.ZodTypeAny, {
        name: string;
        args: string[];
        cwd: string;
        id: string;
        startedAt: number;
        sandboxId: string;
        exitCode: number;
    }, {
        name: string;
        args: string[];
        cwd: string;
        id: string;
        startedAt: number;
        sandboxId: string;
        exitCode: number;
    }>;
}, "strip", z.ZodTypeAny, {
    command: {
        name: string;
        args: string[];
        cwd: string;
        id: string;
        startedAt: number;
        sandboxId: string;
        exitCode: number;
    };
}, {
    command: {
        name: string;
        args: string[];
        cwd: string;
        id: string;
        startedAt: number;
        sandboxId: string;
        exitCode: number;
    };
}>;
export declare const EmptyResponse: z.ZodObject<{}, "strip", z.ZodTypeAny, {}, {}>;
export declare const LogLine: z.ZodObject<{
    stream: z.ZodEnum<["stdout", "stderr"]>;
    data: z.ZodString;
}, "strip", z.ZodTypeAny, {
    data: string;
    stream: "stdout" | "stderr";
}, {
    data: string;
    stream: "stdout" | "stderr";
}>;
export declare const SandboxesResponse: z.ZodObject<{
    sandboxes: z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        memory: z.ZodNumber;
        vcpus: z.ZodNumber;
        region: z.ZodString;
        runtime: z.ZodString;
        timeout: z.ZodNumber;
        status: z.ZodEnum<["pending", "running", "stopping", "stopped", "failed", "snapshotting"]>;
        requestedAt: z.ZodNumber;
        startedAt: z.ZodOptional<z.ZodNumber>;
        requestedStopAt: z.ZodOptional<z.ZodNumber>;
        stoppedAt: z.ZodOptional<z.ZodNumber>;
        duration: z.ZodOptional<z.ZodNumber>;
        createdAt: z.ZodNumber;
        cwd: z.ZodString;
        updatedAt: z.ZodNumber;
        interactivePort: z.ZodOptional<z.ZodNumber>;
    }, "strip", z.ZodTypeAny, {
        region: string;
        status: "pending" | "running" | "stopping" | "stopped" | "failed" | "snapshotting";
        timeout: number;
        cwd: string;
        id: string;
        memory: number;
        vcpus: number;
        runtime: string;
        requestedAt: number;
        createdAt: number;
        updatedAt: number;
        duration?: number | undefined;
        startedAt?: number | undefined;
        requestedStopAt?: number | undefined;
        stoppedAt?: number | undefined;
        interactivePort?: number | undefined;
    }, {
        region: string;
        status: "pending" | "running" | "stopping" | "stopped" | "failed" | "snapshotting";
        timeout: number;
        cwd: string;
        id: string;
        memory: number;
        vcpus: number;
        runtime: string;
        requestedAt: number;
        createdAt: number;
        updatedAt: number;
        duration?: number | undefined;
        startedAt?: number | undefined;
        requestedStopAt?: number | undefined;
        stoppedAt?: number | undefined;
        interactivePort?: number | undefined;
    }>, "many">;
    pagination: z.ZodObject<{
        /**
         * Amount of items in the current page.
         * @example 20
         */
        count: z.ZodNumber;
        /**
         * Timestamp that must be used to request the next page.
         * @example 1540095775951
         */
        next: z.ZodNullable<z.ZodNumber>;
        /**
         * Timestamp that must be used to request the previous page.
         * @example 1540095775951
         */
        prev: z.ZodNullable<z.ZodNumber>;
    }, "strip", z.ZodTypeAny, {
        count: number;
        next: number | null;
        prev: number | null;
    }, {
        count: number;
        next: number | null;
        prev: number | null;
    }>;
}, "strip", z.ZodTypeAny, {
    sandboxes: {
        region: string;
        status: "pending" | "running" | "stopping" | "stopped" | "failed" | "snapshotting";
        timeout: number;
        cwd: string;
        id: string;
        memory: number;
        vcpus: number;
        runtime: string;
        requestedAt: number;
        createdAt: number;
        updatedAt: number;
        duration?: number | undefined;
        startedAt?: number | undefined;
        requestedStopAt?: number | undefined;
        stoppedAt?: number | undefined;
        interactivePort?: number | undefined;
    }[];
    pagination: {
        count: number;
        next: number | null;
        prev: number | null;
    };
}, {
    sandboxes: {
        region: string;
        status: "pending" | "running" | "stopping" | "stopped" | "failed" | "snapshotting";
        timeout: number;
        cwd: string;
        id: string;
        memory: number;
        vcpus: number;
        runtime: string;
        requestedAt: number;
        createdAt: number;
        updatedAt: number;
        duration?: number | undefined;
        startedAt?: number | undefined;
        requestedStopAt?: number | undefined;
        stoppedAt?: number | undefined;
        interactivePort?: number | undefined;
    }[];
    pagination: {
        count: number;
        next: number | null;
        prev: number | null;
    };
}>;
export declare const ExtendTimeoutResponse: z.ZodObject<{
    sandbox: z.ZodObject<{
        id: z.ZodString;
        memory: z.ZodNumber;
        vcpus: z.ZodNumber;
        region: z.ZodString;
        runtime: z.ZodString;
        timeout: z.ZodNumber;
        status: z.ZodEnum<["pending", "running", "stopping", "stopped", "failed", "snapshotting"]>;
        requestedAt: z.ZodNumber;
        startedAt: z.ZodOptional<z.ZodNumber>;
        requestedStopAt: z.ZodOptional<z.ZodNumber>;
        stoppedAt: z.ZodOptional<z.ZodNumber>;
        duration: z.ZodOptional<z.ZodNumber>;
        createdAt: z.ZodNumber;
        cwd: z.ZodString;
        updatedAt: z.ZodNumber;
        interactivePort: z.ZodOptional<z.ZodNumber>;
    }, "strip", z.ZodTypeAny, {
        region: string;
        status: "pending" | "running" | "stopping" | "stopped" | "failed" | "snapshotting";
        timeout: number;
        cwd: string;
        id: string;
        memory: number;
        vcpus: number;
        runtime: string;
        requestedAt: number;
        createdAt: number;
        updatedAt: number;
        duration?: number | undefined;
        startedAt?: number | undefined;
        requestedStopAt?: number | undefined;
        stoppedAt?: number | undefined;
        interactivePort?: number | undefined;
    }, {
        region: string;
        status: "pending" | "running" | "stopping" | "stopped" | "failed" | "snapshotting";
        timeout: number;
        cwd: string;
        id: string;
        memory: number;
        vcpus: number;
        runtime: string;
        requestedAt: number;
        createdAt: number;
        updatedAt: number;
        duration?: number | undefined;
        startedAt?: number | undefined;
        requestedStopAt?: number | undefined;
        stoppedAt?: number | undefined;
        interactivePort?: number | undefined;
    }>;
}, "strip", z.ZodTypeAny, {
    sandbox: {
        region: string;
        status: "pending" | "running" | "stopping" | "stopped" | "failed" | "snapshotting";
        timeout: number;
        cwd: string;
        id: string;
        memory: number;
        vcpus: number;
        runtime: string;
        requestedAt: number;
        createdAt: number;
        updatedAt: number;
        duration?: number | undefined;
        startedAt?: number | undefined;
        requestedStopAt?: number | undefined;
        stoppedAt?: number | undefined;
        interactivePort?: number | undefined;
    };
}, {
    sandbox: {
        region: string;
        status: "pending" | "running" | "stopping" | "stopped" | "failed" | "snapshotting";
        timeout: number;
        cwd: string;
        id: string;
        memory: number;
        vcpus: number;
        runtime: string;
        requestedAt: number;
        createdAt: number;
        updatedAt: number;
        duration?: number | undefined;
        startedAt?: number | undefined;
        requestedStopAt?: number | undefined;
        stoppedAt?: number | undefined;
        interactivePort?: number | undefined;
    };
}>;
export declare const CreateSnapshotResponse: z.ZodObject<{
    snapshot: z.ZodObject<{
        id: z.ZodString;
        sourceSandboxId: z.ZodString;
        region: z.ZodString;
        status: z.ZodEnum<["created", "deleted", "failed"]>;
        sizeBytes: z.ZodNumber;
        expiresAt: z.ZodNumber;
        createdAt: z.ZodNumber;
        updatedAt: z.ZodNumber;
    }, "strip", z.ZodTypeAny, {
        region: string;
        status: "failed" | "created" | "deleted";
        id: string;
        createdAt: number;
        updatedAt: number;
        sourceSandboxId: string;
        sizeBytes: number;
        expiresAt: number;
    }, {
        region: string;
        status: "failed" | "created" | "deleted";
        id: string;
        createdAt: number;
        updatedAt: number;
        sourceSandboxId: string;
        sizeBytes: number;
        expiresAt: number;
    }>;
    sandbox: z.ZodObject<{
        id: z.ZodString;
        memory: z.ZodNumber;
        vcpus: z.ZodNumber;
        region: z.ZodString;
        runtime: z.ZodString;
        timeout: z.ZodNumber;
        status: z.ZodEnum<["pending", "running", "stopping", "stopped", "failed", "snapshotting"]>;
        requestedAt: z.ZodNumber;
        startedAt: z.ZodOptional<z.ZodNumber>;
        requestedStopAt: z.ZodOptional<z.ZodNumber>;
        stoppedAt: z.ZodOptional<z.ZodNumber>;
        duration: z.ZodOptional<z.ZodNumber>;
        createdAt: z.ZodNumber;
        cwd: z.ZodString;
        updatedAt: z.ZodNumber;
        interactivePort: z.ZodOptional<z.ZodNumber>;
    }, "strip", z.ZodTypeAny, {
        region: string;
        status: "pending" | "running" | "stopping" | "stopped" | "failed" | "snapshotting";
        timeout: number;
        cwd: string;
        id: string;
        memory: number;
        vcpus: number;
        runtime: string;
        requestedAt: number;
        createdAt: number;
        updatedAt: number;
        duration?: number | undefined;
        startedAt?: number | undefined;
        requestedStopAt?: number | undefined;
        stoppedAt?: number | undefined;
        interactivePort?: number | undefined;
    }, {
        region: string;
        status: "pending" | "running" | "stopping" | "stopped" | "failed" | "snapshotting";
        timeout: number;
        cwd: string;
        id: string;
        memory: number;
        vcpus: number;
        runtime: string;
        requestedAt: number;
        createdAt: number;
        updatedAt: number;
        duration?: number | undefined;
        startedAt?: number | undefined;
        requestedStopAt?: number | undefined;
        stoppedAt?: number | undefined;
        interactivePort?: number | undefined;
    }>;
}, "strip", z.ZodTypeAny, {
    snapshot: {
        region: string;
        status: "failed" | "created" | "deleted";
        id: string;
        createdAt: number;
        updatedAt: number;
        sourceSandboxId: string;
        sizeBytes: number;
        expiresAt: number;
    };
    sandbox: {
        region: string;
        status: "pending" | "running" | "stopping" | "stopped" | "failed" | "snapshotting";
        timeout: number;
        cwd: string;
        id: string;
        memory: number;
        vcpus: number;
        runtime: string;
        requestedAt: number;
        createdAt: number;
        updatedAt: number;
        duration?: number | undefined;
        startedAt?: number | undefined;
        requestedStopAt?: number | undefined;
        stoppedAt?: number | undefined;
        interactivePort?: number | undefined;
    };
}, {
    snapshot: {
        region: string;
        status: "failed" | "created" | "deleted";
        id: string;
        createdAt: number;
        updatedAt: number;
        sourceSandboxId: string;
        sizeBytes: number;
        expiresAt: number;
    };
    sandbox: {
        region: string;
        status: "pending" | "running" | "stopping" | "stopped" | "failed" | "snapshotting";
        timeout: number;
        cwd: string;
        id: string;
        memory: number;
        vcpus: number;
        runtime: string;
        requestedAt: number;
        createdAt: number;
        updatedAt: number;
        duration?: number | undefined;
        startedAt?: number | undefined;
        requestedStopAt?: number | undefined;
        stoppedAt?: number | undefined;
        interactivePort?: number | undefined;
    };
}>;
export declare const SnapshotResponse: z.ZodObject<{
    snapshot: z.ZodObject<{
        id: z.ZodString;
        sourceSandboxId: z.ZodString;
        region: z.ZodString;
        status: z.ZodEnum<["created", "deleted", "failed"]>;
        sizeBytes: z.ZodNumber;
        expiresAt: z.ZodNumber;
        createdAt: z.ZodNumber;
        updatedAt: z.ZodNumber;
    }, "strip", z.ZodTypeAny, {
        region: string;
        status: "failed" | "created" | "deleted";
        id: string;
        createdAt: number;
        updatedAt: number;
        sourceSandboxId: string;
        sizeBytes: number;
        expiresAt: number;
    }, {
        region: string;
        status: "failed" | "created" | "deleted";
        id: string;
        createdAt: number;
        updatedAt: number;
        sourceSandboxId: string;
        sizeBytes: number;
        expiresAt: number;
    }>;
}, "strip", z.ZodTypeAny, {
    snapshot: {
        region: string;
        status: "failed" | "created" | "deleted";
        id: string;
        createdAt: number;
        updatedAt: number;
        sourceSandboxId: string;
        sizeBytes: number;
        expiresAt: number;
    };
}, {
    snapshot: {
        region: string;
        status: "failed" | "created" | "deleted";
        id: string;
        createdAt: number;
        updatedAt: number;
        sourceSandboxId: string;
        sizeBytes: number;
        expiresAt: number;
    };
}>;
