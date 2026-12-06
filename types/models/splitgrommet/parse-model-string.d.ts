import type { RawModelprinterParams } from "../../parse-model-string";
export declare function parseSplitGrommetModelParams(raw: RawModelprinterParams): {
    panelHoleDiameter: number;
    innerDiameter: number;
    outerDiameter: number;
    height: number;
    grooveWidth: number;
    grooveDepth: number;
    splitWidth: number;
    fn: "splitgrommet";
};
