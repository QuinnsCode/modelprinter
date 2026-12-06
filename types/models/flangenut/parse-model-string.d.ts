import type { RawModelprinterParams } from "../../parse-model-string";
export declare function parseFlangeNutModelParams(raw: RawModelprinterParams): {
    iso4161: true;
    metricSize: "M5" | "M6" | "M8" | "M10" | "M12" | "M14" | "M16" | "M20";
    plainFace: true;
    rightHanded: true;
    threadClass: "6H";
    showThreads: boolean;
    fn: "flangenut";
    threadPitch?: number | undefined;
} & {
    threadPitch: 2 | 1 | 0.8 | 1.5 | 2.5 | 1.25 | 1.75;
};
