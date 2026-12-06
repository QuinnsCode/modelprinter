import type { RawModelprinterParams } from "../../parse-model-string";
export declare function parseFemaleStandoffModelParams(raw: RawModelprinterParams): {
    metricSize: "M3" | "M4" | "M5" | "M6" | "M2" | "M2.5" | "M8" | "M10" | "M12";
    length: number;
    hex: true;
    threadedThrough: true;
    leftHand: boolean;
    showThreads: boolean;
    fn: "femalestandoff";
    acrossFlats?: number | undefined;
    threadPitch?: number | undefined;
    endChamfer?: number | undefined;
} & {
    acrossFlats: number;
    threadPitch: number;
    endChamfer: number;
};
