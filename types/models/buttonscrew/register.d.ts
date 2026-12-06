import { type ModelRegistry } from "../../model-registry";
export declare const model: import("../..").ModelRegistration<"buttonscrew", import("zod").ZodPipe<import("zod").ZodObject<{
    iso73801: import("zod").ZodDefault<import("zod").ZodLiteral<true>>;
    metricSize: import("zod").ZodEnum<{
        M3: "M3";
        M4: "M4";
        M5: "M5";
        M6: "M6";
    }>;
    length: import("zod").ZodPipe<import("zod").ZodUnion<readonly [import("zod").ZodNumber, import("zod").ZodPipe<import("zod").ZodString, import("zod").ZodTransform<string, string>>]>, import("zod").ZodPipe<import("zod").ZodUnion<readonly [import("zod").ZodNumber, import("zod").ZodString]>, import("zod").ZodTransform<number, string | number>>>;
    hexSocket: import("zod").ZodDefault<import("zod").ZodLiteral<true>>;
    fullThread: import("zod").ZodDefault<import("zod").ZodLiteral<true>>;
    threadPitch: import("zod").ZodOptional<import("zod").ZodPipe<import("zod").ZodUnion<readonly [import("zod").ZodNumber, import("zod").ZodPipe<import("zod").ZodString, import("zod").ZodTransform<string, string>>]>, import("zod").ZodPipe<import("zod").ZodUnion<readonly [import("zod").ZodNumber, import("zod").ZodString]>, import("zod").ZodTransform<number, string | number>>>>;
    leftHanded: import("zod").ZodDefault<import("zod").ZodLiteral<false>>;
    threadClass: import("zod").ZodDefault<import("zod").ZodLiteral<"6g">>;
    showThreads: import("zod").ZodDefault<import("zod").ZodBoolean>;
    fn: import("zod").ZodLiteral<"buttonscrew">;
}, import("zod/v4/core").$strict>, import("zod").ZodTransform<{
    iso73801: true;
    metricSize: "M3" | "M4" | "M5" | "M6";
    length: number;
    hexSocket: true;
    fullThread: true;
    leftHanded: false;
    threadClass: "6g";
    showThreads: boolean;
    fn: "buttonscrew";
    threadPitch?: number | undefined;
} & {
    threadPitch: 1 | 0.5 | 0.7 | 0.8;
}, {
    iso73801: true;
    metricSize: "M3" | "M4" | "M5" | "M6";
    length: number;
    hexSocket: true;
    fullThread: true;
    leftHanded: false;
    threadClass: "6g";
    showThreads: boolean;
    fn: "buttonscrew";
    threadPitch?: number | undefined;
}>>>;
export declare function register(registry: ModelRegistry): void;
