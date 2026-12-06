import type { RawModelprinterParams } from "../../parse-model-string";
export declare function parsePushFitPlugModelParams(raw: RawModelprinterParams): {
    tubeDiameter: number;
    length: number;
    headDiameter: number;
    headThickness: number;
    fn: "pushfitplug";
};
