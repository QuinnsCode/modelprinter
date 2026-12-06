import type { RawModelprinterParams } from "../../parse-model-string";
export declare function parseFlatCableClipModelParams(raw: RawModelprinterParams): {
    innerWidth: number;
    innerHeight: number;
    depth: number;
    thickness: number;
    footLength: number;
    holeCount: 2;
    holeDiameter: number;
    holePitch: number;
    fn: "flatcableclip";
};
