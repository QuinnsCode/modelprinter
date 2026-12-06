import type { RawModelprinterParams } from "../../parse-model-string";
export declare function parseTSlotCoverStripModelParams(raw: RawModelprinterParams): {
    length: number;
    width: number;
    thickness: number;
    stemWidth: number;
    stemHeight: number;
    barbWidth: number;
    barbHeight: number;
    tee: true;
    fn: "tslotcoverstrip";
};
