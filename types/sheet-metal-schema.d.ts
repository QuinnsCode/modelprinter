import { z } from "zod";
export declare const sheetMetalHoleSchema: z.ZodUnion<readonly [z.ZodObject<{
    round: z.ZodLiteral<true>;
    slot: z.ZodDefault<z.ZodLiteral<false>>;
    diameter: z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>, z.ZodTransform<number, string | number>>;
    panel: z.ZodEnum<{
        right: "right";
        left: "left";
        base: "base";
    }>;
    u: z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>, z.ZodTransform<number, string | number>>;
    v: z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>, z.ZodTransform<number, string | number>>;
}, z.core.$strict>, z.ZodObject<{
    round: z.ZodDefault<z.ZodLiteral<false>>;
    slot: z.ZodLiteral<true>;
    length: z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>, z.ZodTransform<number, string | number>>;
    width: z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>, z.ZodTransform<number, string | number>>;
    axis: z.ZodDefault<z.ZodEnum<{
        u: "u";
        v: "v";
    }>>;
    panel: z.ZodEnum<{
        right: "right";
        left: "left";
        base: "base";
    }>;
    u: z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>, z.ZodTransform<number, string | number>>;
    v: z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>, z.ZodTransform<number, string | number>>;
}, z.core.$strict>]>;
export declare const sheetMetalModelPropsSchema: z.ZodPipe<z.ZodObject<{
    plate: z.ZodDefault<z.ZodBoolean>;
    angle: z.ZodDefault<z.ZodBoolean>;
    channel: z.ZodDefault<z.ZodBoolean>;
    width: z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>, z.ZodTransform<number, string | number>>;
    baseLength: z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>, z.ZodTransform<number, string | number>>;
    flangeHeight: z.ZodDefault<z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>, z.ZodTransform<number, string | number>>>;
    thickness: z.ZodDefault<z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>, z.ZodTransform<number, string | number>>>;
    insideBendRadius: z.ZodDefault<z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>, z.ZodTransform<number, string | number>>>;
    holes: z.ZodDefault<z.ZodArray<z.ZodUnion<readonly [z.ZodObject<{
        round: z.ZodLiteral<true>;
        slot: z.ZodDefault<z.ZodLiteral<false>>;
        diameter: z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>, z.ZodTransform<number, string | number>>;
        panel: z.ZodEnum<{
            right: "right";
            left: "left";
            base: "base";
        }>;
        u: z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>, z.ZodTransform<number, string | number>>;
        v: z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>, z.ZodTransform<number, string | number>>;
    }, z.core.$strict>, z.ZodObject<{
        round: z.ZodDefault<z.ZodLiteral<false>>;
        slot: z.ZodLiteral<true>;
        length: z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>, z.ZodTransform<number, string | number>>;
        width: z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>, z.ZodTransform<number, string | number>>;
        axis: z.ZodDefault<z.ZodEnum<{
            u: "u";
            v: "v";
        }>>;
        panel: z.ZodEnum<{
            right: "right";
            left: "left";
            base: "base";
        }>;
        u: z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>, z.ZodTransform<number, string | number>>;
        v: z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>, z.ZodTransform<number, string | number>>;
    }, z.core.$strict>]>>>;
}, z.core.$strict>, z.ZodTransform<{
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
}>>;
export declare const sheetMetalModelDefinitionSchema: z.ZodPipe<z.ZodObject<{
    plate: z.ZodDefault<z.ZodBoolean>;
    angle: z.ZodDefault<z.ZodBoolean>;
    channel: z.ZodDefault<z.ZodBoolean>;
    width: z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>, z.ZodTransform<number, string | number>>;
    baseLength: z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>, z.ZodTransform<number, string | number>>;
    flangeHeight: z.ZodDefault<z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>, z.ZodTransform<number, string | number>>>;
    thickness: z.ZodDefault<z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>, z.ZodTransform<number, string | number>>>;
    insideBendRadius: z.ZodDefault<z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>, z.ZodTransform<number, string | number>>>;
    holes: z.ZodDefault<z.ZodArray<z.ZodUnion<readonly [z.ZodObject<{
        round: z.ZodLiteral<true>;
        slot: z.ZodDefault<z.ZodLiteral<false>>;
        diameter: z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>, z.ZodTransform<number, string | number>>;
        panel: z.ZodEnum<{
            right: "right";
            left: "left";
            base: "base";
        }>;
        u: z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>, z.ZodTransform<number, string | number>>;
        v: z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>, z.ZodTransform<number, string | number>>;
    }, z.core.$strict>, z.ZodObject<{
        round: z.ZodDefault<z.ZodLiteral<false>>;
        slot: z.ZodLiteral<true>;
        length: z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>, z.ZodTransform<number, string | number>>;
        width: z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>, z.ZodTransform<number, string | number>>;
        axis: z.ZodDefault<z.ZodEnum<{
            u: "u";
            v: "v";
        }>>;
        panel: z.ZodEnum<{
            right: "right";
            left: "left";
            base: "base";
        }>;
        u: z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>, z.ZodTransform<number, string | number>>;
        v: z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>, z.ZodTransform<number, string | number>>;
    }, z.core.$strict>]>>>;
    fn: z.ZodLiteral<"sheetmetal">;
}, z.core.$strict>, z.ZodTransform<{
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
}>>;
export type SheetMetalModelPropsInput = z.input<typeof sheetMetalModelPropsSchema>;
export type SheetMetalModelProps = z.output<typeof sheetMetalModelPropsSchema>;
export type SheetMetalHole = z.output<typeof sheetMetalHoleSchema>;
