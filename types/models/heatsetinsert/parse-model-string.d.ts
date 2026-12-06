import type { RawModelprinterParams } from "../../parse-model-string";
export declare function parseHeatSetInsertModelParams(raw: RawModelprinterParams): {
    diameter: number;
    threadPitch: 1 | 0.5 | 0.7 | 0.8;
    threadMinorDiameter: number;
    threadPitchDiameter: number;
    rootOuterDiameter: number;
    metricSize: "M3" | "M4" | "M5" | "M6";
    outerDiameter: number;
    length: number;
    knurlDepth: number;
    knurlPitch: number;
    knurlTeeth: number;
    diamondKnurl: true;
    leftHand: boolean;
    showThreads: boolean;
    fn: "heatsetinsert";
};
