import type { RawModelprinterParams } from "../../parse-model-string";
export declare function parseHatSectionModelParams(raw: RawModelprinterParams): {
    crownWidth: number;
    height: number;
    lipWidth: number;
    thickness: number;
    bendRadius: number;
    length: number;
    fn: "hatsection";
};
