import type { RawModelprinterParams } from "../../parse-model-string";
export declare function parseFlatGasketModelParams(raw: RawModelprinterParams): {
    innerDiameter: number;
    outerDiameter: number;
    thickness: number;
    flatAnnulus: true;
    fn: "flatgasket";
};
