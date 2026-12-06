import type { RawModelprinterParams } from "../../parse-model-string";
export declare function parseSpacerModelParams(raw: RawModelprinterParams): {
    innerDiameter: number;
    outerDiameter: number;
    length: number;
    round: true;
    chamfer: number;
    fn: "spacer";
};
