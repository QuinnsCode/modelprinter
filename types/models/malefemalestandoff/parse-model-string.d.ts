import type { RawModelprinterParams } from "../../parse-model-string";
export declare function parseMaleFemaleStandoffModelParams(raw: RawModelprinterParams): {
    metricSize: "M3" | "M4" | "M5" | "M6" | "M2" | "M2.5" | "M8" | "M10" | "M12";
    acrossFlats: number;
    length: number;
    studLength: number;
    femaleDepth: number;
    hex: true;
    leftHand: boolean;
    showThreads: boolean;
    fn: "malefemalestandoff";
    threadPitch?: number | undefined;
    bodyChamfer?: number | undefined;
    studChamfer?: number | undefined;
    mouthChamfer?: number | undefined;
} & {
    threadPitch: number;
    bodyChamfer: number;
    studChamfer: number;
    mouthChamfer: number;
};
