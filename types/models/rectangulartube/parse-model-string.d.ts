import type { RawModelprinterParams } from "../../parse-model-string";
export declare function parseRectangularTubeModelParams(raw: RawModelprinterParams): {
    width: number;
    height: number;
    wallThickness: number;
    length: number;
    outerRadius: number;
    innerRadius: number;
    fn: "rectangulartube";
};
