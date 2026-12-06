import { type RawModelprinterParams } from "../../parse-model-string";
export declare function parseBallBearingModelParams(raw: RawModelprinterParams): {
    innerDiameter: number;
    outerDiameter: number;
    width: number;
    topSideOpen: boolean;
    topSideShielded: boolean;
    topSideSealed: boolean;
    bottomSideOpen: boolean;
    bottomSideShielded: boolean;
    bottomSideSealed: boolean;
    fn: "ballbearing";
};
export declare function normalizeBallBearingModelString(value: string): string;
