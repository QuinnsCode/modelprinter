import { z } from "zod";
/** ISO metric coarse pitches; across-flats defaults are generic visual envelopes. */
export declare const femaleStandoffMetricDimensions: {
    readonly M2: {
        readonly diameter: 2;
        readonly threadPitch: 0.4;
        readonly acrossFlats: 4;
    };
    readonly "M2.5": {
        readonly diameter: 2.5;
        readonly threadPitch: 0.45;
        readonly acrossFlats: 5;
    };
    readonly M3: {
        readonly diameter: 3;
        readonly threadPitch: 0.5;
        readonly acrossFlats: 5.5;
    };
    readonly M4: {
        readonly diameter: 4;
        readonly threadPitch: 0.7;
        readonly acrossFlats: 7;
    };
    readonly M5: {
        readonly diameter: 5;
        readonly threadPitch: 0.8;
        readonly acrossFlats: 8;
    };
    readonly M6: {
        readonly diameter: 6;
        readonly threadPitch: 1;
        readonly acrossFlats: 10;
    };
    readonly M8: {
        readonly diameter: 8;
        readonly threadPitch: 1.25;
        readonly acrossFlats: 13;
    };
    readonly M10: {
        readonly diameter: 10;
        readonly threadPitch: 1.5;
        readonly acrossFlats: 17;
    };
    readonly M12: {
        readonly diameter: 12;
        readonly threadPitch: 1.75;
        readonly acrossFlats: 19;
    };
};
export declare const femaleStandoffModelPropsSchema: z.ZodPipe<z.ZodObject<{
    metricSize: z.ZodDefault<z.ZodEnum<{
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
    acrossFlats: z.ZodOptional<z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>]>, z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>, z.ZodTransform<number, string | number>>>>;
    length: z.ZodDefault<z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>]>, z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>, z.ZodTransform<number, string | number>>>>;
    threadPitch: z.ZodOptional<z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>]>, z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>, z.ZodTransform<number, string | number>>>>;
    hex: z.ZodDefault<z.ZodLiteral<true>>;
    threadedThrough: z.ZodDefault<z.ZodLiteral<true>>;
    leftHand: z.ZodDefault<z.ZodBoolean>;
    showThreads: z.ZodDefault<z.ZodBoolean>;
    endChamfer: z.ZodOptional<z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>]>, z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>, z.ZodTransform<number, string | number>>>>;
}, z.core.$strict>, z.ZodTransform<{
    metricSize: "M3" | "M4" | "M5" | "M6" | "M2" | "M2.5" | "M8" | "M10" | "M12";
    length: number;
    hex: true;
    threadedThrough: true;
    leftHand: boolean;
    showThreads: boolean;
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
    acrossFlats?: number | undefined;
    threadPitch?: number | undefined;
    endChamfer?: number | undefined;
}>>;
export declare const femaleStandoffModelDefinitionSchema: z.ZodPipe<z.ZodObject<{
    metricSize: z.ZodDefault<z.ZodEnum<{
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
    acrossFlats: z.ZodOptional<z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>]>, z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>, z.ZodTransform<number, string | number>>>>;
    length: z.ZodDefault<z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>]>, z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>, z.ZodTransform<number, string | number>>>>;
    threadPitch: z.ZodOptional<z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>]>, z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>, z.ZodTransform<number, string | number>>>>;
    hex: z.ZodDefault<z.ZodLiteral<true>>;
    threadedThrough: z.ZodDefault<z.ZodLiteral<true>>;
    leftHand: z.ZodDefault<z.ZodBoolean>;
    showThreads: z.ZodDefault<z.ZodBoolean>;
    endChamfer: z.ZodOptional<z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>]>, z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>, z.ZodTransform<number, string | number>>>>;
    fn: z.ZodLiteral<"femalestandoff">;
}, z.core.$strict>, z.ZodTransform<{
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
}>>;
export type FemaleStandoffModelPropsInput = z.input<typeof femaleStandoffModelPropsSchema>;
export type FemaleStandoffModelProps = z.output<typeof femaleStandoffModelPropsSchema>;
export type FemaleStandoffModelDefinition = z.output<typeof femaleStandoffModelDefinitionSchema>;
/** All dimensions are millimeters. The threaded bore passes through Z=0..length. */
export declare function getFemaleStandoffDimensions(input: FemaleStandoffModelPropsInput): {
    diameter: 2 | 4 | 6 | 3 | 8 | 5 | 10 | 12 | 2.5;
    boreMinorDiameter: number;
    mouthDiameter: number;
    boreChamferDepth: number;
    acrossFlats: number;
    acrossCorners: number;
    endAcrossFlats: number;
    endChamfer: number;
    length: number;
    threadPitch: number;
    threadDepth: number;
    bearingZ: number;
    topZ: number;
};
