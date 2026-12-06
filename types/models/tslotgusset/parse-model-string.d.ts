import type { RawModelprinterParams } from "../../parse-model-string";
export declare function parseTSlotGussetModelParams(raw: RawModelprinterParams): {
    width: number;
    height: number;
    thickness: number;
    rightTriangle: true;
    slotCount: 2;
    slot: [number, number];
    centers: [number, number];
    edgeMargin: number;
    fn: "tslotgusset";
};
