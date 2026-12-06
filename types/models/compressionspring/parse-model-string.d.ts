import type { RawModelprinterParams } from "../../parse-model-string";
export declare function parseCompressionSpringModelParams(raw: RawModelprinterParams): {
    custom: true;
    outerDiameter: number;
    wireDiameter: number;
    freeLength: number;
    totalTurns: number;
    closedGround: true;
    leftHanded: boolean;
    free: true;
    fn: "compressionspring";
    activeTurns?: number | undefined;
} & {
    activeTurns: number;
};
