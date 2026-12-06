import type { RawModelprinterParams } from "../../parse-model-string";
export declare function parseRigidCouplerModelParams(raw: RawModelprinterParams): {
    threadPitch: number;
    boreBDiameter: number;
    screwEndOffset: number;
    screwAngle: number;
    boreDiameter: number;
    outerDiameter: number;
    length: number;
    screwCount: 4;
    setScrew: true;
    metricSize: "M3" | "M4" | "M5" | "M6" | "M2" | "M2.5" | "M8" | "M10" | "M12";
    leftHanded: boolean;
    threadClass: "6H";
    chamfer: number;
    fn: "rigidcoupler";
};
