import { z } from "zod";
/** Transverse module, pressure angle and backlash match the spur-gear contract. */
export declare const helicalGearModelPropsSchema: z.ZodObject<{
    helixAngle: z.ZodDefault<z.ZodNumber>;
    leftHanded: z.ZodDefault<z.ZodBoolean>;
    segmentsPerTurn: z.ZodDefault<z.ZodNumber>;
    toothCount: z.ZodDefault<z.ZodNumber>;
    module: z.ZodDefault<z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>]>, z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>, z.ZodTransform<number, string | number>>>>;
    faceWidth: z.ZodDefault<z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>]>, z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>, z.ZodTransform<number, string | number>>>>;
    pressureAngle: z.ZodDefault<z.ZodNumber>;
    backlash: z.ZodDefault<z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>]>, z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>, z.ZodTransform<number, string | number>>>>;
    clearance: z.ZodDefault<z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>]>, z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>, z.ZodTransform<number, string | number>>>>;
    boreDiameter: z.ZodDefault<z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>]>, z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>, z.ZodTransform<number, string | number>>>>;
    hubDiameter: z.ZodDefault<z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>]>, z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>, z.ZodTransform<number, string | number>>>>;
    hubLength: z.ZodDefault<z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>]>, z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>, z.ZodTransform<number, string | number>>>>;
    phase: z.ZodDefault<z.ZodNumber>;
    segmentsPerTooth: z.ZodDefault<z.ZodNumber>;
}, z.core.$strict>;
export declare const helicalGearModelDefinitionSchema: z.ZodObject<{
    helixAngle: z.ZodDefault<z.ZodNumber>;
    leftHanded: z.ZodDefault<z.ZodBoolean>;
    segmentsPerTurn: z.ZodDefault<z.ZodNumber>;
    toothCount: z.ZodDefault<z.ZodNumber>;
    module: z.ZodDefault<z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>]>, z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>, z.ZodTransform<number, string | number>>>>;
    faceWidth: z.ZodDefault<z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>]>, z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>, z.ZodTransform<number, string | number>>>>;
    pressureAngle: z.ZodDefault<z.ZodNumber>;
    backlash: z.ZodDefault<z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>]>, z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>, z.ZodTransform<number, string | number>>>>;
    clearance: z.ZodDefault<z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>]>, z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>, z.ZodTransform<number, string | number>>>>;
    boreDiameter: z.ZodDefault<z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>]>, z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>, z.ZodTransform<number, string | number>>>>;
    hubDiameter: z.ZodDefault<z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>]>, z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>, z.ZodTransform<number, string | number>>>>;
    hubLength: z.ZodDefault<z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>]>, z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>, z.ZodTransform<number, string | number>>>>;
    phase: z.ZodDefault<z.ZodNumber>;
    segmentsPerTooth: z.ZodDefault<z.ZodNumber>;
    fn: z.ZodLiteral<"helicalgear">;
}, z.core.$strict>;
export type HelicalGearModelPropsInput = z.input<typeof helicalGearModelPropsSchema>;
export type HelicalGearModelProps = z.output<typeof helicalGearModelPropsSchema>;
export type HelicalGearModelDefinition = z.output<typeof helicalGearModelDefinitionSchema>;
export declare const getHelicalGearDimensions: (input?: HelicalGearModelPropsInput) => {
    normalModule: number;
    normalPressureAngle: number;
    normalPitch: number;
    /** Signed angular advance between the lower and upper faces, in degrees. */
    twistAngle: number;
    pitchDiameter: number;
    baseDiameter: number;
    outsideDiameter: number;
    rootDiameter: number;
    circularPitch: number;
    toothThickness: number;
};
