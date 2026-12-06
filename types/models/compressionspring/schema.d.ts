import { z } from "zod";
/** Custom construction version 1, defined exactly in docs/compression-spring.md. */
export declare const compressionSpringModelPropsSchema: z.ZodPipe<z.ZodObject<{
    custom: z.ZodDefault<z.ZodLiteral<true>>;
    outerDiameter: z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>]>, z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>, z.ZodTransform<number, string | number>>>;
    wireDiameter: z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>]>, z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>, z.ZodTransform<number, string | number>>>;
    freeLength: z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>]>, z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>, z.ZodTransform<number, string | number>>>;
    totalTurns: z.ZodNumber;
    activeTurns: z.ZodOptional<z.ZodNumber>;
    closedGround: z.ZodDefault<z.ZodLiteral<true>>;
    leftHanded: z.ZodDefault<z.ZodBoolean>;
    free: z.ZodDefault<z.ZodLiteral<true>>;
}, z.core.$strict>, z.ZodTransform<{
    custom: true;
    outerDiameter: number;
    wireDiameter: number;
    freeLength: number;
    totalTurns: number;
    closedGround: true;
    leftHanded: boolean;
    free: true;
    activeTurns?: number | undefined;
} & {
    activeTurns: number;
}, {
    custom: true;
    outerDiameter: number;
    wireDiameter: number;
    freeLength: number;
    totalTurns: number;
    closedGround: true;
    leftHanded: boolean;
    free: true;
    activeTurns?: number | undefined;
}>>;
export declare const compressionSpringModelDefinitionSchema: z.ZodPipe<z.ZodObject<{
    custom: z.ZodDefault<z.ZodLiteral<true>>;
    outerDiameter: z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>]>, z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>, z.ZodTransform<number, string | number>>>;
    wireDiameter: z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>]>, z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>, z.ZodTransform<number, string | number>>>;
    freeLength: z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>]>, z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>, z.ZodTransform<number, string | number>>>;
    totalTurns: z.ZodNumber;
    activeTurns: z.ZodOptional<z.ZodNumber>;
    closedGround: z.ZodDefault<z.ZodLiteral<true>>;
    leftHanded: z.ZodDefault<z.ZodBoolean>;
    free: z.ZodDefault<z.ZodLiteral<true>>;
    fn: z.ZodLiteral<"compressionspring">;
}, z.core.$strict>, z.ZodTransform<{
    custom: true;
    outerDiameter: number;
    wireDiameter: number;
    freeLength: number;
    totalTurns: number;
    closedGround: true;
    leftHanded: boolean;
    free: true;
    fn: "compressionspring";
    activeTurns?: number | undefined;
} & {
    activeTurns: number;
}, {
    custom: true;
    outerDiameter: number;
    wireDiameter: number;
    freeLength: number;
    totalTurns: number;
    closedGround: true;
    leftHanded: boolean;
    free: true;
    fn: "compressionspring";
    activeTurns?: number | undefined;
}>>;
export type CompressionSpringModelPropsInput = z.input<typeof compressionSpringModelPropsSchema>;
export type CompressionSpringModelProps = z.output<typeof compressionSpringModelPropsSchema>;
export type CompressionSpringModelDefinition = z.output<typeof compressionSpringModelDefinitionSchema>;
/** Resolved nominal lengths in mm, using the documented radial/axial wire section. */
export declare function getCompressionSpringDimensions(input: CompressionSpringModelPropsInput): {
    outerDiameter: number;
    wireDiameter: number;
    insideDiameter: number;
    meanDiameter: number;
    freeLength: number;
    totalTurns: number;
    activeTurns: number;
    endTurns: number;
    endPitch: number;
    activePitch: number;
    solidHeight: number;
    availableTravel: number;
    lowerBearingZ: number;
    upperBearingZ: number;
};
/** A point on the nominal wire centerline. `turn` runs from 0 to totalTurns.
 * This produces reference coordinates only; no geometry or mesh is generated.
 */
export declare function getCompressionSpringCenterlinePoint(input: CompressionSpringModelPropsInput, turn: number): {
    x: number;
    y: number;
    z: number;
};
