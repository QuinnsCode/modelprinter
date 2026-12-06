import { z } from "zod";
/** ISO 7380-1:2022 Table 1, nominal/max envelopes and minimum socket depth.
 * https://cdn.standards.iteh.ai/samples/78699/a175805085534f98983d6c8aa583a5b0/ISO-7380-1-2022.pdf
 * Reference thread lengths b: Fuller Fasteners ISO 7380-1 table, accessed 2026-10-05.
 * https://fullerfasteners.com/tech/iso-7380-1-specifications-hex-socket-button-head-screws/
 * See docs/button-screw.md for the fixed contour and visualization simplifications.
 */
export declare const buttonScrewDimensions: {
    readonly M3: {
        readonly diameter: 3;
        readonly threadPitch: 0.5;
        readonly headDiameter: 5.7;
        readonly headHeight: 1.65;
        readonly crownFlatDiameter: 2.6;
        readonly crownRadius: 3.5;
        readonly socketWidth: 2;
        readonly socketDepth: 1.04;
        readonly underHeadRadius: 0.3;
        readonly referenceThreadLength: 18;
    };
    readonly M4: {
        readonly diameter: 4;
        readonly threadPitch: 0.7;
        readonly headDiameter: 7.6;
        readonly headHeight: 2.2;
        readonly crownFlatDiameter: 3.8;
        readonly crownRadius: 4.4;
        readonly socketWidth: 2.5;
        readonly socketDepth: 1.3;
        readonly underHeadRadius: 0.4;
        readonly referenceThreadLength: 20;
    };
    readonly M5: {
        readonly diameter: 5;
        readonly threadPitch: 0.8;
        readonly headDiameter: 9.5;
        readonly headHeight: 2.75;
        readonly crownFlatDiameter: 5;
        readonly crownRadius: 5.5;
        readonly socketWidth: 3;
        readonly socketDepth: 1.56;
        readonly underHeadRadius: 0.45;
        readonly referenceThreadLength: 22;
    };
    readonly M6: {
        readonly diameter: 6;
        readonly threadPitch: 1;
        readonly headDiameter: 10.5;
        readonly headHeight: 3.3;
        readonly crownFlatDiameter: 6;
        readonly crownRadius: 5.9;
        readonly socketWidth: 4;
        readonly socketDepth: 2.08;
        readonly underHeadRadius: 0.5;
        readonly referenceThreadLength: 24;
    };
};
export declare const buttonScrewMetricSizeSchema: z.ZodEnum<{
    M3: "M3";
    M4: "M4";
    M5: "M5";
    M6: "M6";
}>;
export declare const buttonScrewModelPropsSchema: z.ZodPipe<z.ZodObject<{
    iso73801: z.ZodDefault<z.ZodLiteral<true>>;
    metricSize: z.ZodEnum<{
        M3: "M3";
        M4: "M4";
        M5: "M5";
        M6: "M6";
    }>;
    length: z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>]>, z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>, z.ZodTransform<number, string | number>>>;
    hexSocket: z.ZodDefault<z.ZodLiteral<true>>;
    fullThread: z.ZodDefault<z.ZodLiteral<true>>;
    threadPitch: z.ZodOptional<z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>]>, z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>, z.ZodTransform<number, string | number>>>>;
    leftHanded: z.ZodDefault<z.ZodLiteral<false>>;
    threadClass: z.ZodDefault<z.ZodLiteral<"6g">>;
    showThreads: z.ZodDefault<z.ZodBoolean>;
}, z.core.$strict>, z.ZodTransform<{
    iso73801: true;
    metricSize: "M3" | "M4" | "M5" | "M6";
    length: number;
    hexSocket: true;
    fullThread: true;
    leftHanded: false;
    threadClass: "6g";
    showThreads: boolean;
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
    threadPitch?: number | undefined;
}>>;
export declare const buttonScrewModelDefinitionSchema: z.ZodPipe<z.ZodObject<{
    iso73801: z.ZodDefault<z.ZodLiteral<true>>;
    metricSize: z.ZodEnum<{
        M3: "M3";
        M4: "M4";
        M5: "M5";
        M6: "M6";
    }>;
    length: z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>]>, z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>, z.ZodTransform<number, string | number>>>;
    hexSocket: z.ZodDefault<z.ZodLiteral<true>>;
    fullThread: z.ZodDefault<z.ZodLiteral<true>>;
    threadPitch: z.ZodOptional<z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>]>, z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>, z.ZodTransform<number, string | number>>>>;
    leftHanded: z.ZodDefault<z.ZodLiteral<false>>;
    threadClass: z.ZodDefault<z.ZodLiteral<"6g">>;
    showThreads: z.ZodDefault<z.ZodBoolean>;
    fn: z.ZodLiteral<"buttonscrew">;
}, z.core.$strict>, z.ZodTransform<{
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
}>>;
export type ButtonScrewModelPropsInput = z.input<typeof buttonScrewModelPropsSchema>;
export type ButtonScrewModelProps = z.output<typeof buttonScrewModelPropsSchema>;
export type ButtonScrewModelDefinition = z.output<typeof buttonScrewModelDefinitionSchema>;
/** Resolved lengths in mm; the head bearing plane is z=0 and tip is z=-length. */
export declare function getButtonScrewDimensions(input: ButtonScrewModelPropsInput): {
    length: number;
    overallLength: number;
    crownArcCenterR: number;
    crownArcCenterZ: number;
    threadMinorDiameter: number;
    threadPitchDiameter: number;
    threadRunoutLength: 1 | 0.5 | 0.7 | 0.8;
    tipChamfer: number;
    bearingZ: number;
    tipZ: number;
    topZ: 1.65 | 2.2 | 2.75 | 3.3;
    diameter: 3;
    threadPitch: 0.5;
    headDiameter: 5.7;
    headHeight: 1.65;
    crownFlatDiameter: 2.6;
    crownRadius: 3.5;
    socketWidth: 2;
    socketDepth: 1.04;
    underHeadRadius: 0.3;
    referenceThreadLength: 18;
} | {
    length: number;
    overallLength: number;
    crownArcCenterR: number;
    crownArcCenterZ: number;
    threadMinorDiameter: number;
    threadPitchDiameter: number;
    threadRunoutLength: 1 | 0.5 | 0.7 | 0.8;
    tipChamfer: number;
    bearingZ: number;
    tipZ: number;
    topZ: 1.65 | 2.2 | 2.75 | 3.3;
    diameter: 4;
    threadPitch: 0.7;
    headDiameter: 7.6;
    headHeight: 2.2;
    crownFlatDiameter: 3.8;
    crownRadius: 4.4;
    socketWidth: 2.5;
    socketDepth: 1.3;
    underHeadRadius: 0.4;
    referenceThreadLength: 20;
} | {
    length: number;
    overallLength: number;
    crownArcCenterR: number;
    crownArcCenterZ: number;
    threadMinorDiameter: number;
    threadPitchDiameter: number;
    threadRunoutLength: 1 | 0.5 | 0.7 | 0.8;
    tipChamfer: number;
    bearingZ: number;
    tipZ: number;
    topZ: 1.65 | 2.2 | 2.75 | 3.3;
    diameter: 5;
    threadPitch: 0.8;
    headDiameter: 9.5;
    headHeight: 2.75;
    crownFlatDiameter: 5;
    crownRadius: 5.5;
    socketWidth: 3;
    socketDepth: 1.56;
    underHeadRadius: 0.45;
    referenceThreadLength: 22;
} | {
    length: number;
    overallLength: number;
    crownArcCenterR: number;
    crownArcCenterZ: number;
    threadMinorDiameter: number;
    threadPitchDiameter: number;
    threadRunoutLength: 1 | 0.5 | 0.7 | 0.8;
    tipChamfer: number;
    bearingZ: number;
    tipZ: number;
    topZ: 1.65 | 2.2 | 2.75 | 3.3;
    diameter: 6;
    threadPitch: 1;
    headDiameter: 10.5;
    headHeight: 3.3;
    crownFlatDiameter: 6;
    crownRadius: 5.9;
    socketWidth: 4;
    socketDepth: 2.08;
    underHeadRadius: 0.5;
    referenceThreadLength: 24;
};
