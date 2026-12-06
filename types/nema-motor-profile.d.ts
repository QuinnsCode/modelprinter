/** Analytic cap/core clearance checks; no renderer or meshes are needed. */
type NemaProfile = {
    width: number;
    chamfer: number;
    stepped: boolean;
    recessRadius: number;
    filletRadius: number;
};
export declare function isInsideNemaFace(x: number, y: number, p: NemaProfile): boolean;
/** Reject a bore/head that touches or crosses a straight edge or either kind of arc. */
export declare function fitsNemaCircle(x: number, y: number, radius: number, p: NemaProfile): boolean;
/** A through mounting bore must remain entirely outside the core profile. */
export declare function clearsNemaCircle(x: number, y: number, radius: number, p: NemaProfile): boolean;
export {};
