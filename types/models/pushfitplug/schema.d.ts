import { z } from "zod";
export declare const pushFitPlugModelPropsSchema: z.ZodObject<{
    tubeDiameter: z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>]>, z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>, z.ZodTransform<number, string | number>>>;
    length: z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>]>, z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>, z.ZodTransform<number, string | number>>>;
    headDiameter: z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>]>, z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>, z.ZodTransform<number, string | number>>>;
    headThickness: z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>]>, z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>, z.ZodTransform<number, string | number>>>;
}, z.core.$strict>;
export declare const pushFitPlugModelDefinitionSchema: z.ZodObject<{
    tubeDiameter: z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>]>, z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>, z.ZodTransform<number, string | number>>>;
    length: z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>]>, z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>, z.ZodTransform<number, string | number>>>;
    headDiameter: z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>]>, z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>, z.ZodTransform<number, string | number>>>;
    headThickness: z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>]>, z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>, z.ZodTransform<number, string | number>>>;
    fn: z.ZodLiteral<"pushfitplug">;
}, z.core.$strict>;
export type PushFitPlugModelPropsInput = z.input<typeof pushFitPlugModelPropsSchema>;
export type PushFitPlugModelProps = z.output<typeof pushFitPlugModelPropsSchema>;
export type PushFitPlugModelDefinition = z.output<typeof pushFitPlugModelDefinitionSchema>;
/** Solid round push-in tube stopper with an integral flat extraction head. Overall length includes the head. Shaft axis is +Z; insertion tip Z=0, shoulder Z=length-headThickness. No seal or pressure rating implied. All normalized lengths are millimeters. */
export declare function getPushFitPlugDimensions(input: PushFitPlugModelPropsInput): {
    size: [number, number, number];
    bottomZ: number;
    topZ: number;
    tubeDiameter: number;
    length: number;
    headDiameter: number;
    headThickness: number;
};
