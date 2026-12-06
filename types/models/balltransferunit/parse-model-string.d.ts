import type { RawModelprinterParams } from "../../parse-model-string";
export declare function parseBallTransferUnitModelParams(raw: RawModelprinterParams): {
    ballDiameter: number;
    bodyDiameter: number;
    height: number;
    ballProtrusion: number;
    flangeDiameter: number;
    flangeThickness: number;
    pitchCircleDiameter: number;
    holeDiameter: number;
    socketClearance: number;
    faceThreeHole: true;
    fn: "balltransferunit";
};
