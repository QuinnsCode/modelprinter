import type { z } from "zod";
import { type RawModelprinterParams } from "./parse-model-string";
/** The discriminator shared by every normalized model definition. */
export type RegisteredModelDefinition = {
    fn: string;
    [property: string]: unknown;
};
type IsUnion<Value, Whole = Value> = Value extends Whole ? [Whole] extends [Value] ? false : true : never;
type LowercaseLetter = "a" | "b" | "c" | "d" | "e" | "f" | "g" | "h" | "i" | "j" | "k" | "l" | "m" | "n" | "o" | "p" | "q" | "r" | "s" | "t" | "u" | "v" | "w" | "x" | "y" | "z";
type HasLiteralLetters<Name extends string> = string extends Name ? false : Name extends "" ? true : Name extends `${infer First}${infer Rest}` ? First extends LowercaseLetter ? HasLiteralLetters<Rest> : false : false;
type LiteralModelName<Name extends string> = [Name] extends [""] ? never : string extends Name ? never : true extends IsUnion<Name> ? never : HasLiteralLetters<Name> extends true ? Name : never;
export type ModelRegistration<Name extends string = string, Schema extends z.ZodType<{
    fn: Name;
}, unknown> = z.ZodType<{
    fn: Name;
}, unknown>> = {
    readonly name: Name;
    readonly schema: Schema;
    /** Validate and normalize raw parameters with the model's schema. */
    readonly parse: (params: RawModelprinterParams) => z.output<NoInfer<Schema>>;
    /** Optional model-local expansion of shorthand into a canonical string. */
    readonly normalizeString?: (value: string) => string;
};
/** Preserve the literal name and schema output without widening either. */
export declare function defineModel<const Name extends string, Schema extends z.ZodType<{
    fn: NoInfer<Name>;
}, unknown>>(model: ModelRegistration<Name, Schema> & {
    readonly name: LiteralModelName<NoInfer<Name>>;
}): ModelRegistration<Name, Schema>;
/** Explicit registrations belong to this instance, never to globalThis. */
export declare class ModelRegistry {
    private readonly models;
    register<const Name extends string, Schema extends z.ZodType<{
        fn: NoInfer<Name>;
    }, unknown>>(model: ModelRegistration<Name, Schema> & {
        readonly name: LiteralModelName<NoInfer<Name>>;
    }): void;
    getModelNames(): string[];
    normalize(params: RawModelprinterParams): RawModelprinterParams;
    parse(params: RawModelprinterParams): RegisteredModelDefinition;
}
export {};
