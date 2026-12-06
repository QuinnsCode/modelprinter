import type { RawModelprinterParams } from "../../parse-model-string";
export declare function parseTSlotInsideCornerModelParams(raw: RawModelprinterParams): {
    width: number;
    legLength: number;
    thickness: number;
    angle: 90;
    holeCount: 2;
    holeDiameter: number;
    holeOffset: number;
    bendRadius: number;
    fn: "tslotinsidecorner";
};
