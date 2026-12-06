import { z } from "zod";
/** ISO 7040:2012, Table 1: P, s max, h max, m min, da max.
 * https://cdn.standards.iteh.ai/samples/61363/a60b58fa5c3b449e81910d0a4b47c7e4/ISO-7040-2012.pdf
 * The locking feature is a documented nominal visualization, not a tolerance model.
 */
export declare const nylonLockNutDimensions: {
    readonly M5: {
        readonly diameter: 5;
        readonly threadPitch: 0.8;
        readonly acrossFlats: 8;
        readonly height: 6.8;
        readonly bodyHeight: 4.4;
        readonly mouthDiameter: 5.75;
    };
    readonly M6: {
        readonly diameter: 6;
        readonly threadPitch: 1;
        readonly acrossFlats: 10;
        readonly height: 8;
        readonly bodyHeight: 4.9;
        readonly mouthDiameter: 6.75;
    };
    readonly M8: {
        readonly diameter: 8;
        readonly threadPitch: 1.25;
        readonly acrossFlats: 13;
        readonly height: 9.5;
        readonly bodyHeight: 6.44;
        readonly mouthDiameter: 8.75;
    };
    readonly M10: {
        readonly diameter: 10;
        readonly threadPitch: 1.5;
        readonly acrossFlats: 16;
        readonly height: 11.9;
        readonly bodyHeight: 8.04;
        readonly mouthDiameter: 10.8;
    };
    readonly M12: {
        readonly diameter: 12;
        readonly threadPitch: 1.75;
        readonly acrossFlats: 18;
        readonly height: 14.9;
        readonly bodyHeight: 10.37;
        readonly mouthDiameter: 13;
    };
};
export declare const nylonLockNutMetricSizeSchema: z.ZodEnum<{
    M5: "M5";
    M6: "M6";
    M8: "M8";
    M10: "M10";
    M12: "M12";
}>;
export declare const nylonLockNutModelPropsSchema: z.ZodPipe<z.ZodObject<{
    iso7040: z.ZodDefault<z.ZodLiteral<true>>;
    metricSize: z.ZodEnum<{
        M5: "M5";
        M6: "M6";
        M8: "M8";
        M10: "M10";
        M12: "M12";
    }>;
    threadPitch: z.ZodOptional<z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>]>, z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>, z.ZodTransform<number, string | number>>>>;
    rightHanded: z.ZodDefault<z.ZodLiteral<true>>;
    threadClass: z.ZodDefault<z.ZodLiteral<"6H">>;
    showThreads: z.ZodDefault<z.ZodBoolean>;
}, z.core.$strict>, z.ZodTransform<{
    iso7040: true;
    metricSize: "M5" | "M6" | "M8" | "M10" | "M12";
    rightHanded: true;
    threadClass: "6H";
    showThreads: boolean;
    threadPitch?: number | undefined;
} & {
    threadPitch: 1 | 0.8 | 1.5 | 1.25 | 1.75;
}, {
    iso7040: true;
    metricSize: "M5" | "M6" | "M8" | "M10" | "M12";
    rightHanded: true;
    threadClass: "6H";
    showThreads: boolean;
    threadPitch?: number | undefined;
}>>;
export declare const nylonLockNutModelDefinitionSchema: z.ZodPipe<z.ZodObject<{
    iso7040: z.ZodDefault<z.ZodLiteral<true>>;
    metricSize: z.ZodEnum<{
        M5: "M5";
        M6: "M6";
        M8: "M8";
        M10: "M10";
        M12: "M12";
    }>;
    threadPitch: z.ZodOptional<z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>]>, z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>, z.ZodTransform<number, string | number>>>>;
    rightHanded: z.ZodDefault<z.ZodLiteral<true>>;
    threadClass: z.ZodDefault<z.ZodLiteral<"6H">>;
    showThreads: z.ZodDefault<z.ZodBoolean>;
    fn: z.ZodLiteral<"nylonlocknut">;
}, z.core.$strict>, z.ZodTransform<{
    iso7040: true;
    metricSize: "M5" | "M6" | "M8" | "M10" | "M12";
    rightHanded: true;
    threadClass: "6H";
    showThreads: boolean;
    fn: "nylonlocknut";
    threadPitch?: number | undefined;
} & {
    threadPitch: 1 | 0.8 | 1.5 | 1.25 | 1.75;
}, {
    iso7040: true;
    metricSize: "M5" | "M6" | "M8" | "M10" | "M12";
    rightHanded: true;
    threadClass: "6H";
    showThreads: boolean;
    fn: "nylonlocknut";
    threadPitch?: number | undefined;
}>>;
export type NylonLockNutModelPropsInput = z.input<typeof nylonLockNutModelPropsSchema>;
export type NylonLockNutModelProps = z.output<typeof nylonLockNutModelPropsSchema>;
export type NylonLockNutModelDefinition = z.output<typeof nylonLockNutModelDefinitionSchema>;
/** Resolved dimensions and datums in mm. No manufacturing tolerances or torque prediction. */
export declare function getNylonLockNutDimensions(input: NylonLockNutModelPropsInput): {
    acrossCorners: number;
    boreMinorDiameter: number;
    faceDiameter: 8 | 10 | 16 | 13 | 18;
    outerChamferAngle: number;
    outerChamferDepth: number;
    boreChamferAngle: number;
    boreChamferDepth: number;
    threadExitDiameter: 6 | 8 | 5 | 10 | 12;
    threadExitChamferDepth: number;
    collarDiameter: 8 | 10 | 16 | 13 | 18;
    collarTopChamfer: number;
    pocketDiameter: number;
    insertBoreDiameter: number;
    insertBoreChamfer: number;
    insertBottomZ: 4.4 | 4.9 | 6.44 | 8.04 | 10.37;
    insertTopZ: number;
    bearingZ: number;
    topZ: 8 | 9.5 | 6.8 | 11.9 | 14.9;
    threadDepth: 4.4 | 4.9 | 6.44 | 8.04 | 10.37;
    diameter: 5;
    threadPitch: 0.8;
    acrossFlats: 8;
    height: 6.8;
    bodyHeight: 4.4;
    mouthDiameter: 5.75;
} | {
    acrossCorners: number;
    boreMinorDiameter: number;
    faceDiameter: 8 | 10 | 16 | 13 | 18;
    outerChamferAngle: number;
    outerChamferDepth: number;
    boreChamferAngle: number;
    boreChamferDepth: number;
    threadExitDiameter: 6 | 8 | 5 | 10 | 12;
    threadExitChamferDepth: number;
    collarDiameter: 8 | 10 | 16 | 13 | 18;
    collarTopChamfer: number;
    pocketDiameter: number;
    insertBoreDiameter: number;
    insertBoreChamfer: number;
    insertBottomZ: 4.4 | 4.9 | 6.44 | 8.04 | 10.37;
    insertTopZ: number;
    bearingZ: number;
    topZ: 8 | 9.5 | 6.8 | 11.9 | 14.9;
    threadDepth: 4.4 | 4.9 | 6.44 | 8.04 | 10.37;
    diameter: 6;
    threadPitch: 1;
    acrossFlats: 10;
    height: 8;
    bodyHeight: 4.9;
    mouthDiameter: 6.75;
} | {
    acrossCorners: number;
    boreMinorDiameter: number;
    faceDiameter: 8 | 10 | 16 | 13 | 18;
    outerChamferAngle: number;
    outerChamferDepth: number;
    boreChamferAngle: number;
    boreChamferDepth: number;
    threadExitDiameter: 6 | 8 | 5 | 10 | 12;
    threadExitChamferDepth: number;
    collarDiameter: 8 | 10 | 16 | 13 | 18;
    collarTopChamfer: number;
    pocketDiameter: number;
    insertBoreDiameter: number;
    insertBoreChamfer: number;
    insertBottomZ: 4.4 | 4.9 | 6.44 | 8.04 | 10.37;
    insertTopZ: number;
    bearingZ: number;
    topZ: 8 | 9.5 | 6.8 | 11.9 | 14.9;
    threadDepth: 4.4 | 4.9 | 6.44 | 8.04 | 10.37;
    diameter: 8;
    threadPitch: 1.25;
    acrossFlats: 13;
    height: 9.5;
    bodyHeight: 6.44;
    mouthDiameter: 8.75;
} | {
    acrossCorners: number;
    boreMinorDiameter: number;
    faceDiameter: 8 | 10 | 16 | 13 | 18;
    outerChamferAngle: number;
    outerChamferDepth: number;
    boreChamferAngle: number;
    boreChamferDepth: number;
    threadExitDiameter: 6 | 8 | 5 | 10 | 12;
    threadExitChamferDepth: number;
    collarDiameter: 8 | 10 | 16 | 13 | 18;
    collarTopChamfer: number;
    pocketDiameter: number;
    insertBoreDiameter: number;
    insertBoreChamfer: number;
    insertBottomZ: 4.4 | 4.9 | 6.44 | 8.04 | 10.37;
    insertTopZ: number;
    bearingZ: number;
    topZ: 8 | 9.5 | 6.8 | 11.9 | 14.9;
    threadDepth: 4.4 | 4.9 | 6.44 | 8.04 | 10.37;
    diameter: 10;
    threadPitch: 1.5;
    acrossFlats: 16;
    height: 11.9;
    bodyHeight: 8.04;
    mouthDiameter: 10.8;
} | {
    acrossCorners: number;
    boreMinorDiameter: number;
    faceDiameter: 8 | 10 | 16 | 13 | 18;
    outerChamferAngle: number;
    outerChamferDepth: number;
    boreChamferAngle: number;
    boreChamferDepth: number;
    threadExitDiameter: 6 | 8 | 5 | 10 | 12;
    threadExitChamferDepth: number;
    collarDiameter: 8 | 10 | 16 | 13 | 18;
    collarTopChamfer: number;
    pocketDiameter: number;
    insertBoreDiameter: number;
    insertBoreChamfer: number;
    insertBottomZ: 4.4 | 4.9 | 6.44 | 8.04 | 10.37;
    insertTopZ: number;
    bearingZ: number;
    topZ: 8 | 9.5 | 6.8 | 11.9 | 14.9;
    threadDepth: 4.4 | 4.9 | 6.44 | 8.04 | 10.37;
    diameter: 12;
    threadPitch: 1.75;
    acrossFlats: 18;
    height: 14.9;
    bodyHeight: 10.37;
    mouthDiameter: 13;
};
