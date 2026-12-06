import { z } from "zod";
/** Generic free-state helix with straight tangent extensions, not a load model. */
export declare const torsionSpringModelPropsSchema: z.ZodPipe<z.ZodObject<{
    outerDiameter: z.ZodDefault<z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>]>, z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>, z.ZodTransform<number, string | number>>>>;
    wireDiameter: z.ZodDefault<z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>]>, z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>, z.ZodTransform<number, string | number>>>>;
    turns: z.ZodDefault<z.ZodNumber>;
    pitch: z.ZodOptional<z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>]>, z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>, z.ZodTransform<number, string | number>>>>;
    startLegLength: z.ZodDefault<z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>]>, z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>, z.ZodTransform<number, string | number>>>>;
    endLegLength: z.ZodDefault<z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>]>, z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>, z.ZodTransform<number, string | number>>>>;
    leftHand: z.ZodDefault<z.ZodBoolean>;
}, z.core.$strict>, z.ZodTransform<{
    pitch: number;
    outerDiameter: number;
    wireDiameter: number;
    turns: number;
    startLegLength: number;
    endLegLength: number;
    leftHand: boolean;
}, {
    outerDiameter: number;
    wireDiameter: number;
    turns: number;
    startLegLength: number;
    endLegLength: number;
    leftHand: boolean;
    pitch?: number | undefined;
}>>;
export declare const torsionSpringModelDefinitionSchema: z.ZodPipe<z.ZodObject<{
    outerDiameter: z.ZodDefault<z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>]>, z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>, z.ZodTransform<number, string | number>>>>;
    wireDiameter: z.ZodDefault<z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>]>, z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>, z.ZodTransform<number, string | number>>>>;
    turns: z.ZodDefault<z.ZodNumber>;
    pitch: z.ZodOptional<z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>]>, z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>, z.ZodTransform<number, string | number>>>>;
    startLegLength: z.ZodDefault<z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>]>, z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>, z.ZodTransform<number, string | number>>>>;
    endLegLength: z.ZodDefault<z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>]>, z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>, z.ZodTransform<number, string | number>>>>;
    leftHand: z.ZodDefault<z.ZodBoolean>;
    fn: z.ZodLiteral<"torsionspring">;
}, z.core.$strict>, z.ZodTransform<{
    fn: "torsionspring";
    pitch: number;
    outerDiameter: number;
    wireDiameter: number;
    turns: number;
    startLegLength: number;
    endLegLength: number;
    leftHand: boolean;
}, {
    outerDiameter: number;
    wireDiameter: number;
    turns: number;
    startLegLength: number;
    endLegLength: number;
    leftHand: boolean;
    fn: "torsionspring";
    pitch?: number | undefined;
}>>;
export type TorsionSpringModelPropsInput = z.input<typeof torsionSpringModelPropsSchema>;
export type TorsionSpringModelProps = z.output<typeof torsionSpringModelPropsSchema>;
export type TorsionSpringModelDefinition = z.output<typeof torsionSpringModelDefinitionSchema>;
export type TorsionSpringPoint = [number, number, number];
export declare function getTorsionSpringDimensions(input: TorsionSpringModelPropsInput): {
    meanRadius: number;
    insideDiameter: number;
    axialAdvance: number;
    lengthPerTurn: number;
    coilLength: number;
    centerlineLength: number;
    endPhaseDegrees: number;
    pitch: number;
};
/** Distance along the complete wire, starting at the free end of the first leg.
 * Coil starts at (meanRadius,0,0), advances +Z, and has a circular normal section.
 * Legs extend the exact helical tangent, including its axial slope.
 */
export declare function getTorsionSpringFrame(input: TorsionSpringModelPropsInput, distance: number): {
    position: TorsionSpringPoint;
    tangent: TorsionSpringPoint;
    normal: TorsionSpringPoint;
    binormal: TorsionSpringPoint;
};
