import { z } from "zod";
export declare const positiveGearLengthSchema: z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>]>, z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>, z.ZodTransform<number, string | number>>>;
export declare const nonnegativeGearLengthSchema: z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>]>, z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>, z.ZodTransform<number, string | number>>>;
export declare const gearPressureAngleSchema: z.ZodNumber;
export declare function parseGearInteger(value: string, name: string): number;
export declare function parseGearAngle(value: string, name: string): number;
export declare function parseGearToken(token: string): [string, string];
