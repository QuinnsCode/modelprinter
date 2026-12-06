import type { RawModelprinterParams } from "../../parse-model-string";
export declare function parseZeeBarModelParams(raw: RawModelprinterParams): {
    height: number;
    upperWidth: number;
    lowerWidth: number;
    thickness: number;
    bendRadius: number;
    length: number;
    fn: "zeebar";
};
