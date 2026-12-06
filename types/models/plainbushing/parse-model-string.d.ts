import type { RawModelprinterParams } from "../../parse-model-string";
export declare function parsePlainBushingModelParams(raw: RawModelprinterParams): {
    innerDiameter: number;
    outerDiameter: number;
    length: number;
    plainClosed: true;
    edgeChamfer: number;
    fn: "plainbushing";
};
