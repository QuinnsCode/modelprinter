import { type RawModelprinterParams } from "../../parse-model-string";
export declare function parseThreadedRodModelParams(raw: RawModelprinterParams): {
    threadPitch: number;
    metricSize: "M3" | "M4" | "M5" | "M6" | "M2" | "M2.5" | "M8" | "M10" | "M12" | "M16" | "M20";
    length: number;
    chamfer: number;
    leftHand: boolean;
    fn: "threadedrod";
};
/** Validate flags before omitting explicit default handedness. */
export declare function normalizeThreadedRodModelString(value: string): string;
