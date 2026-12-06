import type { RawModelprinterParams } from "../../parse-model-string";
export declare function parsePerforatedAngleModelParams(raw: RawModelprinterParams): {
    width: number;
    height: number;
    thickness: number;
    length: number;
    innerRadius: number;
    holeCount: number;
    holeDiameter: number;
    pitch: number;
    endOffset: number;
    legOffset: number;
    fn: "perforatedangle";
};
