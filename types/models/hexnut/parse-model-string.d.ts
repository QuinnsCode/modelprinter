import type { RawModelprinterParams } from "../../parse-model-string";
export declare function parseHexNutModelParams(raw: RawModelprinterParams): {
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
};
