import { z } from "zod";
/** ISO 8734:1997 Table 1 approximate axial end-lead lengths c, in millimeters.
 * Figure 1 uses an approximately 15-degree end lead; optional rounded/dimpled
 * manufacturer ends are not represented. See docs/dowel-pin.md.
 */
export declare const dowelPinEndLeadLengths: {
    readonly "1": 0.2;
    readonly "1.5": 0.3;
    readonly "2": 0.35;
    readonly "2.5": 0.4;
    readonly "3": 0.5;
    readonly "4": 0.63;
    readonly "5": 0.8;
    readonly "6": 1.2;
    readonly "8": 1.6;
    readonly "10": 2;
    readonly "12": 2.5;
    readonly "16": 3;
    readonly "20": 3.5;
};
/** Tabulated nominal lengths through 100 mm; no commercial d-by-l claim. */
export declare const dowelPinNominalLengths: readonly [3, 4, 5, 6, 8, 10, 12, 14, 16, 20, 22, 24, 26, 28, 30, 32, 35, 40, 45, 50, 55, 60, 65, 70, 75, 80, 85, 90, 95, 100];
export declare const dowelPinModelPropsSchema: z.ZodPipe<z.ZodObject<{
    iso8734: z.ZodDefault<z.ZodLiteral<true>>;
    diameter: z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>]>, z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>, z.ZodTransform<number, string | number>>>;
    length: z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>]>, z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>, z.ZodTransform<number, string | number>>>;
    endLeadLength: z.ZodOptional<z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>]>, z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>, z.ZodTransform<number, string | number>>>>;
    endLeadAngle: z.ZodOptional<z.ZodNumber>;
}, z.core.$strict>, z.ZodTransform<{
    iso8734: true;
    diameter: number;
    length: number;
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
    endLeadLength?: number | undefined;
    endLeadAngle?: number | undefined;
}>>;
export declare const dowelPinModelDefinitionSchema: z.ZodPipe<z.ZodObject<{
    iso8734: z.ZodDefault<z.ZodLiteral<true>>;
    diameter: z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>]>, z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>, z.ZodTransform<number, string | number>>>;
    length: z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>]>, z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>, z.ZodTransform<number, string | number>>>;
    endLeadLength: z.ZodOptional<z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>]>, z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>, z.ZodTransform<number, string | number>>>>;
    endLeadAngle: z.ZodOptional<z.ZodNumber>;
    fn: z.ZodLiteral<"dowelpin">;
}, z.core.$strict>, z.ZodTransform<{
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
}>>;
export type DowelPinModelPropsInput = z.input<typeof dowelPinModelPropsSchema>;
export type DowelPinModelProps = z.output<typeof dowelPinModelPropsSchema>;
export type DowelPinModelDefinition = z.output<typeof dowelPinModelDefinitionSchema>;
/** Nominal visual envelope; lower end Z=0, upper end Z=length. */
export declare function getDowelPinDimensions(input: DowelPinModelPropsInput): {
    endDiameter: number;
    bearingZ: number;
    topZ: 4 | 6 | 3 | 8 | 30 | 45 | 60 | 5 | 10 | 90 | 24 | 20 | 12 | 32 | 16 | 22 | 50 | 40 | 80 | 14 | 100 | 26 | 28 | 35 | 55 | 65 | 70 | 75 | 85 | 95;
    iso8734: true;
    diameter: number;
    length: 4 | 6 | 3 | 8 | 30 | 45 | 60 | 5 | 10 | 90 | 24 | 20 | 12 | 32 | 16 | 22 | 50 | 40 | 80 | 14 | 100 | 26 | 28 | 35 | 55 | 65 | 70 | 75 | 85 | 95;
    endLeadLength: 2 | 3 | 0.5 | 0.2 | 0.35 | 0.8 | 3.5 | 0.4 | 1.6 | 2.5 | 1.2 | 0.3 | 0.63;
    endLeadAngle: 15;
};
