import { z } from "zod";
export declare const shaftCollarModelPropsSchema: z.ZodPipe<z.ZodObject<{
    boreDiameter: z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>]>, z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>, z.ZodTransform<number, string | number>>>;
    outerDiameter: z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>]>, z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>, z.ZodTransform<number, string | number>>>;
    width: z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>]>, z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>, z.ZodTransform<number, string | number>>>;
    screwZ: z.ZodOptional<z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>]>, z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>, z.ZodTransform<number, string | number>>>>;
    screwAngle: z.ZodDefault<z.ZodNumber>;
    setScrew: z.ZodDefault<z.ZodLiteral<true>>;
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
    }>;
    threadPitch: z.ZodOptional<z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>]>, z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>, z.ZodTransform<number, string | number>>>>;
    leftHanded: z.ZodDefault<z.ZodBoolean>;
    threadClass: z.ZodDefault<z.ZodLiteral<"6H">>;
    chamfer: z.ZodDefault<z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>]>, z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>, z.ZodTransform<number, string | number>>>>;
}, z.core.$strict>, z.ZodTransform<{
    threadPitch: number;
    screwZ: number;
    screwAngle: number;
    boreDiameter: number;
    outerDiameter: number;
    width: number;
    setScrew: true;
    metricSize: "M3" | "M4" | "M5" | "M6" | "M2" | "M2.5" | "M8" | "M10" | "M12";
    leftHanded: boolean;
    threadClass: "6H";
    chamfer: number;
}, {
    boreDiameter: number;
    outerDiameter: number;
    width: number;
    screwAngle: number;
    setScrew: true;
    metricSize: "M3" | "M4" | "M5" | "M6" | "M2" | "M2.5" | "M8" | "M10" | "M12";
    leftHanded: boolean;
    threadClass: "6H";
    chamfer: number;
    screwZ?: number | undefined;
    threadPitch?: number | undefined;
}>>;
export declare const shaftCollarModelDefinitionSchema: z.ZodPipe<z.ZodObject<{
    boreDiameter: z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>]>, z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>, z.ZodTransform<number, string | number>>>;
    outerDiameter: z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>]>, z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>, z.ZodTransform<number, string | number>>>;
    width: z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>]>, z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>, z.ZodTransform<number, string | number>>>;
    screwZ: z.ZodOptional<z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>]>, z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>, z.ZodTransform<number, string | number>>>>;
    screwAngle: z.ZodDefault<z.ZodNumber>;
    setScrew: z.ZodDefault<z.ZodLiteral<true>>;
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
    }>;
    threadPitch: z.ZodOptional<z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>]>, z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>, z.ZodTransform<number, string | number>>>>;
    leftHanded: z.ZodDefault<z.ZodBoolean>;
    threadClass: z.ZodDefault<z.ZodLiteral<"6H">>;
    chamfer: z.ZodDefault<z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>]>, z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>, z.ZodTransform<number, string | number>>>>;
    fn: z.ZodLiteral<"shaftcollar">;
}, z.core.$strict>, z.ZodTransform<{
    threadPitch: number;
    screwZ: number;
    screwAngle: number;
    boreDiameter: number;
    outerDiameter: number;
    width: number;
    setScrew: true;
    metricSize: "M3" | "M4" | "M5" | "M6" | "M2" | "M2.5" | "M8" | "M10" | "M12";
    leftHanded: boolean;
    threadClass: "6H";
    chamfer: number;
    fn: "shaftcollar";
}, {
    boreDiameter: number;
    outerDiameter: number;
    width: number;
    screwAngle: number;
    setScrew: true;
    metricSize: "M3" | "M4" | "M5" | "M6" | "M2" | "M2.5" | "M8" | "M10" | "M12";
    leftHanded: boolean;
    threadClass: "6H";
    chamfer: number;
    fn: "shaftcollar";
    screwZ?: number | undefined;
    threadPitch?: number | undefined;
}>>;
export type ShaftCollarModelPropsInput = z.input<typeof shaftCollarModelPropsSchema>;
export type ShaftCollarModelProps = z.output<typeof shaftCollarModelPropsSchema>;
export type ShaftCollarModelDefinition = z.output<typeof shaftCollarModelDefinitionSchema>;
/** Nominal radial cutter reaches the bore across the full thread diameter. */
export declare function getShaftCollarDimensions(input: ShaftCollarModelPropsInput): {
    threadDiameter: 2 | 4 | 6 | 3 | 8 | 5 | 10 | 12 | 2.5;
    wallThickness: number;
    screwHole: {
        start: readonly [number, number, number];
        direction: readonly [number, number, 0];
        diameter: 2 | 4 | 6 | 3 | 8 | 5 | 10 | 12 | 2.5;
        depth: number;
        threadPitch: number;
        leftHanded: boolean;
        threadGender: "female";
        threadClass: "6H";
    };
};
