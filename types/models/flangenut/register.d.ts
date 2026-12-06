import { type ModelRegistry } from "../../model-registry";
export declare const model: import("../..").ModelRegistration<"flangenut", import("zod").ZodPipe<import("zod").ZodObject<{
    iso4161: import("zod").ZodDefault<import("zod").ZodLiteral<true>>;
    metricSize: import("zod").ZodEnum<{
        M5: "M5";
        M6: "M6";
        M8: "M8";
        M10: "M10";
        M12: "M12";
        M14: "M14";
        M16: "M16";
        M20: "M20";
    }>;
    plainFace: import("zod").ZodDefault<import("zod").ZodLiteral<true>>;
    threadPitch: import("zod").ZodOptional<import("zod").ZodPipe<import("zod").ZodUnion<readonly [import("zod").ZodNumber, import("zod").ZodPipe<import("zod").ZodString, import("zod").ZodTransform<string, string>>]>, import("zod").ZodPipe<import("zod").ZodUnion<readonly [import("zod").ZodNumber, import("zod").ZodString]>, import("zod").ZodTransform<number, string | number>>>>;
    rightHanded: import("zod").ZodDefault<import("zod").ZodLiteral<true>>;
    threadClass: import("zod").ZodDefault<import("zod").ZodLiteral<"6H">>;
    showThreads: import("zod").ZodDefault<import("zod").ZodBoolean>;
    fn: import("zod").ZodLiteral<"flangenut">;
}, import("zod/v4/core").$strict>, import("zod").ZodTransform<{
    iso4161: true;
    metricSize: "M5" | "M6" | "M8" | "M10" | "M12" | "M14" | "M16" | "M20";
    plainFace: true;
    rightHanded: true;
    threadClass: "6H";
    showThreads: boolean;
    fn: "flangenut";
    threadPitch?: number | undefined;
} & {
    threadPitch: 2 | 1 | 0.8 | 1.5 | 2.5 | 1.25 | 1.75;
}, {
    iso4161: true;
    metricSize: "M5" | "M6" | "M8" | "M10" | "M12" | "M14" | "M16" | "M20";
    plainFace: true;
    rightHanded: true;
    threadClass: "6H";
    showThreads: boolean;
    fn: "flangenut";
    threadPitch?: number | undefined;
}>>>;
export declare function register(registry: ModelRegistry): void;
