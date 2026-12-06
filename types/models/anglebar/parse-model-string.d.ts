import type { RawModelprinterParams } from "../../parse-model-string";
export declare function parseAngleBarModelParams(raw: RawModelprinterParams): {
    width: number;
    height: number;
    thickness: number;
    length: number;
    innerRadius: number;
    tipRadius: number;
    fn: "anglebar";
};
