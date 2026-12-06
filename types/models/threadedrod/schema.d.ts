import { z } from "zod";
/** Selected ISO metric coarse pitches in millimeters; not a tolerance table. */
export declare const threadedRodCoarsePitches: {
    readonly M2: 0.4;
    readonly "M2.5": 0.45;
    readonly M3: 0.5;
    readonly M4: 0.7;
    readonly M5: 0.8;
    readonly M6: 1;
    readonly M8: 1.25;
    readonly M10: 1.5;
    readonly M12: 1.75;
    readonly M16: 2;
    readonly M20: 2.5;
};
export declare const threadedRodMetricSizeSchema: z.ZodEnum<{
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
export declare const threadedRodModelPropsSchema: z.ZodPipe<z.ZodObject<{
    metricSize: z.ZodEnum<{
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
    length: z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>]>, z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>, z.ZodTransform<number, string | number>>>;
    chamfer: z.ZodDefault<z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>]>, z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>, z.ZodTransform<number, string | number>>>>;
    threadPitch: z.ZodOptional<z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>]>, z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>, z.ZodTransform<number, string | number>>>>;
    leftHand: z.ZodDefault<z.ZodBoolean>;
}, z.core.$strict>, z.ZodTransform<{
    threadPitch: number;
    metricSize: "M3" | "M4" | "M5" | "M6" | "M2" | "M2.5" | "M8" | "M10" | "M12" | "M16" | "M20";
    length: number;
    chamfer: number;
    leftHand: boolean;
}, {
    metricSize: "M3" | "M4" | "M5" | "M6" | "M2" | "M2.5" | "M8" | "M10" | "M12" | "M16" | "M20";
    length: number;
    chamfer: number;
    leftHand: boolean;
    threadPitch?: number | undefined;
}>>;
export declare const threadedRodModelDefinitionSchema: z.ZodPipe<z.ZodObject<{
    metricSize: z.ZodEnum<{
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
    length: z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>]>, z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>, z.ZodTransform<number, string | number>>>;
    chamfer: z.ZodDefault<z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>]>, z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>, z.ZodTransform<number, string | number>>>>;
    threadPitch: z.ZodOptional<z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>]>, z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>, z.ZodTransform<number, string | number>>>>;
    leftHand: z.ZodDefault<z.ZodBoolean>;
    fn: z.ZodLiteral<"threadedrod">;
}, z.core.$strict>, z.ZodTransform<{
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
}>>;
export type ThreadedRodModelPropsInput = z.input<typeof threadedRodModelPropsSchema>;
export type ThreadedRodModelProps = z.output<typeof threadedRodModelPropsSchema>;
export type ThreadedRodModelDefinition = z.output<typeof threadedRodModelDefinitionSchema>;
/** Nominal 60-degree ISO external thread profile, without tolerances or runout. */
export declare function getThreadedRodDimensions(input: ThreadedRodModelPropsInput): {
    diameter: number;
    length: number;
    threadPitch: number;
    pitchDiameter: number;
    minorDiameter: number;
    endDiameter: number;
};
