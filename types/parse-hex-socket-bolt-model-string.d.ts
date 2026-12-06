import type { RawModelprinterParams } from "./parse-model-string";
export declare const parseHexSocketBoltModelParams: (raw: RawModelprinterParams) => {
    metricSize: "M3" | "M4" | "M5" | "M6" | "M2" | "M2.5" | "M8" | "M10" | "M12";
    length: number;
    showThreads: boolean;
    fn: "hexsocketbolt";
};
