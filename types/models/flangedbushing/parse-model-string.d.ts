import type { RawModelprinterParams } from "../../parse-model-string";
export declare function parseFlangedBushingModelParams(raw: RawModelprinterParams): {
    innerDiameter: number;
    outerDiameter: number;
    flangeDiameter: number;
    length: number;
    flangeThickness: number;
    plainClosed: true;
    fn: "flangedbushing";
};
