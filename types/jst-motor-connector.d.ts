import { z } from "zod";
/** Representative motor-side headers, in mm. PH preserves the existing
 * BxB-PH profile; SH uses the BMxxB-SRSS profile. Contacts run along local Y,
 * with the socket mouth at +X and thickness along Z. matingDepth locates
 * that mouth, not the seated plug tip: subtract plugInsertionDepth for the
 * plug tip plane. The SH contact row is 0.25 mm below the cavity center.
 * https://www.jst-mfg.com/product/pdf/eng/ePH.pdf
 * https://www.jst-mfg.com/product/pdf/eng/eSH.pdf
 */
export declare function getJstMotorConnector(wireConnection: string | undefined): {
    standard: "jst_ph" | "jst_sh";
    pinCount: number;
    maxPinCount: number;
    pitch: number;
    bodyWidth: number;
    bodyHeight: number;
    matingDepth: number;
    plugInsertionDepth: number;
    plugTipWidth: number;
    plugTipHeight: number;
    cavityFloorDepth: number;
    contactLength: number;
    contactOffsetZ: number;
    pcbContactRowOffset: number;
} | undefined;
export declare const jstMotorWireConnectionSchema: z.ZodString;
