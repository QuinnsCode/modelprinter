import type { RawModelprinterParams } from "../../parse-model-string";
export declare function parseRectangularBarModelParams(raw: RawModelprinterParams): {
    width: number;
    height: number;
    length: number;
    cornerRadius: number;
    fn: "rectangularbar";
};
