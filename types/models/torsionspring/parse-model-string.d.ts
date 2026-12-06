import type { RawModelprinterParams } from "../../parse-model-string";
export declare function parseTorsionSpringModelParams(raw: RawModelprinterParams): {
    fn: "torsionspring";
    pitch: number;
    outerDiameter: number;
    wireDiameter: number;
    turns: number;
    startLegLength: number;
    endLegLength: number;
    leftHand: boolean;
};
