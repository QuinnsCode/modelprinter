import type { RawModelprinterParams } from "../../parse-model-string";
export declare function parseTSlotExtrusionModelParams(raw: RawModelprinterParams): {
    width: number;
    height: number;
    length: number;
    fourTSolid: true;
    slotWidth: number;
    pocketWidth: number;
    pocketDepth: number;
    lipThickness: number;
    boreDiameter: number;
    cornerRadius: number;
    fn: "tslotextrusion";
};
