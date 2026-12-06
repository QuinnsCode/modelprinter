import type { RawModelprinterParams } from "../../parse-model-string";
export declare function parseSplitWasherModelParams(raw: RawModelprinterParams): {
    innerDiameter: number;
    outerDiameter: number;
    thickness: number;
    rise: number;
    gapAngle: number;
    rectangular: true;
    leftHanded: boolean;
    fn: "splitwasher";
};
