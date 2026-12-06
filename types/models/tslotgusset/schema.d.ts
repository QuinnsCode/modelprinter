import { z } from "zod";
/** Custom flat right triangle, vertices (0,0), (width,0), (0,height).
 * Z=0 is the mounting face and material extends to +thickness. One capsule
 * slot runs along each perpendicular edge; centers are along-edge distances.
 */
export declare const tSlotGussetModelPropsSchema: z.ZodObject<{
    width: z.ZodDefault<z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>]>, z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>, z.ZodTransform<number, string | number>>>>;
    height: z.ZodDefault<z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>]>, z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>, z.ZodTransform<number, string | number>>>>;
    thickness: z.ZodDefault<z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>]>, z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>, z.ZodTransform<number, string | number>>>>;
    rightTriangle: z.ZodDefault<z.ZodLiteral<true>>;
    slotCount: z.ZodDefault<z.ZodLiteral<2>>;
    slot: z.ZodDefault<z.ZodTuple<[z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>]>, z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>, z.ZodTransform<number, string | number>>>, z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>]>, z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>, z.ZodTransform<number, string | number>>>], null>>;
    centers: z.ZodDefault<z.ZodTuple<[z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>]>, z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>, z.ZodTransform<number, string | number>>>, z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>]>, z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>, z.ZodTransform<number, string | number>>>], null>>;
    edgeMargin: z.ZodDefault<z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>]>, z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>, z.ZodTransform<number, string | number>>>>;
}, z.core.$strict>;
export declare const tSlotGussetModelDefinitionSchema: z.ZodObject<{
    width: z.ZodDefault<z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>]>, z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>, z.ZodTransform<number, string | number>>>>;
    height: z.ZodDefault<z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>]>, z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>, z.ZodTransform<number, string | number>>>>;
    thickness: z.ZodDefault<z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>]>, z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>, z.ZodTransform<number, string | number>>>>;
    rightTriangle: z.ZodDefault<z.ZodLiteral<true>>;
    slotCount: z.ZodDefault<z.ZodLiteral<2>>;
    slot: z.ZodDefault<z.ZodTuple<[z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>]>, z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>, z.ZodTransform<number, string | number>>>, z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>]>, z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>, z.ZodTransform<number, string | number>>>], null>>;
    centers: z.ZodDefault<z.ZodTuple<[z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>]>, z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>, z.ZodTransform<number, string | number>>>, z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>]>, z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>, z.ZodTransform<number, string | number>>>], null>>;
    edgeMargin: z.ZodDefault<z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>]>, z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>, z.ZodTransform<number, string | number>>>>;
    fn: z.ZodLiteral<"tslotgusset">;
}, z.core.$strict>;
export type TSlotGussetModelPropsInput = z.input<typeof tSlotGussetModelPropsSchema>;
export type TSlotGussetModelProps = z.output<typeof tSlotGussetModelPropsSchema>;
export type TSlotGussetModelDefinition = z.output<typeof tSlotGussetModelDefinitionSchema>;
/** Slots pass through +Z; orientation is counterclockwise from +X. */
export declare function getTSlotGussetMountingSlots(input?: TSlotGussetModelPropsInput): readonly [{
    readonly center: {
        readonly x: number;
        readonly y: number;
        readonly z: 0;
    };
    readonly orientation: 0;
    readonly width: number;
    readonly length: number;
    readonly depth: number;
    readonly direction: {
        readonly x: 0;
        readonly y: 0;
        readonly z: 1;
    };
}, {
    readonly center: {
        readonly x: number;
        readonly y: number;
        readonly z: 0;
    };
    readonly orientation: 90;
    readonly width: number;
    readonly length: number;
    readonly depth: number;
    readonly direction: {
        readonly x: 0;
        readonly y: 0;
        readonly z: 1;
    };
}];
