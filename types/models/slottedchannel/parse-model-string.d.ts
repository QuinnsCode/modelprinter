import type { RawModelprinterParams } from "../../parse-model-string";
export declare function parseSlottedChannelModelParams(raw: RawModelprinterParams): {
    width: number;
    height: number;
    thickness: number;
    innerRadius: number;
    length: number;
    slotCount: number;
    slotWidth: number;
    slotLength: number;
    pitch: number;
    endOffset: number;
    fn: "slottedchannel";
};
