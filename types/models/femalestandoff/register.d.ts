import { type ModelRegistry } from "../../model-registry";
export declare const model: import("../..").ModelRegistration<"femalestandoff", import("zod").ZodPipe<import("zod").ZodObject<{
    metricSize: import("zod").ZodDefault<import("zod").ZodEnum<{
        M3: "M3";
        M4: "M4";
        M5: "M5";
        M6: "M6";
        M2: "M2";
        "M2.5": "M2.5";
        M8: "M8";
        M10: "M10";
        M12: "M12";
    }>>;
    acrossFlats: import("zod").ZodOptional<import("zod").ZodPipe<import("zod").ZodUnion<readonly [import("zod").ZodNumber, import("zod").ZodPipe<import("zod").ZodString, import("zod").ZodTransform<string, string>>]>, import("zod").ZodPipe<import("zod").ZodUnion<readonly [import("zod").ZodNumber, import("zod").ZodString]>, import("zod").ZodTransform<number, string | number>>>>;
    length: import("zod").ZodDefault<import("zod").ZodPipe<import("zod").ZodUnion<readonly [import("zod").ZodNumber, import("zod").ZodPipe<import("zod").ZodString, import("zod").ZodTransform<string, string>>]>, import("zod").ZodPipe<import("zod").ZodUnion<readonly [import("zod").ZodNumber, import("zod").ZodString]>, import("zod").ZodTransform<number, string | number>>>>;
    threadPitch: import("zod").ZodOptional<import("zod").ZodPipe<import("zod").ZodUnion<readonly [import("zod").ZodNumber, import("zod").ZodPipe<import("zod").ZodString, import("zod").ZodTransform<string, string>>]>, import("zod").ZodPipe<import("zod").ZodUnion<readonly [import("zod").ZodNumber, import("zod").ZodString]>, import("zod").ZodTransform<number, string | number>>>>;
    hex: import("zod").ZodDefault<import("zod").ZodLiteral<true>>;
    threadedThrough: import("zod").ZodDefault<import("zod").ZodLiteral<true>>;
    leftHand: import("zod").ZodDefault<import("zod").ZodBoolean>;
    showThreads: import("zod").ZodDefault<import("zod").ZodBoolean>;
    endChamfer: import("zod").ZodOptional<import("zod").ZodPipe<import("zod").ZodUnion<readonly [import("zod").ZodNumber, import("zod").ZodPipe<import("zod").ZodString, import("zod").ZodTransform<string, string>>]>, import("zod").ZodPipe<import("zod").ZodUnion<readonly [import("zod").ZodNumber, import("zod").ZodString]>, import("zod").ZodTransform<number, string | number>>>>;
    fn: import("zod").ZodLiteral<"femalestandoff">;
}, import("zod/v4/core").$strict>, import("zod").ZodTransform<{
    metricSize: "M3" | "M4" | "M5" | "M6" | "M2" | "M2.5" | "M8" | "M10" | "M12";
    length: number;
    hex: true;
    threadedThrough: true;
    leftHand: boolean;
    showThreads: boolean;
    fn: "femalestandoff";
    acrossFlats?: number | undefined;
    threadPitch?: number | undefined;
    endChamfer?: number | undefined;
} & {
    acrossFlats: number;
    threadPitch: number;
    endChamfer: number;
}, {
    metricSize: "M3" | "M4" | "M5" | "M6" | "M2" | "M2.5" | "M8" | "M10" | "M12";
    length: number;
    hex: true;
    threadedThrough: true;
    leftHand: boolean;
    showThreads: boolean;
    fn: "femalestandoff";
    acrossFlats?: number | undefined;
    threadPitch?: number | undefined;
    endChamfer?: number | undefined;
}>>>;
export declare function register(registry: ModelRegistry): void;
