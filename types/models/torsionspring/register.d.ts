import { type ModelRegistry } from "../../model-registry";
export declare const model: import("../..").ModelRegistration<"torsionspring", import("zod").ZodPipe<import("zod").ZodObject<{
    outerDiameter: import("zod").ZodDefault<import("zod").ZodPipe<import("zod").ZodUnion<readonly [import("zod").ZodNumber, import("zod").ZodPipe<import("zod").ZodString, import("zod").ZodTransform<string, string>>]>, import("zod").ZodPipe<import("zod").ZodUnion<readonly [import("zod").ZodNumber, import("zod").ZodString]>, import("zod").ZodTransform<number, string | number>>>>;
    wireDiameter: import("zod").ZodDefault<import("zod").ZodPipe<import("zod").ZodUnion<readonly [import("zod").ZodNumber, import("zod").ZodPipe<import("zod").ZodString, import("zod").ZodTransform<string, string>>]>, import("zod").ZodPipe<import("zod").ZodUnion<readonly [import("zod").ZodNumber, import("zod").ZodString]>, import("zod").ZodTransform<number, string | number>>>>;
    turns: import("zod").ZodDefault<import("zod").ZodNumber>;
    pitch: import("zod").ZodOptional<import("zod").ZodPipe<import("zod").ZodUnion<readonly [import("zod").ZodNumber, import("zod").ZodPipe<import("zod").ZodString, import("zod").ZodTransform<string, string>>]>, import("zod").ZodPipe<import("zod").ZodUnion<readonly [import("zod").ZodNumber, import("zod").ZodString]>, import("zod").ZodTransform<number, string | number>>>>;
    startLegLength: import("zod").ZodDefault<import("zod").ZodPipe<import("zod").ZodUnion<readonly [import("zod").ZodNumber, import("zod").ZodPipe<import("zod").ZodString, import("zod").ZodTransform<string, string>>]>, import("zod").ZodPipe<import("zod").ZodUnion<readonly [import("zod").ZodNumber, import("zod").ZodString]>, import("zod").ZodTransform<number, string | number>>>>;
    endLegLength: import("zod").ZodDefault<import("zod").ZodPipe<import("zod").ZodUnion<readonly [import("zod").ZodNumber, import("zod").ZodPipe<import("zod").ZodString, import("zod").ZodTransform<string, string>>]>, import("zod").ZodPipe<import("zod").ZodUnion<readonly [import("zod").ZodNumber, import("zod").ZodString]>, import("zod").ZodTransform<number, string | number>>>>;
    leftHand: import("zod").ZodDefault<import("zod").ZodBoolean>;
    fn: import("zod").ZodLiteral<"torsionspring">;
}, import("zod/v4/core").$strict>, import("zod").ZodTransform<{
    fn: "torsionspring";
    pitch: number;
    outerDiameter: number;
    wireDiameter: number;
    turns: number;
    startLegLength: number;
    endLegLength: number;
    leftHand: boolean;
}, {
    outerDiameter: number;
    wireDiameter: number;
    turns: number;
    startLegLength: number;
    endLegLength: number;
    leftHand: boolean;
    fn: "torsionspring";
    pitch?: number | undefined;
}>>>;
export declare function register(registry: ModelRegistry): void;
