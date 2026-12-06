import type { RawModelprinterParams } from "../../parse-model-string";
export declare function parseHollowPositioningArmTubeModelParams(raw: RawModelprinterParams): {
    outerDiameter: number;
    innerDiameter: number;
    startLength: number;
    endLength: number;
    bendRadius: number;
    bendAngle: number;
    ribPitch: number;
    ribDepth: number;
    fn: "hollowpositioningarmtube";
};
