import { type ModelRegistry } from "../../model-registry";
export declare const model: import("../..").ModelRegistration<"helicalgear", import("zod").ZodObject<{
    helixAngle: import("zod").ZodDefault<import("zod").ZodNumber>;
    leftHanded: import("zod").ZodDefault<import("zod").ZodBoolean>;
    segmentsPerTurn: import("zod").ZodDefault<import("zod").ZodNumber>;
    toothCount: import("zod").ZodDefault<import("zod").ZodNumber>;
    module: import("zod").ZodDefault<import("zod").ZodPipe<import("zod").ZodUnion<readonly [import("zod").ZodNumber, import("zod").ZodPipe<import("zod").ZodString, import("zod").ZodTransform<string, string>>]>, import("zod").ZodPipe<import("zod").ZodUnion<readonly [import("zod").ZodNumber, import("zod").ZodString]>, import("zod").ZodTransform<number, string | number>>>>;
    faceWidth: import("zod").ZodDefault<import("zod").ZodPipe<import("zod").ZodUnion<readonly [import("zod").ZodNumber, import("zod").ZodPipe<import("zod").ZodString, import("zod").ZodTransform<string, string>>]>, import("zod").ZodPipe<import("zod").ZodUnion<readonly [import("zod").ZodNumber, import("zod").ZodString]>, import("zod").ZodTransform<number, string | number>>>>;
    pressureAngle: import("zod").ZodDefault<import("zod").ZodNumber>;
    backlash: import("zod").ZodDefault<import("zod").ZodPipe<import("zod").ZodUnion<readonly [import("zod").ZodNumber, import("zod").ZodPipe<import("zod").ZodString, import("zod").ZodTransform<string, string>>]>, import("zod").ZodPipe<import("zod").ZodUnion<readonly [import("zod").ZodNumber, import("zod").ZodString]>, import("zod").ZodTransform<number, string | number>>>>;
    clearance: import("zod").ZodDefault<import("zod").ZodPipe<import("zod").ZodUnion<readonly [import("zod").ZodNumber, import("zod").ZodPipe<import("zod").ZodString, import("zod").ZodTransform<string, string>>]>, import("zod").ZodPipe<import("zod").ZodUnion<readonly [import("zod").ZodNumber, import("zod").ZodString]>, import("zod").ZodTransform<number, string | number>>>>;
    boreDiameter: import("zod").ZodDefault<import("zod").ZodPipe<import("zod").ZodUnion<readonly [import("zod").ZodNumber, import("zod").ZodPipe<import("zod").ZodString, import("zod").ZodTransform<string, string>>]>, import("zod").ZodPipe<import("zod").ZodUnion<readonly [import("zod").ZodNumber, import("zod").ZodString]>, import("zod").ZodTransform<number, string | number>>>>;
    hubDiameter: import("zod").ZodDefault<import("zod").ZodPipe<import("zod").ZodUnion<readonly [import("zod").ZodNumber, import("zod").ZodPipe<import("zod").ZodString, import("zod").ZodTransform<string, string>>]>, import("zod").ZodPipe<import("zod").ZodUnion<readonly [import("zod").ZodNumber, import("zod").ZodString]>, import("zod").ZodTransform<number, string | number>>>>;
    hubLength: import("zod").ZodDefault<import("zod").ZodPipe<import("zod").ZodUnion<readonly [import("zod").ZodNumber, import("zod").ZodPipe<import("zod").ZodString, import("zod").ZodTransform<string, string>>]>, import("zod").ZodPipe<import("zod").ZodUnion<readonly [import("zod").ZodNumber, import("zod").ZodString]>, import("zod").ZodTransform<number, string | number>>>>;
    phase: import("zod").ZodDefault<import("zod").ZodNumber>;
    segmentsPerTooth: import("zod").ZodDefault<import("zod").ZodNumber>;
    fn: import("zod").ZodLiteral<"helicalgear">;
}, import("zod/v4/core").$strict>>;
export declare function register(registry: ModelRegistry): void;
