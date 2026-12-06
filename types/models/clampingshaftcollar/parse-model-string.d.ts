import type { RawModelprinterParams } from "../../parse-model-string";
export declare function parseClampingShaftCollarModelParams(raw: RawModelprinterParams): {
    threadPitch: number;
    screwZ: number;
    clampX: number;
    clearanceHoleDiameter: number;
    boreDiameter: number;
    outerDiameter: number;
    width: number;
    splitWidth: number;
    singleClamp: true;
    metricSize: "M3" | "M4" | "M5" | "M6" | "M2" | "M2.5" | "M8" | "M10" | "M12";
    leftHanded: boolean;
    threadClass: "6H";
    chamfer: number;
    fn: "clampingshaftcollar";
};
