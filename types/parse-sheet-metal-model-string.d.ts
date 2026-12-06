import type { RawModelprinterParams } from "./parse-model-string";
export declare function parseSheetMetalModelParams(raw: RawModelprinterParams): {
    plate: boolean;
    angle: boolean;
    channel: boolean;
    width: number;
    baseLength: number;
    flangeHeight: number;
    thickness: number;
    insideBendRadius: number;
    holes: ({
        round: true;
        slot: false;
        diameter: number;
        panel: "right" | "left" | "base";
        u: number;
        v: number;
    } | {
        round: false;
        slot: true;
        length: number;
        width: number;
        axis: "u" | "v";
        panel: "right" | "left" | "base";
        u: number;
        v: number;
    })[];
    fn: "sheetmetal";
};
