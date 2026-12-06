import { type ModelRegistry } from "../../model-registry";
export declare const model: import("../..").ModelRegistration<"compressionspring", import("zod").ZodPipe<import("zod").ZodObject<{
    custom: import("zod").ZodDefault<import("zod").ZodLiteral<true>>;
    outerDiameter: import("zod").ZodPipe<import("zod").ZodUnion<readonly [import("zod").ZodNumber, import("zod").ZodPipe<import("zod").ZodString, import("zod").ZodTransform<string, string>>]>, import("zod").ZodPipe<import("zod").ZodUnion<readonly [import("zod").ZodNumber, import("zod").ZodString]>, import("zod").ZodTransform<number, string | number>>>;
    wireDiameter: import("zod").ZodPipe<import("zod").ZodUnion<readonly [import("zod").ZodNumber, import("zod").ZodPipe<import("zod").ZodString, import("zod").ZodTransform<string, string>>]>, import("zod").ZodPipe<import("zod").ZodUnion<readonly [import("zod").ZodNumber, import("zod").ZodString]>, import("zod").ZodTransform<number, string | number>>>;
    freeLength: import("zod").ZodPipe<import("zod").ZodUnion<readonly [import("zod").ZodNumber, import("zod").ZodPipe<import("zod").ZodString, import("zod").ZodTransform<string, string>>]>, import("zod").ZodPipe<import("zod").ZodUnion<readonly [import("zod").ZodNumber, import("zod").ZodString]>, import("zod").ZodTransform<number, string | number>>>;
    totalTurns: import("zod").ZodNumber;
    activeTurns: import("zod").ZodOptional<import("zod").ZodNumber>;
    closedGround: import("zod").ZodDefault<import("zod").ZodLiteral<true>>;
    leftHanded: import("zod").ZodDefault<import("zod").ZodBoolean>;
    free: import("zod").ZodDefault<import("zod").ZodLiteral<true>>;
    fn: import("zod").ZodLiteral<"compressionspring">;
}, import("zod/v4/core").$strict>, import("zod").ZodTransform<{
    custom: true;
    outerDiameter: number;
    wireDiameter: number;
    freeLength: number;
    totalTurns: number;
    closedGround: true;
    leftHanded: boolean;
    free: true;
    fn: "compressionspring";
    activeTurns?: number | undefined;
} & {
    activeTurns: number;
}, {
    custom: true;
    outerDiameter: number;
    wireDiameter: number;
    freeLength: number;
    totalTurns: number;
    closedGround: true;
    leftHanded: boolean;
    free: true;
    fn: "compressionspring";
    activeTurns?: number | undefined;
}>>>;
export declare function register(registry: ModelRegistry): void;
