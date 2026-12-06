import type { RawModelprinterParams } from "../../parse-model-string";
export declare function parseCableGrommetModelParams(raw: RawModelprinterParams): {
    panelHoleDiameter: number;
    innerDiameter: number;
    outerDiameter: number;
    height: number;
    grooveWidth: number;
    grooveDepth: number;
    symmetricRing: true;
    fn: "cablegrommet";
};
