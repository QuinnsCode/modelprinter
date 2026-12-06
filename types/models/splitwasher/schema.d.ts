import { z } from "zod";
export declare const splitWasherModelPropsSchema: z.ZodObject<{
    innerDiameter: z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>, z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>, z.ZodTransform<number, string | number>>>;
    outerDiameter: z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>, z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>, z.ZodTransform<number, string | number>>>;
    thickness: z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>, z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>, z.ZodTransform<number, string | number>>>;
    rise: z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>, z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>, z.ZodTransform<number, string | number>>>;
    gapAngle: z.ZodNumber;
    rectangular: z.ZodDefault<z.ZodLiteral<true>>;
    leftHanded: z.ZodDefault<z.ZodBoolean>;
}, z.core.$strict>;
export declare const splitWasherModelDefinitionSchema: z.ZodObject<{
    innerDiameter: z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>, z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>, z.ZodTransform<number, string | number>>>;
    outerDiameter: z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>, z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>, z.ZodTransform<number, string | number>>>;
    thickness: z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>, z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>, z.ZodTransform<number, string | number>>>;
    rise: z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>, z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>, z.ZodTransform<number, string | number>>>;
    gapAngle: z.ZodNumber;
    rectangular: z.ZodDefault<z.ZodLiteral<true>>;
    leftHanded: z.ZodDefault<z.ZodBoolean>;
    fn: z.ZodLiteral<"splitwasher">;
}, z.core.$strict>;
export type SplitWasherModelPropsInput = z.input<typeof splitWasherModelPropsSchema>;
export type SplitWasherModelProps = z.output<typeof splitWasherModelPropsSchema>;
export type SplitWasherModelDefinition = z.output<typeof splitWasherModelDefinitionSchema>;
export declare function getSplitWasherDimensions(input: SplitWasherModelPropsInput): {
    radialWidth: number;
    totalHeight: number;
    sweepAngle: number;
    volume: number;
};
