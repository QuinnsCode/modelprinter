import { type ModelRegistry } from "../../model-registry";
export declare const model: import("../..").ModelRegistration<"sheetmetal", import("zod").ZodPipe<import("zod").ZodObject<{
    plate: import("zod").ZodDefault<import("zod").ZodBoolean>;
    angle: import("zod").ZodDefault<import("zod").ZodBoolean>;
    channel: import("zod").ZodDefault<import("zod").ZodBoolean>;
    width: import("zod").ZodPipe<import("zod").ZodUnion<readonly [import("zod").ZodNumber, import("zod").ZodString]>, import("zod").ZodTransform<number, string | number>>;
    baseLength: import("zod").ZodPipe<import("zod").ZodUnion<readonly [import("zod").ZodNumber, import("zod").ZodString]>, import("zod").ZodTransform<number, string | number>>;
    flangeHeight: import("zod").ZodDefault<import("zod").ZodPipe<import("zod").ZodUnion<readonly [import("zod").ZodNumber, import("zod").ZodString]>, import("zod").ZodTransform<number, string | number>>>;
    thickness: import("zod").ZodDefault<import("zod").ZodPipe<import("zod").ZodUnion<readonly [import("zod").ZodNumber, import("zod").ZodString]>, import("zod").ZodTransform<number, string | number>>>;
    insideBendRadius: import("zod").ZodDefault<import("zod").ZodPipe<import("zod").ZodUnion<readonly [import("zod").ZodNumber, import("zod").ZodString]>, import("zod").ZodTransform<number, string | number>>>;
    holes: import("zod").ZodDefault<import("zod").ZodArray<import("zod").ZodUnion<readonly [import("zod").ZodObject<{
        round: import("zod").ZodLiteral<true>;
        slot: import("zod").ZodDefault<import("zod").ZodLiteral<false>>;
        diameter: import("zod").ZodPipe<import("zod").ZodUnion<readonly [import("zod").ZodNumber, import("zod").ZodString]>, import("zod").ZodTransform<number, string | number>>;
        panel: import("zod").ZodEnum<{
            right: "right";
            left: "left";
            base: "base";
        }>;
        u: import("zod").ZodPipe<import("zod").ZodUnion<readonly [import("zod").ZodNumber, import("zod").ZodString]>, import("zod").ZodTransform<number, string | number>>;
        v: import("zod").ZodPipe<import("zod").ZodUnion<readonly [import("zod").ZodNumber, import("zod").ZodString]>, import("zod").ZodTransform<number, string | number>>;
    }, import("zod/v4/core").$strict>, import("zod").ZodObject<{
        round: import("zod").ZodDefault<import("zod").ZodLiteral<false>>;
        slot: import("zod").ZodLiteral<true>;
        length: import("zod").ZodPipe<import("zod").ZodUnion<readonly [import("zod").ZodNumber, import("zod").ZodString]>, import("zod").ZodTransform<number, string | number>>;
        width: import("zod").ZodPipe<import("zod").ZodUnion<readonly [import("zod").ZodNumber, import("zod").ZodString]>, import("zod").ZodTransform<number, string | number>>;
        axis: import("zod").ZodDefault<import("zod").ZodEnum<{
            u: "u";
            v: "v";
        }>>;
        panel: import("zod").ZodEnum<{
            right: "right";
            left: "left";
            base: "base";
        }>;
        u: import("zod").ZodPipe<import("zod").ZodUnion<readonly [import("zod").ZodNumber, import("zod").ZodString]>, import("zod").ZodTransform<number, string | number>>;
        v: import("zod").ZodPipe<import("zod").ZodUnion<readonly [import("zod").ZodNumber, import("zod").ZodString]>, import("zod").ZodTransform<number, string | number>>;
    }, import("zod/v4/core").$strict>]>>>;
    fn: import("zod").ZodLiteral<"sheetmetal">;
}, import("zod/v4/core").$strict>, import("zod").ZodTransform<{
    plate: boolean;
    angle: boolean;
    channel: boolean;
    width: number;
    baseLength: number;
    flangeHeight: number;
    thickness: number;
    insideBendRadius: number;
    holes: ({
        round: true;
        slot: false;
        diameter: number;
        panel: "right" | "left" | "base";
        u: number;
        v: number;
    } | {
        round: false;
        slot: true;
        length: number;
        width: number;
        axis: "u" | "v";
        panel: "right" | "left" | "base";
        u: number;
        v: number;
    })[];
    fn: "sheetmetal";
}, {
    plate: boolean;
    angle: boolean;
    channel: boolean;
    width: number;
    baseLength: number;
    flangeHeight: number;
    thickness: number;
    insideBendRadius: number;
    holes: ({
        round: true;
        slot: false;
        diameter: number;
        panel: "right" | "left" | "base";
        u: number;
        v: number;
    } | {
        round: false;
        slot: true;
        length: number;
        width: number;
        axis: "u" | "v";
        panel: "right" | "left" | "base";
        u: number;
        v: number;
    })[];
    fn: "sheetmetal";
}>>>;
export declare function register(registry: ModelRegistry): void;
