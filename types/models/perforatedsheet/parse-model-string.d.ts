import type { RawModelprinterParams } from "../../parse-model-string";
export declare function parsePerforatedSheetModelParams(raw: RawModelprinterParams): {
    length: number;
    width: number;
    thickness: number;
    holeDiameter: number;
    pitchX: number;
    pitchY: number;
    edgeX: number;
    edgeY: number;
    stagger: number;
    fn: "perforatedsheet";
};
