import type { RawModelprinterParams } from "../../parse-model-string";
export declare function parseUflModelParams(raw: RawModelprinterParams): {
    groundPitch: number;
    groundPadWidth: number;
    groundPadHeight: number;
    signalPadWidth: number;
    signalPadHeight: number;
    signalPadX: number;
    fn: "ufl";
};
