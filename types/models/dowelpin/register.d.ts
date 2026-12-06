import { type ModelRegistry } from "../../model-registry";
export declare const model: import("../..").ModelRegistration<"dowelpin", import("zod").ZodPipe<import("zod").ZodObject<{
    iso8734: import("zod").ZodDefault<import("zod").ZodLiteral<true>>;
    diameter: import("zod").ZodPipe<import("zod").ZodUnion<readonly [import("zod").ZodNumber, import("zod").ZodPipe<import("zod").ZodString, import("zod").ZodTransform<string, string>>]>, import("zod").ZodPipe<import("zod").ZodUnion<readonly [import("zod").ZodNumber, import("zod").ZodString]>, import("zod").ZodTransform<number, string | number>>>;
    length: import("zod").ZodPipe<import("zod").ZodUnion<readonly [import("zod").ZodNumber, import("zod").ZodPipe<import("zod").ZodString, import("zod").ZodTransform<string, string>>]>, import("zod").ZodPipe<import("zod").ZodUnion<readonly [import("zod").ZodNumber, import("zod").ZodString]>, import("zod").ZodTransform<number, string | number>>>;
    endLeadLength: import("zod").ZodOptional<import("zod").ZodPipe<import("zod").ZodUnion<readonly [import("zod").ZodNumber, import("zod").ZodPipe<import("zod").ZodString, import("zod").ZodTransform<string, string>>]>, import("zod").ZodPipe<import("zod").ZodUnion<readonly [import("zod").ZodNumber, import("zod").ZodString]>, import("zod").ZodTransform<number, string | number>>>>;
    endLeadAngle: import("zod").ZodOptional<import("zod").ZodNumber>;
    fn: import("zod").ZodLiteral<"dowelpin">;
}, import("zod/v4/core").$strict>, import("zod").ZodTransform<{
    iso8734: true;
    diameter: number;
    length: number;
    fn: "dowelpin";
    endLeadLength?: number | undefined;
    endLeadAngle?: number | undefined;
} & {
    diameter: number;
    length: 4 | 6 | 3 | 8 | 30 | 45 | 60 | 5 | 10 | 90 | 24 | 20 | 12 | 32 | 16 | 22 | 50 | 40 | 80 | 14 | 100 | 26 | 28 | 35 | 55 | 65 | 70 | 75 | 85 | 95;
    endLeadLength: 2 | 3 | 0.5 | 0.2 | 0.35 | 0.8 | 3.5 | 0.4 | 1.6 | 2.5 | 1.2 | 0.3 | 0.63;
    endLeadAngle: 15;
}, {
    iso8734: true;
    diameter: number;
    length: number;
    fn: "dowelpin";
    endLeadLength?: number | undefined;
    endLeadAngle?: number | undefined;
}>>>;
export declare function register(registry: ModelRegistry): void;
