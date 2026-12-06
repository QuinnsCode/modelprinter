import { z } from "zod";
/** Flat annular seal centered on XY. The mating face is Z=0 and the opposite face is Z=thickness. Both bore and outside walls are straight, with no bevels. Custom dimensions specify nominal geometry without material or compression properties. */
export declare const flatGasketModelPropsSchema: z.ZodObject<{
    innerDiameter: z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>]>, z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>, z.ZodTransform<number, string | number>>>;
    outerDiameter: z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>]>, z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>, z.ZodTransform<number, string | number>>>;
    thickness: z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>]>, z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>, z.ZodTransform<number, string | number>>>;
    flatAnnulus: z.ZodDefault<z.ZodLiteral<true>>;
}, z.core.$strict>;
export declare const flatGasketModelDefinitionSchema: z.ZodObject<{
    innerDiameter: z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>]>, z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>, z.ZodTransform<number, string | number>>>;
    outerDiameter: z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>]>, z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>, z.ZodTransform<number, string | number>>>;
    thickness: z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>]>, z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>, z.ZodTransform<number, string | number>>>;
    flatAnnulus: z.ZodDefault<z.ZodLiteral<true>>;
    fn: z.ZodLiteral<"flatgasket">;
}, z.core.$strict>;
export type FlatGasketModelPropsInput = z.input<typeof flatGasketModelPropsSchema>;
export type FlatGasketModelProps = z.output<typeof flatGasketModelPropsSchema>;
export type FlatGasketModelDefinition = z.output<typeof flatGasketModelDefinitionSchema>;
/** Normalized millimeter dimensions and installation datums. */
export declare function getFlatGasketDimensions(input: FlatGasketModelPropsInput): {
    size: [number, number, number];
    bottomZ: number;
    topZ: number;
    radialWidth: number;
    nominalVolume: number;
    innerDiameter: number;
    outerDiameter: number;
    thickness: number;
    flatAnnulus: true;
};
