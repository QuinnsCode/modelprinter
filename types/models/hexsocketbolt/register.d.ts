import { type ModelRegistry } from "../../model-registry";
export declare const model: import("../..").ModelRegistration<"hexsocketbolt", import("zod").ZodObject<{
    metricSize: import("zod").ZodEnum<{
        M3: "M3";
        M4: "M4";
        M5: "M5";
        M6: "M6";
        M2: "M2";
        "M2.5": "M2.5";
        M8: "M8";
        M10: "M10";
        M12: "M12";
    }>;
    length: import("zod").ZodPipe<import("zod").ZodUnion<readonly [import("zod").ZodNumber, import("zod").ZodString]>, import("zod").ZodTransform<number, string | number>>;
    showThreads: import("zod").ZodDefault<import("zod").ZodBoolean>;
    fn: import("zod").ZodLiteral<"hexsocketbolt">;
}, import("zod/v4/core").$strict>>;
export declare function register(registry: ModelRegistry): void;
