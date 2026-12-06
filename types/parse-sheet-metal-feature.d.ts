import { type SheetMetalHole, type SheetMetalModelProps } from "./sheet-metal-schema";
/** Compile face-relative feature language to panel-local coordinates. */
export declare function parseSheetMetalFeature(feature: string, flags: Pick<SheetMetalModelProps, "plate" | "angle" | "channel">): SheetMetalHole;
