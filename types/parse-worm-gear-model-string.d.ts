import type { RawModelprinterParams } from "./parse-model-string";
export declare function parseWormGearModelParams(raw: RawModelprinterParams): {
    module: number;
    pitchDiameter: number;
    length: number;
    starts: number;
    pressureAngle: number;
    backlash: number;
    clearance: number;
    boreDiameter: number;
    leftHanded: boolean;
    phase: number;
    radialSegments: number;
    segmentsPerTurn: number;
    fn: "wormgear";
};
