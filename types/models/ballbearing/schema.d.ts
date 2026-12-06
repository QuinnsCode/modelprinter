import { z } from "zod";
/** Standard/de-facto deep-groove bearing envelope designations; dimensions in mm.
 * The designation does not specify our nominal balls, cage, grooves or closures.
 */
export declare const ballBearingStandardSizes: {
    readonly "608": {
        readonly innerDiameter: 8;
        readonly outerDiameter: 22;
        readonly width: 7;
    };
    readonly "625": {
        readonly innerDiameter: 5;
        readonly outerDiameter: 16;
        readonly width: 5;
    };
    readonly "624": {
        readonly innerDiameter: 4;
        readonly outerDiameter: 13;
        readonly width: 5;
    };
    readonly "6000": {
        readonly innerDiameter: 10;
        readonly outerDiameter: 26;
        readonly width: 8;
    };
    readonly "6001": {
        readonly innerDiameter: 12;
        readonly outerDiameter: 28;
        readonly width: 8;
    };
    readonly "6002": {
        readonly innerDiameter: 15;
        readonly outerDiameter: 32;
        readonly width: 9;
    };
};
/** Preserve the original custom-envelope API and its three defaults. */
export declare const ballBearingDefaults: {
    readonly innerDiameter: 8;
    readonly outerDiameter: 22;
    readonly width: 7;
};
export declare const ballBearingCodeSchema: z.ZodEnum<{
    608: "608";
    625: "625";
    624: "624";
    6000: "6000";
    6001: "6001";
    6002: "6002";
}>;
export declare const ballBearingModelPropsSchema: z.ZodPipe<z.ZodObject<{
    innerDiameter: z.ZodOptional<z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>]>, z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>, z.ZodTransform<number, string | number>>>>;
    outerDiameter: z.ZodOptional<z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>]>, z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>, z.ZodTransform<number, string | number>>>>;
    width: z.ZodOptional<z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>]>, z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>, z.ZodTransform<number, string | number>>>>;
    code: z.ZodOptional<z.ZodEnum<{
        608: "608";
        625: "625";
        624: "624";
        6000: "6000";
        6001: "6001";
        6002: "6002";
    }>>;
    bothSidesOpen: z.ZodOptional<z.ZodBoolean>;
    bothSidesShielded: z.ZodOptional<z.ZodBoolean>;
    bothSidesSealed: z.ZodOptional<z.ZodBoolean>;
    topSideOpen: z.ZodOptional<z.ZodBoolean>;
    topSideShielded: z.ZodOptional<z.ZodBoolean>;
    topSideSealed: z.ZodOptional<z.ZodBoolean>;
    bottomSideOpen: z.ZodOptional<z.ZodBoolean>;
    bottomSideShielded: z.ZodOptional<z.ZodBoolean>;
    bottomSideSealed: z.ZodOptional<z.ZodBoolean>;
}, z.core.$strict>, z.ZodTransform<{
    innerDiameter: number;
    outerDiameter: number;
    width: number;
    topSideOpen: boolean;
    topSideShielded: boolean;
    topSideSealed: boolean;
    bottomSideOpen: boolean;
    bottomSideShielded: boolean;
    bottomSideSealed: boolean;
}, {
    innerDiameter?: number | undefined;
    outerDiameter?: number | undefined;
    width?: number | undefined;
    code?: "608" | "625" | "624" | "6000" | "6001" | "6002" | undefined;
    bothSidesOpen?: boolean | undefined;
    bothSidesShielded?: boolean | undefined;
    bothSidesSealed?: boolean | undefined;
    topSideOpen?: boolean | undefined;
    topSideShielded?: boolean | undefined;
    topSideSealed?: boolean | undefined;
    bottomSideOpen?: boolean | undefined;
    bottomSideShielded?: boolean | undefined;
    bottomSideSealed?: boolean | undefined;
}>>;
export declare const ballBearingModelDefinitionSchema: z.ZodPipe<z.ZodObject<{
    innerDiameter: z.ZodOptional<z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>]>, z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>, z.ZodTransform<number, string | number>>>>;
    outerDiameter: z.ZodOptional<z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>]>, z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>, z.ZodTransform<number, string | number>>>>;
    width: z.ZodOptional<z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>]>, z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>, z.ZodTransform<number, string | number>>>>;
    code: z.ZodOptional<z.ZodEnum<{
        608: "608";
        625: "625";
        624: "624";
        6000: "6000";
        6001: "6001";
        6002: "6002";
    }>>;
    bothSidesOpen: z.ZodOptional<z.ZodBoolean>;
    bothSidesShielded: z.ZodOptional<z.ZodBoolean>;
    bothSidesSealed: z.ZodOptional<z.ZodBoolean>;
    topSideOpen: z.ZodOptional<z.ZodBoolean>;
    topSideShielded: z.ZodOptional<z.ZodBoolean>;
    topSideSealed: z.ZodOptional<z.ZodBoolean>;
    bottomSideOpen: z.ZodOptional<z.ZodBoolean>;
    bottomSideShielded: z.ZodOptional<z.ZodBoolean>;
    bottomSideSealed: z.ZodOptional<z.ZodBoolean>;
    fn: z.ZodLiteral<"ballbearing">;
}, z.core.$strict>, z.ZodTransform<{
    innerDiameter: number;
    outerDiameter: number;
    width: number;
    topSideOpen: boolean;
    topSideShielded: boolean;
    topSideSealed: boolean;
    bottomSideOpen: boolean;
    bottomSideShielded: boolean;
    bottomSideSealed: boolean;
    fn: "ballbearing";
}, {
    fn: "ballbearing";
    innerDiameter?: number | undefined;
    outerDiameter?: number | undefined;
    width?: number | undefined;
    code?: "608" | "625" | "624" | "6000" | "6001" | "6002" | undefined;
    bothSidesOpen?: boolean | undefined;
    bothSidesShielded?: boolean | undefined;
    bothSidesSealed?: boolean | undefined;
    topSideOpen?: boolean | undefined;
    topSideShielded?: boolean | undefined;
    topSideSealed?: boolean | undefined;
    bottomSideOpen?: boolean | undefined;
    bottomSideShielded?: boolean | undefined;
    bottomSideSealed?: boolean | undefined;
}>>;
export type BallBearingModelPropsInput = z.input<typeof ballBearingModelPropsSchema>;
export type BallBearingModelProps = z.output<typeof ballBearingModelPropsSchema>;
export type BallBearingModelDefinition = z.output<typeof ballBearingModelDefinitionSchema>;
/** Nominal visualization internals, not ISO raceways, load ratings or fits. */
export declare function getBallBearingDimensions(input?: BallBearingModelPropsInput): {
    boreRadius: number;
    outerRadius: number;
    pitchRadius: number;
    ballCount: number;
    ballRadius: number;
    innerRaceOuterRadius: number;
    outerRaceInnerRadius: number;
    grooveRadius: number;
    grooveHalfWidth: number;
    rimChamfer: number;
    closureThickness: number;
    cageInnerRadius: number;
    cageOuterRadius: number;
    cageSeparatorHalfAngle: number;
    midZ: number;
    innerDiameter: number;
    outerDiameter: number;
    width: number;
    topSideOpen: boolean;
    topSideShielded: boolean;
    topSideSealed: boolean;
    bottomSideOpen: boolean;
    bottomSideShielded: boolean;
    bottomSideSealed: boolean;
};
