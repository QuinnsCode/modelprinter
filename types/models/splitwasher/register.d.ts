import { type ModelRegistry } from "../../model-registry";
export declare const model: import("../..").ModelRegistration<"splitwasher", import("zod").ZodObject<{
    innerDiameter: import("zod").ZodPipe<import("zod").ZodUnion<readonly [import("zod").ZodNumber, import("zod").ZodString]>, import("zod").ZodPipe<import("zod").ZodUnion<readonly [import("zod").ZodNumber, import("zod").ZodString]>, import("zod").ZodTransform<number, string | number>>>;
    outerDiameter: import("zod").ZodPipe<import("zod").ZodUnion<readonly [import("zod").ZodNumber, import("zod").ZodString]>, import("zod").ZodPipe<import("zod").ZodUnion<readonly [import("zod").ZodNumber, import("zod").ZodString]>, import("zod").ZodTransform<number, string | number>>>;
    thickness: import("zod").ZodPipe<import("zod").ZodUnion<readonly [import("zod").ZodNumber, import("zod").ZodString]>, import("zod").ZodPipe<import("zod").ZodUnion<readonly [import("zod").ZodNumber, import("zod").ZodString]>, import("zod").ZodTransform<number, string | number>>>;
    rise: import("zod").ZodPipe<import("zod").ZodUnion<readonly [import("zod").ZodNumber, import("zod").ZodString]>, import("zod").ZodPipe<import("zod").ZodUnion<readonly [import("zod").ZodNumber, import("zod").ZodString]>, import("zod").ZodTransform<number, string | number>>>;
    gapAngle: import("zod").ZodNumber;
    rectangular: import("zod").ZodDefault<import("zod").ZodLiteral<true>>;
    leftHanded: import("zod").ZodDefault<import("zod").ZodBoolean>;
    fn: import("zod").ZodLiteral<"splitwasher">;
}, import("zod/v4/core").$strict>>;
export declare function register(registry: ModelRegistry): void;
