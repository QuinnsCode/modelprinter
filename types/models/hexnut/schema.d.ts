import { z } from "zod";
/** Pinned ISO 4032:2023 Table 1 (grade A, no washer-face): nominal/max s,m
 * and maximum bore-mouth diameter da. This is an untoleranced visual contract.
 * https://cdn.standards.iteh.ai/samples/75016/5b1f83bd2dc44fc199973e9957a75086/ISO-4032-2023.pdf
 * Fixed chamfers and datums are documented in docs/hex-nut.md.
 */
export declare const hexNutDimensions: {
    readonly M5: {
        readonly diameter: 5;
        readonly threadPitch: 0.8;
        readonly acrossFlats: 8;
        readonly height: 4.7;
        readonly mouthDiameter: 5.75;
    };
    readonly M6: {
        readonly diameter: 6;
        readonly threadPitch: 1;
        readonly acrossFlats: 10;
        readonly height: 5.2;
        readonly mouthDiameter: 6.75;
    };
    readonly M8: {
        readonly diameter: 8;
        readonly threadPitch: 1.25;
        readonly acrossFlats: 13;
        readonly height: 6.8;
        readonly mouthDiameter: 8.75;
    };
    readonly M10: {
        readonly diameter: 10;
        readonly threadPitch: 1.5;
        readonly acrossFlats: 16;
        readonly height: 8.4;
        readonly mouthDiameter: 10.8;
    };
    readonly M12: {
        readonly diameter: 12;
        readonly threadPitch: 1.75;
        readonly acrossFlats: 18;
        readonly height: 10.8;
        readonly mouthDiameter: 12.96;
    };
};
/** DIN 934 regular hex nuts, nominal visual envelopes in millimeters.
 * Nominal envelopes: https://www.boltdepot.com/fastener-information/nuts-washers/Metric-Nut-Dimensions.aspx
 * Mouth diameters are fixed visualization choices (1.08D), not tolerances.
 */
export declare const hexNutDinDimensions: {
    readonly "M1.6": {
        readonly diameter: 1.6;
        readonly threadPitch: 0.35;
        readonly acrossFlats: 3.2;
        readonly height: 1.3;
        readonly mouthDiameter: 1.728;
    };
    readonly M2: {
        readonly diameter: 2;
        readonly threadPitch: 0.4;
        readonly acrossFlats: 4;
        readonly height: 1.6;
        readonly mouthDiameter: 2.16;
    };
    readonly "M2.5": {
        readonly diameter: 2.5;
        readonly threadPitch: 0.45;
        readonly acrossFlats: 5;
        readonly height: 2;
        readonly mouthDiameter: 2.7;
    };
    readonly M3: {
        readonly diameter: 3;
        readonly threadPitch: 0.5;
        readonly acrossFlats: 5.5;
        readonly height: 2.4;
        readonly mouthDiameter: 3.24;
    };
    readonly "M3.5": {
        readonly diameter: 3.5;
        readonly threadPitch: 0.6;
        readonly acrossFlats: 6;
        readonly height: 2.8;
        readonly mouthDiameter: 3.78;
    };
    readonly M4: {
        readonly diameter: 4;
        readonly threadPitch: 0.7;
        readonly acrossFlats: 7;
        readonly height: 3.2;
        readonly mouthDiameter: 4.32;
    };
    readonly M5: {
        readonly diameter: 5;
        readonly threadPitch: 0.8;
        readonly acrossFlats: 8;
        readonly height: 4;
        readonly mouthDiameter: 5.4;
    };
    readonly M6: {
        readonly diameter: 6;
        readonly threadPitch: 1;
        readonly acrossFlats: 10;
        readonly height: 5;
        readonly mouthDiameter: 6.48;
    };
    readonly M7: {
        readonly diameter: 7;
        readonly threadPitch: 1;
        readonly acrossFlats: 11;
        readonly height: 5.5;
        readonly mouthDiameter: 7.56;
    };
    readonly M8: {
        readonly diameter: 8;
        readonly threadPitch: 1.25;
        readonly acrossFlats: 13;
        readonly height: 6.5;
        readonly mouthDiameter: 8.64;
    };
    readonly M10: {
        readonly diameter: 10;
        readonly threadPitch: 1.5;
        readonly acrossFlats: 17;
        readonly height: 8;
        readonly mouthDiameter: 10.8;
    };
    readonly M12: {
        readonly diameter: 12;
        readonly threadPitch: 1.75;
        readonly acrossFlats: 19;
        readonly height: 10;
        readonly mouthDiameter: 12.96;
    };
    readonly M14: {
        readonly diameter: 14;
        readonly threadPitch: 2;
        readonly acrossFlats: 22;
        readonly height: 11;
        readonly mouthDiameter: 15.12;
    };
    readonly M16: {
        readonly diameter: 16;
        readonly threadPitch: 2;
        readonly acrossFlats: 24;
        readonly height: 13;
        readonly mouthDiameter: 17.28;
    };
    readonly M18: {
        readonly diameter: 18;
        readonly threadPitch: 2.5;
        readonly acrossFlats: 27;
        readonly height: 15;
        readonly mouthDiameter: 19.44;
    };
    readonly M20: {
        readonly diameter: 20;
        readonly threadPitch: 2.5;
        readonly acrossFlats: 30;
        readonly height: 16;
        readonly mouthDiameter: 21.6;
    };
    readonly M22: {
        readonly diameter: 22;
        readonly threadPitch: 2.5;
        readonly acrossFlats: 32;
        readonly height: 18;
        readonly mouthDiameter: 23.76;
    };
    readonly M24: {
        readonly diameter: 24;
        readonly threadPitch: 3;
        readonly acrossFlats: 36;
        readonly height: 19;
        readonly mouthDiameter: 25.92;
    };
};
export declare const hexNutMetricSizeSchema: z.ZodEnum<{
    M3: "M3";
    M4: "M4";
    M5: "M5";
    M6: "M6";
    M2: "M2";
    "M2.5": "M2.5";
    M8: "M8";
    M10: "M10";
    M12: "M12";
    M14: "M14";
    M16: "M16";
    M20: "M20";
    "M1.6": "M1.6";
    "M3.5": "M3.5";
    M7: "M7";
    M18: "M18";
    M22: "M22";
    M24: "M24";
}>;
/** ASME B18.2.2 regular hex nut nominal visual envelopes; UNC coarse pitches.
 * Small numbered sizes use ASME B18.2.2 small-pattern hex envelopes.
 * Nominal inch envelopes: Bolt Depot US Nut Size Table (hex nut and
 * machine screw nut columns), not a maximum/tolerance table.
 * https://www.boltdepot.com/fastener-information/nuts-washers/US-Nut-Dimensions.aspx
 * All exported dimensions are millimeters. Mouths use the visual 1.08D rule.
 */
export declare const hexNutImperialDimensions: {
    readonly "#2": {
        diameter: number;
        threadPitch: number;
        threadsPerInch: number;
        acrossFlats: number;
        height: number;
        mouthDiameter: number;
    };
    readonly "#4": {
        diameter: number;
        threadPitch: number;
        threadsPerInch: number;
        acrossFlats: number;
        height: number;
        mouthDiameter: number;
    };
    readonly "#6": {
        diameter: number;
        threadPitch: number;
        threadsPerInch: number;
        acrossFlats: number;
        height: number;
        mouthDiameter: number;
    };
    readonly "#8": {
        diameter: number;
        threadPitch: number;
        threadsPerInch: number;
        acrossFlats: number;
        height: number;
        mouthDiameter: number;
    };
    readonly "#10": {
        diameter: number;
        threadPitch: number;
        threadsPerInch: number;
        acrossFlats: number;
        height: number;
        mouthDiameter: number;
    };
    readonly "#12": {
        diameter: number;
        threadPitch: number;
        threadsPerInch: number;
        acrossFlats: number;
        height: number;
        mouthDiameter: number;
    };
    readonly "1/4": {
        diameter: number;
        threadPitch: number;
        threadsPerInch: number;
        acrossFlats: number;
        height: number;
        mouthDiameter: number;
    };
    readonly "5/16": {
        diameter: number;
        threadPitch: number;
        threadsPerInch: number;
        acrossFlats: number;
        height: number;
        mouthDiameter: number;
    };
    readonly "3/8": {
        diameter: number;
        threadPitch: number;
        threadsPerInch: number;
        acrossFlats: number;
        height: number;
        mouthDiameter: number;
    };
    readonly "7/16": {
        diameter: number;
        threadPitch: number;
        threadsPerInch: number;
        acrossFlats: number;
        height: number;
        mouthDiameter: number;
    };
    readonly "1/2": {
        diameter: number;
        threadPitch: number;
        threadsPerInch: number;
        acrossFlats: number;
        height: number;
        mouthDiameter: number;
    };
    readonly "5/8": {
        diameter: number;
        threadPitch: number;
        threadsPerInch: number;
        acrossFlats: number;
        height: number;
        mouthDiameter: number;
    };
    readonly "3/4": {
        diameter: number;
        threadPitch: number;
        threadsPerInch: number;
        acrossFlats: number;
        height: number;
        mouthDiameter: number;
    };
    readonly "7/8": {
        diameter: number;
        threadPitch: number;
        threadsPerInch: number;
        acrossFlats: number;
        height: number;
        mouthDiameter: number;
    };
    readonly "1": {
        diameter: number;
        threadPitch: number;
        threadsPerInch: number;
        acrossFlats: number;
        height: number;
        mouthDiameter: number;
    };
};
export declare const hexNutImperialSizeSchema: z.ZodEnum<{
    1: "1";
    "#2": "#2";
    "#4": "#4";
    "#6": "#6";
    "#8": "#8";
    "#10": "#10";
    "#12": "#12";
    "1/4": "1/4";
    "5/16": "5/16";
    "3/8": "3/8";
    "7/16": "7/16";
    "1/2": "1/2";
    "5/8": "5/8";
    "3/4": "3/4";
    "7/8": "7/8";
}>;
export declare const hexNutModelPropsSchema: z.ZodPipe<z.ZodObject<{
    iso4032: z.ZodOptional<z.ZodBoolean>;
    din934: z.ZodOptional<z.ZodBoolean>;
    asmeb1822: z.ZodOptional<z.ZodBoolean>;
    metricSize: z.ZodOptional<z.ZodEnum<{
        M3: "M3";
        M4: "M4";
        M5: "M5";
        M6: "M6";
        M2: "M2";
        "M2.5": "M2.5";
        M8: "M8";
        M10: "M10";
        M12: "M12";
        M14: "M14";
        M16: "M16";
        M20: "M20";
        "M1.6": "M1.6";
        "M3.5": "M3.5";
        M7: "M7";
        M18: "M18";
        M22: "M22";
        M24: "M24";
    }>>;
    imperialSize: z.ZodOptional<z.ZodEnum<{
        1: "1";
        "#2": "#2";
        "#4": "#4";
        "#6": "#6";
        "#8": "#8";
        "#10": "#10";
        "#12": "#12";
        "1/4": "1/4";
        "5/16": "5/16";
        "3/8": "3/8";
        "7/16": "7/16";
        "1/2": "1/2";
        "5/8": "5/8";
        "3/4": "3/4";
        "7/8": "7/8";
    }>>;
    threadPitch: z.ZodOptional<z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>]>, z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>, z.ZodTransform<number, string | number>>>>;
    rightHanded: z.ZodDefault<z.ZodLiteral<true>>;
    threadClass: z.ZodOptional<z.ZodEnum<{
        "6H": "6H";
        "2B": "2B";
    }>>;
    showThreads: z.ZodDefault<z.ZodBoolean>;
}, z.core.$strict>, z.ZodTransform<{
    rightHanded: true;
    showThreads: boolean;
    iso4032?: boolean | undefined;
    din934?: boolean | undefined;
    asmeb1822?: boolean | undefined;
    metricSize?: "M3" | "M4" | "M5" | "M6" | "M2" | "M2.5" | "M8" | "M10" | "M12" | "M14" | "M16" | "M20" | "M1.6" | "M3.5" | "M7" | "M18" | "M22" | "M24" | undefined;
    imperialSize?: "1" | "#2" | "#4" | "#6" | "#8" | "#10" | "#12" | "1/4" | "5/16" | "3/8" | "7/16" | "1/2" | "5/8" | "3/4" | "7/8" | undefined;
    threadPitch?: number | undefined;
    threadClass?: "6H" | "2B" | undefined;
} & {
    threadPitch: number;
    threadClass: "6H" | "2B";
    iso4032: boolean;
    din934: boolean;
    asmeb1822: boolean;
}, {
    rightHanded: true;
    showThreads: boolean;
    iso4032?: boolean | undefined;
    din934?: boolean | undefined;
    asmeb1822?: boolean | undefined;
    metricSize?: "M3" | "M4" | "M5" | "M6" | "M2" | "M2.5" | "M8" | "M10" | "M12" | "M14" | "M16" | "M20" | "M1.6" | "M3.5" | "M7" | "M18" | "M22" | "M24" | undefined;
    imperialSize?: "1" | "#2" | "#4" | "#6" | "#8" | "#10" | "#12" | "1/4" | "5/16" | "3/8" | "7/16" | "1/2" | "5/8" | "3/4" | "7/8" | undefined;
    threadPitch?: number | undefined;
    threadClass?: "6H" | "2B" | undefined;
}>>;
export declare const hexNutModelDefinitionSchema: z.ZodPipe<z.ZodObject<{
    iso4032: z.ZodOptional<z.ZodBoolean>;
    din934: z.ZodOptional<z.ZodBoolean>;
    asmeb1822: z.ZodOptional<z.ZodBoolean>;
    metricSize: z.ZodOptional<z.ZodEnum<{
        M3: "M3";
        M4: "M4";
        M5: "M5";
        M6: "M6";
        M2: "M2";
        "M2.5": "M2.5";
        M8: "M8";
        M10: "M10";
        M12: "M12";
        M14: "M14";
        M16: "M16";
        M20: "M20";
        "M1.6": "M1.6";
        "M3.5": "M3.5";
        M7: "M7";
        M18: "M18";
        M22: "M22";
        M24: "M24";
    }>>;
    imperialSize: z.ZodOptional<z.ZodEnum<{
        1: "1";
        "#2": "#2";
        "#4": "#4";
        "#6": "#6";
        "#8": "#8";
        "#10": "#10";
        "#12": "#12";
        "1/4": "1/4";
        "5/16": "5/16";
        "3/8": "3/8";
        "7/16": "7/16";
        "1/2": "1/2";
        "5/8": "5/8";
        "3/4": "3/4";
        "7/8": "7/8";
    }>>;
    threadPitch: z.ZodOptional<z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>]>, z.ZodPipe<z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>, z.ZodTransform<number, string | number>>>>;
    rightHanded: z.ZodDefault<z.ZodLiteral<true>>;
    threadClass: z.ZodOptional<z.ZodEnum<{
        "6H": "6H";
        "2B": "2B";
    }>>;
    showThreads: z.ZodDefault<z.ZodBoolean>;
    fn: z.ZodLiteral<"hexnut">;
}, z.core.$strict>, z.ZodTransform<{
    rightHanded: true;
    showThreads: boolean;
    fn: "hexnut";
    iso4032?: boolean | undefined;
    din934?: boolean | undefined;
    asmeb1822?: boolean | undefined;
    metricSize?: "M3" | "M4" | "M5" | "M6" | "M2" | "M2.5" | "M8" | "M10" | "M12" | "M14" | "M16" | "M20" | "M1.6" | "M3.5" | "M7" | "M18" | "M22" | "M24" | undefined;
    imperialSize?: "1" | "#2" | "#4" | "#6" | "#8" | "#10" | "#12" | "1/4" | "5/16" | "3/8" | "7/16" | "1/2" | "5/8" | "3/4" | "7/8" | undefined;
    threadPitch?: number | undefined;
    threadClass?: "6H" | "2B" | undefined;
} & {
    threadPitch: number;
    threadClass: "6H" | "2B";
    iso4032: boolean;
    din934: boolean;
    asmeb1822: boolean;
}, {
    rightHanded: true;
    showThreads: boolean;
    fn: "hexnut";
    iso4032?: boolean | undefined;
    din934?: boolean | undefined;
    asmeb1822?: boolean | undefined;
    metricSize?: "M3" | "M4" | "M5" | "M6" | "M2" | "M2.5" | "M8" | "M10" | "M12" | "M14" | "M16" | "M20" | "M1.6" | "M3.5" | "M7" | "M18" | "M22" | "M24" | undefined;
    imperialSize?: "1" | "#2" | "#4" | "#6" | "#8" | "#10" | "#12" | "1/4" | "5/16" | "3/8" | "7/16" | "1/2" | "5/8" | "3/4" | "7/8" | undefined;
    threadPitch?: number | undefined;
    threadClass?: "6H" | "2B" | undefined;
}>>;
export type HexNutModelPropsInput = z.input<typeof hexNutModelPropsSchema>;
export type HexNutModelProps = z.output<typeof hexNutModelPropsSchema>;
export type HexNutModelDefinition = z.output<typeof hexNutModelDefinitionSchema>;
/** Nominal dimensions in mm; lower mounting face is z=0, upper face z=height. */
export declare function getHexNutDimensions(input: HexNutModelPropsInput): {
    acrossCorners: number;
    boreMinorDiameter: number;
    faceDiameter: number;
    outerChamferAngle: number;
    outerChamferDepth: number;
    boreChamferAngle: number;
    boreChamferDepth: number;
    bearingZ: number;
    topZ: number;
    threadDepth: number;
    diameter: 5;
    threadPitch: 0.8;
    acrossFlats: 8;
    height: 4.7;
    mouthDiameter: 5.75;
} | {
    acrossCorners: number;
    boreMinorDiameter: number;
    faceDiameter: number;
    outerChamferAngle: number;
    outerChamferDepth: number;
    boreChamferAngle: number;
    boreChamferDepth: number;
    bearingZ: number;
    topZ: number;
    threadDepth: number;
    diameter: 6;
    threadPitch: 1;
    acrossFlats: 10;
    height: 5.2;
    mouthDiameter: 6.75;
} | {
    acrossCorners: number;
    boreMinorDiameter: number;
    faceDiameter: number;
    outerChamferAngle: number;
    outerChamferDepth: number;
    boreChamferAngle: number;
    boreChamferDepth: number;
    bearingZ: number;
    topZ: number;
    threadDepth: number;
    diameter: 8;
    threadPitch: 1.25;
    acrossFlats: 13;
    height: 6.8;
    mouthDiameter: 8.75;
} | {
    acrossCorners: number;
    boreMinorDiameter: number;
    faceDiameter: number;
    outerChamferAngle: number;
    outerChamferDepth: number;
    boreChamferAngle: number;
    boreChamferDepth: number;
    bearingZ: number;
    topZ: number;
    threadDepth: number;
    diameter: 10;
    threadPitch: 1.5;
    acrossFlats: 16;
    height: 8.4;
    mouthDiameter: 10.8;
} | {
    acrossCorners: number;
    boreMinorDiameter: number;
    faceDiameter: number;
    outerChamferAngle: number;
    outerChamferDepth: number;
    boreChamferAngle: number;
    boreChamferDepth: number;
    bearingZ: number;
    topZ: number;
    threadDepth: number;
    diameter: 12;
    threadPitch: 1.75;
    acrossFlats: 18;
    height: 10.8;
    mouthDiameter: 12.96;
} | {
    acrossCorners: number;
    boreMinorDiameter: number;
    faceDiameter: number;
    outerChamferAngle: number;
    outerChamferDepth: number;
    boreChamferAngle: number;
    boreChamferDepth: number;
    bearingZ: number;
    topZ: number;
    threadDepth: number;
    diameter: 1.6;
    threadPitch: 0.35;
    acrossFlats: 3.2;
    height: 1.3;
    mouthDiameter: 1.728;
} | {
    acrossCorners: number;
    boreMinorDiameter: number;
    faceDiameter: number;
    outerChamferAngle: number;
    outerChamferDepth: number;
    boreChamferAngle: number;
    boreChamferDepth: number;
    bearingZ: number;
    topZ: number;
    threadDepth: number;
    diameter: 2;
    threadPitch: 0.4;
    acrossFlats: 4;
    height: 1.6;
    mouthDiameter: 2.16;
} | {
    acrossCorners: number;
    boreMinorDiameter: number;
    faceDiameter: number;
    outerChamferAngle: number;
    outerChamferDepth: number;
    boreChamferAngle: number;
    boreChamferDepth: number;
    bearingZ: number;
    topZ: number;
    threadDepth: number;
    diameter: 2.5;
    threadPitch: 0.45;
    acrossFlats: 5;
    height: 2;
    mouthDiameter: 2.7;
} | {
    acrossCorners: number;
    boreMinorDiameter: number;
    faceDiameter: number;
    outerChamferAngle: number;
    outerChamferDepth: number;
    boreChamferAngle: number;
    boreChamferDepth: number;
    bearingZ: number;
    topZ: number;
    threadDepth: number;
    diameter: 3;
    threadPitch: 0.5;
    acrossFlats: 5.5;
    height: 2.4;
    mouthDiameter: 3.24;
} | {
    acrossCorners: number;
    boreMinorDiameter: number;
    faceDiameter: number;
    outerChamferAngle: number;
    outerChamferDepth: number;
    boreChamferAngle: number;
    boreChamferDepth: number;
    bearingZ: number;
    topZ: number;
    threadDepth: number;
    diameter: 3.5;
    threadPitch: 0.6;
    acrossFlats: 6;
    height: 2.8;
    mouthDiameter: 3.78;
} | {
    acrossCorners: number;
    boreMinorDiameter: number;
    faceDiameter: number;
    outerChamferAngle: number;
    outerChamferDepth: number;
    boreChamferAngle: number;
    boreChamferDepth: number;
    bearingZ: number;
    topZ: number;
    threadDepth: number;
    diameter: 4;
    threadPitch: 0.7;
    acrossFlats: 7;
    height: 3.2;
    mouthDiameter: 4.32;
} | {
    acrossCorners: number;
    boreMinorDiameter: number;
    faceDiameter: number;
    outerChamferAngle: number;
    outerChamferDepth: number;
    boreChamferAngle: number;
    boreChamferDepth: number;
    bearingZ: number;
    topZ: number;
    threadDepth: number;
    diameter: 5;
    threadPitch: 0.8;
    acrossFlats: 8;
    height: 4;
    mouthDiameter: 5.4;
} | {
    acrossCorners: number;
    boreMinorDiameter: number;
    faceDiameter: number;
    outerChamferAngle: number;
    outerChamferDepth: number;
    boreChamferAngle: number;
    boreChamferDepth: number;
    bearingZ: number;
    topZ: number;
    threadDepth: number;
    diameter: 6;
    threadPitch: 1;
    acrossFlats: 10;
    height: 5;
    mouthDiameter: 6.48;
} | {
    acrossCorners: number;
    boreMinorDiameter: number;
    faceDiameter: number;
    outerChamferAngle: number;
    outerChamferDepth: number;
    boreChamferAngle: number;
    boreChamferDepth: number;
    bearingZ: number;
    topZ: number;
    threadDepth: number;
    diameter: 7;
    threadPitch: 1;
    acrossFlats: 11;
    height: 5.5;
    mouthDiameter: 7.56;
} | {
    acrossCorners: number;
    boreMinorDiameter: number;
    faceDiameter: number;
    outerChamferAngle: number;
    outerChamferDepth: number;
    boreChamferAngle: number;
    boreChamferDepth: number;
    bearingZ: number;
    topZ: number;
    threadDepth: number;
    diameter: 8;
    threadPitch: 1.25;
    acrossFlats: 13;
    height: 6.5;
    mouthDiameter: 8.64;
} | {
    acrossCorners: number;
    boreMinorDiameter: number;
    faceDiameter: number;
    outerChamferAngle: number;
    outerChamferDepth: number;
    boreChamferAngle: number;
    boreChamferDepth: number;
    bearingZ: number;
    topZ: number;
    threadDepth: number;
    diameter: 10;
    threadPitch: 1.5;
    acrossFlats: 17;
    height: 8;
    mouthDiameter: 10.8;
} | {
    acrossCorners: number;
    boreMinorDiameter: number;
    faceDiameter: number;
    outerChamferAngle: number;
    outerChamferDepth: number;
    boreChamferAngle: number;
    boreChamferDepth: number;
    bearingZ: number;
    topZ: number;
    threadDepth: number;
    diameter: 12;
    threadPitch: 1.75;
    acrossFlats: 19;
    height: 10;
    mouthDiameter: 12.96;
} | {
    acrossCorners: number;
    boreMinorDiameter: number;
    faceDiameter: number;
    outerChamferAngle: number;
    outerChamferDepth: number;
    boreChamferAngle: number;
    boreChamferDepth: number;
    bearingZ: number;
    topZ: number;
    threadDepth: number;
    diameter: 14;
    threadPitch: 2;
    acrossFlats: 22;
    height: 11;
    mouthDiameter: 15.12;
} | {
    acrossCorners: number;
    boreMinorDiameter: number;
    faceDiameter: number;
    outerChamferAngle: number;
    outerChamferDepth: number;
    boreChamferAngle: number;
    boreChamferDepth: number;
    bearingZ: number;
    topZ: number;
    threadDepth: number;
    diameter: 16;
    threadPitch: 2;
    acrossFlats: 24;
    height: 13;
    mouthDiameter: 17.28;
} | {
    acrossCorners: number;
    boreMinorDiameter: number;
    faceDiameter: number;
    outerChamferAngle: number;
    outerChamferDepth: number;
    boreChamferAngle: number;
    boreChamferDepth: number;
    bearingZ: number;
    topZ: number;
    threadDepth: number;
    diameter: 18;
    threadPitch: 2.5;
    acrossFlats: 27;
    height: 15;
    mouthDiameter: 19.44;
} | {
    acrossCorners: number;
    boreMinorDiameter: number;
    faceDiameter: number;
    outerChamferAngle: number;
    outerChamferDepth: number;
    boreChamferAngle: number;
    boreChamferDepth: number;
    bearingZ: number;
    topZ: number;
    threadDepth: number;
    diameter: 20;
    threadPitch: 2.5;
    acrossFlats: 30;
    height: 16;
    mouthDiameter: 21.6;
} | {
    acrossCorners: number;
    boreMinorDiameter: number;
    faceDiameter: number;
    outerChamferAngle: number;
    outerChamferDepth: number;
    boreChamferAngle: number;
    boreChamferDepth: number;
    bearingZ: number;
    topZ: number;
    threadDepth: number;
    diameter: 22;
    threadPitch: 2.5;
    acrossFlats: 32;
    height: 18;
    mouthDiameter: 23.76;
} | {
    acrossCorners: number;
    boreMinorDiameter: number;
    faceDiameter: number;
    outerChamferAngle: number;
    outerChamferDepth: number;
    boreChamferAngle: number;
    boreChamferDepth: number;
    bearingZ: number;
    topZ: number;
    threadDepth: number;
    diameter: 24;
    threadPitch: 3;
    acrossFlats: 36;
    height: 19;
    mouthDiameter: 25.92;
} | {
    acrossCorners: number;
    boreMinorDiameter: number;
    faceDiameter: number;
    outerChamferAngle: number;
    outerChamferDepth: number;
    boreChamferAngle: number;
    boreChamferDepth: number;
    bearingZ: number;
    topZ: number;
    threadDepth: number;
    diameter: number;
    threadPitch: number;
    threadsPerInch: number;
    acrossFlats: number;
    height: number;
    mouthDiameter: number;
};
