import type { RawModelprinterParams } from "../../parse-model-string";
export declare function parseDowelPinModelParams(raw: RawModelprinterParams): {
    iso8734: true;
    diameter: number;
    length: number;
    fn: "dowelpin";
    endLeadLength?: number | undefined;
    endLeadAngle?: number | undefined;
} & {
    diameter: number;
    length: 4 | 6 | 3 | 8 | 30 | 45 | 60 | 5 | 10 | 90 | 24 | 20 | 12 | 32 | 16 | 22 | 50 | 40 | 80 | 14 | 100 | 26 | 28 | 35 | 55 | 65 | 70 | 75 | 85 | 95;
    endLeadLength: 2 | 3 | 0.5 | 0.2 | 0.35 | 0.8 | 3.5 | 0.4 | 1.6 | 2.5 | 1.2 | 0.3 | 0.63;
    endLeadAngle: 15;
};
