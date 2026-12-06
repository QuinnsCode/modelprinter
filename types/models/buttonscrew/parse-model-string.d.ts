import type { RawModelprinterParams } from "../../parse-model-string";
export declare function parseButtonScrewModelParams(raw: RawModelprinterParams): {
    iso73801: true;
    metricSize: "M3" | "M4" | "M5" | "M6";
    length: number;
    hexSocket: true;
    fullThread: true;
    leftHanded: false;
    threadClass: "6g";
    showThreads: boolean;
    fn: "buttonscrew";
    threadPitch?: number | undefined;
} & {
    threadPitch: 1 | 0.5 | 0.7 | 0.8;
};
