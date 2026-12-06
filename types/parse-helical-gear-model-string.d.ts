import type { RawModelprinterParams } from "./parse-model-string";
export declare function parseHelicalGearModelParams(raw: RawModelprinterParams): {
    helixAngle: number;
    leftHanded: boolean;
    segmentsPerTurn: number;
    toothCount: number;
    module: number;
    faceWidth: number;
    pressureAngle: number;
    backlash: number;
    clearance: number;
    boreDiameter: number;
    hubDiameter: number;
    hubLength: number;
    phase: number;
    segmentsPerTooth: number;
    fn: "helicalgear";
};
