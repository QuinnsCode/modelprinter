import { z } from "zod";
/** A custom equal-leg 90-degree inside corner with one through-hole per leg.
 * The virtual intersection of the inside flats is X=Z=0; Y is centered width.
 * The legs extend along +X and +Z, with material toward -Z and -X respectively.
 */
export declare const tSlotInsideCornerModelPropsSchema: z.ZodObject<{
    width: z.ZodDefault<z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>]>, z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>, z.ZodTransform<number, string | number>>>>;
    legLength: z.ZodDefault<z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>]>, z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>, z.ZodTransform<number, string | number>>>>;
    thickness: z.ZodDefault<z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>]>, z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>, z.ZodTransform<number, string | number>>>>;
    angle: z.ZodDefault<z.ZodLiteral<90>>;
    holeCount: z.ZodDefault<z.ZodLiteral<2>>;
    holeDiameter: z.ZodDefault<z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>]>, z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>, z.ZodTransform<number, string | number>>>>;
    holeOffset: z.ZodDefault<z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>]>, z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>, z.ZodTransform<number, string | number>>>>;
    bendRadius: z.ZodDefault<z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>]>, z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>, z.ZodTransform<number, string | number>>>>;
}, z.core.$strict>;
export declare const tSlotInsideCornerModelDefinitionSchema: z.ZodObject<{
    width: z.ZodDefault<z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>]>, z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>, z.ZodTransform<number, string | number>>>>;
    legLength: z.ZodDefault<z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>]>, z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>, z.ZodTransform<number, string | number>>>>;
    thickness: z.ZodDefault<z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>]>, z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>, z.ZodTransform<number, string | number>>>>;
    angle: z.ZodDefault<z.ZodLiteral<90>>;
    holeCount: z.ZodDefault<z.ZodLiteral<2>>;
    holeDiameter: z.ZodDefault<z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>]>, z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>, z.ZodTransform<number, string | number>>>>;
    holeOffset: z.ZodDefault<z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>]>, z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>, z.ZodTransform<number, string | number>>>>;
    bendRadius: z.ZodDefault<z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>]>, z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>, z.ZodTransform<number, string | number>>>>;
    fn: z.ZodLiteral<"tslotinsidecorner">;
}, z.core.$strict>;
export type TSlotInsideCornerModelPropsInput = z.input<typeof tSlotInsideCornerModelPropsSchema>;
export type TSlotInsideCornerModelProps = z.output<typeof tSlotInsideCornerModelPropsSchema>;
export type TSlotInsideCornerModelDefinition = z.output<typeof tSlotInsideCornerModelDefinitionSchema>;
/** Centers are on the inner mounting faces; depth runs into the material. */
export declare function getTSlotInsideCornerMountingHoles(input?: TSlotInsideCornerModelPropsInput): readonly [{
    readonly center: {
        readonly x: number;
        readonly y: 0;
        readonly z: 0;
    };
    readonly direction: {
        readonly x: 0;
        readonly y: 0;
        readonly z: -1;
    };
    readonly diameter: number;
    readonly depth: number;
}, {
    readonly center: {
        readonly x: 0;
        readonly y: 0;
        readonly z: number;
    };
    readonly direction: {
        readonly x: -1;
        readonly y: 0;
        readonly z: 0;
    };
    readonly diameter: number;
    readonly depth: number;
}];
