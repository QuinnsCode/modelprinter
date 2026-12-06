import type { RawModelprinterParams } from "../../parse-model-string";
export declare function parseNylonLockNutModelParams(raw: RawModelprinterParams): {
    iso7040: true;
    metricSize: "M5" | "M6" | "M8" | "M10" | "M12";
    rightHanded: true;
    threadClass: "6H";
    showThreads: boolean;
    fn: "nylonlocknut";
    threadPitch?: number | undefined;
} & {
    threadPitch: 1 | 0.8 | 1.5 | 1.25 | 1.75;
};
