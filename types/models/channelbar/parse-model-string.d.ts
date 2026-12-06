import type { RawModelprinterParams } from "../../parse-model-string";
export declare function parseChannelBarModelParams(raw: RawModelprinterParams): {
    width: number;
    height: number;
    webThickness: number;
    flangeThickness: number;
    length: number;
    innerRadius: number;
    tipRadius: number;
    fn: "channelbar";
};
