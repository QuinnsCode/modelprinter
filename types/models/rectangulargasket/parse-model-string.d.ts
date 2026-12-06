import type { RawModelprinterParams } from "../../parse-model-string";
export declare function parseRectangularGasketModelParams(raw: RawModelprinterParams): {
    width: number;
    height: number;
    border: number;
    thickness: number;
    cornerRadius: number;
    flatFrame: true;
    fn: "rectangulargasket";
};
