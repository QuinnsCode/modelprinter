import { type ModelRegistry } from "../../model-registry";
export declare const model: import("../..").ModelRegistration<"threadedrod", import("zod").ZodPipe<import("zod").ZodObject<{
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
        M16: "M16";
        M20: "M20";
    }>;
    length: import("zod").ZodPipe<import("zod").ZodUnion<readonly [import("zod").ZodNumber, import("zod").ZodPipe<import("zod").ZodString, import("zod").ZodTransform<string, string>>]>, import("zod").ZodPipe<import("zod").ZodUnion<readonly [import("zod").ZodNumber, import("zod").ZodString]>, import("zod").ZodTransform<number, string | number>>>;
    chamfer: import("zod").ZodDefault<import("zod").ZodPipe<import("zod").ZodUnion<readonly [import("zod").ZodNumber, import("zod").ZodPipe<import("zod").ZodString, import("zod").ZodTransform<string, string>>]>, import("zod").ZodPipe<import("zod").ZodUnion<readonly [import("zod").ZodNumber, import("zod").ZodString]>, import("zod").ZodTransform<number, string | number>>>>;
    threadPitch: import("zod").ZodOptional<import("zod").ZodPipe<import("zod").ZodUnion<readonly [import("zod").ZodNumber, import("zod").ZodPipe<import("zod").ZodString, import("zod").ZodTransform<string, string>>]>, import("zod").ZodPipe<import("zod").ZodUnion<readonly [import("zod").ZodNumber, import("zod").ZodString]>, import("zod").ZodTransform<number, string | number>>>>;
    leftHand: import("zod").ZodDefault<import("zod").ZodBoolean>;
    fn: import("zod").ZodLiteral<"threadedrod">;
}, import("zod/v4/core").$strict>, import("zod").ZodTransform<{
    threadPitch: number;
    metricSize: "M3" | "M4" | "M5" | "M6" | "M2" | "M2.5" | "M8" | "M10" | "M12" | "M16" | "M20";
    length: number;
    chamfer: number;
    leftHand: boolean;
    fn: "threadedrod";
}, {
    metricSize: "M3" | "M4" | "M5" | "M6" | "M2" | "M2.5" | "M8" | "M10" | "M12" | "M16" | "M20";
    length: number;
    chamfer: number;
    leftHand: boolean;
    fn: "threadedrod";
    threadPitch?: number | undefined;
}>>>;
export declare function register(registry: ModelRegistry): void;
