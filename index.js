// src/generated/models.ts
import { z as z58 } from "zod";

// src/normalize-nema-motor-model-string.ts
function normalizeNemaMotorModelString(value) {
  if (!/^nema(?:8|17|23|34)(?:_|$)/i.test(value)) return value;
  return value.replace(/(^|_)jst([0-9]+)_(ph|sh)(?=_|$)/gi, "$1jst$3$2").replace(/(^|_)jst[_-](ph|sh)[_-]([0-9]+)(?=_|$)/gi, "$1jst$2$3").replace(/(^|_)none(?=_|$)/gi, "$1nowires").replace(/(^|_)stubs(?=_|$)/gi, "$1wirestubs");
}

// src/split-model-string-tokens.ts
function splitModelStringTokens(value) {
  const tokens = [];
  let depth = 0;
  let start = 0;
  for (let index = 0; index < value.length; index++) {
    const character = value[index];
    if (character === "(") depth++;
    if (character === ")") depth--;
    if (depth < 0 || depth > 1) throw new Error("Invalid feature parentheses");
    if (character === "_" && depth === 0) {
      tokens.push(value.slice(start, index));
      start = index + 1;
    }
  }
  if (depth !== 0) throw new Error("Unclosed feature parentheses");
  tokens.push(value.slice(start));
  if (tokens.some((token) => !token))
    throw new Error("Model strings cannot contain empty tokens");
  return tokens;
}

// src/parse-model-string.ts
var parsePart = (part) => {
  const match = part.match(/^([a-zA-Z]+)([\(\d\.\+\-].*)?$/);
  if (!match?.[1]) return void 0;
  return {
    fn: match[1].toLowerCase(),
    value: match[2]
  };
};
var parseModelStringParams = (definition) => {
  const normalizedDefinition = normalizeNemaMotorModelString(definition.trim());
  if (!normalizedDefinition) throw new Error("Model string cannot be empty");
  const parts = splitModelStringTokens(normalizedDefinition);
  const firstPart = parts[0];
  const first = parsePart(firstPart);
  const params = {};
  const fn = first?.fn ?? firstPart.toLowerCase();
  params[fn] = true;
  params.fn = fn;
  if (first?.value) {
    const numericValue = Number.parseFloat(first.value);
    if (Number.isFinite(numericValue)) params.num_pins = numericValue;
  }
  for (const part of parts.slice(1)) {
    if (!part) throw new Error("Model strings cannot contain empty tokens");
    const parsed = parsePart(part);
    if (!parsed) throw new Error(`Invalid model string token "${part}"`);
    params[parsed.fn] = parsed.value ?? true;
  }
  params.string = normalizedDefinition;
  return params;
};

// src/model-registry.ts
function defineModel(model55) {
  return model55;
}
var ModelRegistry = class {
  models = /* @__PURE__ */ new Map();
  register(model55) {
    if (typeof model55.name !== "string" || !/^[a-z]+$/.test(model55.name)) {
      throw new Error("Model names must contain only lowercase letters");
    }
    if (this.models.has(model55.name)) {
      throw new Error(
        `Modelprinter function "${model55.name}" is already registered`
      );
    }
    if (model55.normalizeString !== void 0 && typeof model55.normalizeString !== "function")
      throw new Error("Model string normalizer must be a function");
    this.models.set(model55.name, {
      name: model55.name,
      schema: model55.schema,
      parse: model55.parse,
      normalizeString: model55.normalizeString
    });
  }
  getModelNames() {
    return [...this.models.keys()];
  }
  normalize(params) {
    const model55 = this.models.get(params.fn);
    if (!model55?.normalizeString) return params;
    const value = model55.normalizeString(params.string);
    if (typeof value !== "string")
      throw new Error(`Normalizer for "${model55.name}" must return a string`);
    if (value === params.string) return params;
    const normalized = parseModelStringParams(value);
    if (normalized.fn !== model55.name)
      throw new Error(
        `Normalizer for "${model55.name}" must preserve the model name`
      );
    return normalized;
  }
  parse(params) {
    const model55 = this.models.get(params.fn);
    if (!model55) {
      throw new Error(`Unsupported modelprinter function "${params.fn}"`);
    }
    const definition = model55.parse(params);
    if (definition === null || typeof definition !== "object" || Array.isArray(definition) || definition.fn !== model55.name) {
      throw new Error(
        `Parser for "${model55.name}" must return a model with fn "${model55.name}"`
      );
    }
    return definition;
  }
};

// src/models/hexbolt/schema.ts
import { z as z2 } from "zod";

// src/model-length-schema.ts
import { mm } from "@tscircuit/mm";
import { z } from "zod";
var modelLengthSchema = z.union([z.number(), z.string()]).transform((value, context) => {
  try {
    const parsed = mm(value);
    if (!Number.isFinite(parsed)) throw new Error("Length is not finite");
    return parsed;
  } catch {
    context.addIssue({
      code: "custom",
      message: `Invalid model length: ${String(value)}`
    });
    return z.NEVER;
  }
});
var positiveModelLengthSchema = modelLengthSchema.refine(
  (value) => value > 0,
  "Length must be greater than zero"
);
var nonnegativeModelLengthSchema = modelLengthSchema.refine(
  (value) => value >= 0,
  "Length cannot be negative"
);

// src/models/hexbolt/schema.ts
var positiveModelLengthSchema2 = z2.union([
  z2.number(),
  z2.string().regex(/^(?:\d+(?:\.\d+)?|\.\d+)(?:mm|cm|m|in|inch)?$/i).transform((value) => value.toLowerCase())
]).pipe(modelLengthSchema).refine((value) => value > 0, "Length must be positive");
var hexBoltDimensions = {
  M3: {
    diameter: 3,
    threadPitch: 0.5,
    headAcrossFlats: 5.5,
    headHeight: 2,
    underHeadRadius: 0.1,
    headChamferAngle: 30,
    tipChamferAngle: 45,
    threadFlankAngle: 60,
    tipChamfer: 0.25,
    threadRootDiameter: 2.3865653389860224,
    threadPitchDiameter: 2.6752404735808355,
    headCornerDiameter: 6.3508529610858835,
    headChamferDiameter: 5.5
  },
  M4: {
    diameter: 4,
    threadPitch: 0.7,
    headAcrossFlats: 7,
    headHeight: 2.8,
    underHeadRadius: 0.2,
    headChamferAngle: 30,
    tipChamferAngle: 45,
    threadFlankAngle: 60,
    tipChamfer: 0.35,
    threadRootDiameter: 3.141191474580432,
    threadPitchDiameter: 3.5453366630131695,
    headCornerDiameter: 8.082903768654761,
    headChamferDiameter: 7
  },
  M5: {
    diameter: 5,
    threadPitch: 0.8,
    headAcrossFlats: 8,
    headHeight: 3.5,
    underHeadRadius: 0.2,
    headChamferAngle: 30,
    tipChamferAngle: 45,
    threadFlankAngle: 60,
    tipChamfer: 0.4,
    threadRootDiameter: 4.018504542377636,
    threadPitchDiameter: 4.480384757729337,
    headCornerDiameter: 9.237604307034013,
    headChamferDiameter: 8
  },
  M6: {
    diameter: 6,
    threadPitch: 1,
    headAcrossFlats: 10,
    headHeight: 4,
    underHeadRadius: 0.25,
    headChamferAngle: 30,
    tipChamferAngle: 45,
    threadFlankAngle: 60,
    tipChamfer: 0.5,
    threadRootDiameter: 4.773130677972045,
    threadPitchDiameter: 5.350480947161671,
    headCornerDiameter: 11.547005383792516,
    headChamferDiameter: 10
  }
};
var hexBoltMetricSizeSchema = z2.enum(["M3", "M4", "M5", "M6"]);
var hexBoltModelPropsShape = {
  iso4017: z2.literal(true).default(true),
  metricSize: hexBoltMetricSizeSchema,
  length: positiveModelLengthSchema2,
  fullThread: z2.literal(true).default(true),
  hex: z2.literal(true).default(true),
  leftHanded: z2.boolean().default(false),
  threadClass: z2.literal("6g").default("6g"),
  male: z2.literal(true).default(true),
  showThreads: z2.boolean().default(true),
  diameter: positiveModelLengthSchema2.optional(),
  threadPitch: positiveModelLengthSchema2.optional(),
  headAcrossFlats: positiveModelLengthSchema2.optional(),
  headHeight: positiveModelLengthSchema2.optional(),
  underHeadRadius: positiveModelLengthSchema2.optional(),
  headChamferAngle: z2.number().finite().positive().optional(),
  tipChamferAngle: z2.number().finite().positive().optional(),
  threadFlankAngle: z2.number().finite().positive().optional(),
  tipChamfer: positiveModelLengthSchema2.optional(),
  threadRootDiameter: positiveModelLengthSchema2.optional(),
  threadPitchDiameter: positiveModelLengthSchema2.optional(),
  headCornerDiameter: positiveModelLengthSchema2.optional(),
  headChamferDiameter: positiveModelLengthSchema2.optional()
};
var validateHexBolt = (props, context) => {
  const dimensions5 = hexBoltDimensions[props.metricSize];
  for (const key of Object.keys(dimensions5)) {
    if (props[key] !== void 0 && Math.abs(props[key] - dimensions5[key]) > 1e-9) {
      context.addIssue({
        code: "custom",
        path: [key],
        message: `Dimension ${key} contradicts ISO 4017:2014 ${props.metricSize}`
      });
    }
  }
  if (props.length <= dimensions5.underHeadRadius + dimensions5.tipChamfer) {
    context.addIssue({
      code: "custom",
      path: ["length"],
      message: "Length must separate the under-head fillet and fixed tip chamfer"
    });
  }
};
var hexBoltModelPropsSchema = z2.object(hexBoltModelPropsShape).strict().superRefine(validateHexBolt).transform((props) => ({ ...props, ...hexBoltDimensions[props.metricSize] }));
var hexBoltModelDefinitionSchema = z2.object({
  fn: z2.literal("hexbolt"),
  ...hexBoltModelPropsShape
}).strict().superRefine(validateHexBolt).transform((props) => ({ ...props, ...hexBoltDimensions[props.metricSize] }));

// src/models/hexbolt/parse-model-string.ts
var aliases = {
  m: "metricSize",
  metricsize: "metricSize",
  l: "length",
  length: "length",
  threadclass: "threadClass",
  diameter: "diameter",
  threadpitch: "threadPitch",
  headacrossflats: "headAcrossFlats",
  headheight: "headHeight",
  underheadradius: "underHeadRadius",
  headchamferangle: "headChamferAngle",
  tipchamferangle: "tipChamferAngle",
  threadflankangle: "threadFlankAngle",
  tipchamfer: "tipChamfer",
  threadrootdiameter: "threadRootDiameter",
  threadpitchdiameter: "threadPitchDiameter",
  headcornerdiameter: "headCornerDiameter",
  headchamferdiameter: "headChamferDiameter",
  d: "diameter",
  headh: "headHeight",
  af: "headAcrossFlats"
};
var selectors = /* @__PURE__ */ new Set(["threadClass"]);
var booleanFlags = {
  hex: { property: "hex", value: true },
  fullthread: { property: "fullThread", value: true },
  male: { property: "male", value: true },
  lefthanded: { property: "leftHanded", value: true },
  righthanded: { property: "leftHanded", value: false }
};
var parseHexBoltModelParams = (raw) => {
  if (raw.fn !== "hexbolt")
    throw new Error(`Expected hexbolt params, got "${raw.fn}"`);
  const [root, ...tokens] = splitModelStringTokens(raw.string);
  if (root?.toLowerCase() !== "hexbolt")
    throw new Error("The hexbolt function does not accept an inline value");
  const props = {};
  for (const token of tokens) {
    if (token.toLowerCase() === "iso4017") {
      if ("iso4017" in props)
        throw new Error("Property iso4017 is set more than once");
      props.iso4017 = true;
      continue;
    }
    const match = token.match(/^([a-z]+)(.*)$/i);
    const key = match?.[1]?.toLowerCase();
    const value = match?.[2];
    let property;
    let parsed;
    if (key && Object.hasOwn(booleanFlags, key)) {
      if (value !== "") throw new Error(`Flag "${key}" does not accept a value`);
      property = booleanFlags[key].property;
      parsed = booleanFlags[key].value;
    } else if (key === "threads" || key === "nothreads") {
      if (value !== "")
        throw new Error(`Token "${key}" does not accept a value`);
      property = "showThreads";
      parsed = key === "threads";
    } else {
      property = key && Object.hasOwn(aliases, key) ? aliases[key] : "";
      if (!property || !value)
        throw new Error(`Unknown or missing hexbolt token "${token}"`);
      if (selectors.has(property)) {
        const selector = value.match(/^\(([^()]+)\)$/)?.[1];
        if (!selector)
          throw new Error(`Token "${key}" requires a parenthesized selector`);
        parsed = selector.toLowerCase();
      } else if (property === "metricSize") {
        const size = key === "m" ? value : value.match(/^\((m\d+)\)$/i)?.[1]?.slice(1);
        if (!size || !/^\d+$/.test(size)) throw new Error("Invalid metric size");
        parsed = `M${size}`;
      } else {
        if (!/^(?:\d+(?:\.\d+)?|\.\d+)(?:mm|cm|m|in|inch)?$/i.test(value)) {
          throw new Error(`Invalid dimension token "${token}"`);
        }
        parsed = [
          "headChamferAngle",
          "tipChamferAngle",
          "threadFlankAngle"
        ].includes(property) ? Number(value) : value;
      }
    }
    if (property in props)
      throw new Error(`Property "${property}" is set more than once`);
    props[property] = parsed;
  }
  return hexBoltModelDefinitionSchema.parse({ fn: "hexbolt", ...props });
};

// src/models/hexbolt/register.ts
var model = defineModel({
  name: "hexbolt",
  schema: hexBoltModelDefinitionSchema,
  parse: parseHexBoltModelParams
});
function register(registry2) {
  registry2.register(model);
}

// src/helical-gear-schema.ts
import { z as z5 } from "zod";

// src/spur-gear-schema.ts
import { z as z4 } from "zod";

// src/gear-parameter-schemas.ts
import { z as z3 } from "zod";
var lengthInput = z3.union([
  z3.number(),
  z3.string().regex(
    /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:mm|cm|m|in|inch|mil|ft|feet)?$/i,
    "Length must be a complete number with an optional supported unit"
  ).transform((value) => value.toLowerCase())
]);
var positiveGearLengthSchema = lengthInput.pipe(modelLengthSchema).refine((value) => value > 0, "Length must be greater than zero");
var nonnegativeGearLengthSchema = lengthInput.pipe(modelLengthSchema).refine((value) => value >= 0, "Length cannot be negative");
var gearPressureAngleSchema = z3.number().finite().gt(0).lt(90);
function parseGearInteger(value, name) {
  if (!/^\d+$/.test(value))
    throw new Error(`${name} requires a unitless integer`);
  return Number(value);
}
function parseGearAngle(value, name) {
  if (!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:deg)?$/i.test(value))
    throw new Error(`${name} requires a numeric angle in degrees`);
  return Number(value.replace(/deg$/i, ""));
}
function parseGearToken(token) {
  const match = token.match(/^([a-z]+)(.*)$/i);
  if (!match) throw new Error(`Invalid gear token "${token}"`);
  return [match[1].toLowerCase(), match[2]];
}

// src/spur-gear-schema.ts
var shape = {
  toothCount: z4.number().int().min(6).max(512).default(24),
  /** Metric module: pitch diameter divided by tooth count, in millimeters. */
  module: positiveGearLengthSchema.default(1),
  faceWidth: positiveGearLengthSchema.default(5),
  /** Degrees; the standard involute pressure angle. */
  pressureAngle: gearPressureAngleSchema.default(20),
  /** Tangential tooth thinning at the pitch circle, in millimeters. */
  backlash: nonnegativeGearLengthSchema.default(0),
  /** Additional radial dedendum beyond one module, in millimeters. */
  clearance: nonnegativeGearLengthSchema.default(0.25),
  boreDiameter: nonnegativeGearLengthSchema.default(0),
  hubDiameter: nonnegativeGearLengthSchema.default(0),
  /** Hub projection beyond the face at Z=faceWidth. */
  hubLength: nonnegativeGearLengthSchema.default(0),
  /** Counterclockwise degrees about +Z; phase zero centers a tooth on +X. */
  phase: z4.number().finite().default(0),
  segmentsPerTooth: z4.number().int().min(4).max(64).default(12)
};
function dimensions(props) {
  const pitchDiameter = props.module * props.toothCount;
  return {
    pitchDiameter,
    baseDiameter: pitchDiameter * Math.cos(props.pressureAngle * Math.PI / 180),
    outsideDiameter: pitchDiameter + 2 * props.module,
    rootDiameter: pitchDiameter - 2 * (props.module + props.clearance),
    circularPitch: Math.PI * props.module,
    toothThickness: Math.PI * props.module / 2 - props.backlash
  };
}
var involute = (angle) => Math.tan(angle) - angle;
function validate(props, context) {
  const issue = (message, path) => context.addIssue({ code: "custom", message, path: path ? [path] : [] });
  const d = dimensions(props);
  if (Object.values(d).some((value) => !Number.isFinite(value)) || !Number.isFinite(props.faceWidth + props.hubLength)) {
    issue("Derived gear dimensions must be finite");
    return;
  }
  if (d.rootDiameter <= 0) {
    issue("Dedendum must leave a positive root diameter", "clearance");
    return;
  }
  if (props.boreDiameter >= d.rootDiameter)
    issue(
      "Bore diameter must be smaller than the root diameter",
      "boreDiameter"
    );
  if (props.hubDiameter === 0 !== (props.hubLength === 0))
    issue("Hub diameter and length must both be zero or both be positive");
  if (props.hubDiameter > 0) {
    if (props.hubDiameter >= d.rootDiameter)
      issue(
        "Hub diameter must be smaller than the root diameter",
        "hubDiameter"
      );
    if (props.boreDiameter >= props.hubDiameter)
      issue("Hub diameter must exceed the bore diameter", "hubDiameter");
  }
  const pressureAngle = props.pressureAngle * Math.PI / 180;
  const halfPitchAngle = d.toothThickness / d.pitchDiameter;
  const halfTipAngle = halfPitchAngle + involute(pressureAngle) - involute(Math.acos(d.baseDiameter / d.outsideDiameter));
  if (!Number.isFinite(halfTipAngle) || halfTipAngle <= 0)
    issue("Tooth tip must have positive angular thickness", "backlash");
  const halfRootAngle = halfPitchAngle + involute(pressureAngle) - involute(
    Math.acos(d.baseDiameter / Math.max(d.rootDiameter, d.baseDiameter))
  );
  if (!Number.isFinite(halfRootAngle) || halfRootAngle >= Math.PI / props.toothCount)
    issue("Adjacent teeth must leave a positive root gap", "pressureAngle");
}
var spurGearModelPropsSchema = z4.object(shape).strict().superRefine(validate);
var spurGearModelDefinitionSchema = z4.object({ fn: z4.literal("spurgear"), ...shape }).strict().superRefine(validate);
var getSpurGearDimensions = (input = {}) => dimensions(spurGearModelPropsSchema.parse(input));

// src/helical-gear-schema.ts
var shape2 = {
  ...spurGearModelPropsSchema.shape,
  /** Unsigned pitch-cylinder helix angle to +Z, in degrees. */
  helixAngle: z5.number().finite().min(0).lt(90).default(20),
  /** Right-hand teeth advance counterclockwise as Z increases. */
  leftHanded: z5.boolean().default(false),
  segmentsPerTurn: z5.number().int().min(12).max(128).default(32)
};
function dimensions2(props) {
  const { helixAngle, leftHanded, segmentsPerTurn, ...spur } = props;
  const d = getSpurGearDimensions(spur);
  const beta = helixAngle * Math.PI / 180;
  return {
    ...d,
    normalModule: props.module * Math.cos(beta),
    normalPressureAngle: Math.atan(
      Math.tan(props.pressureAngle * Math.PI / 180) * Math.cos(beta)
    ) * 180 / Math.PI,
    normalPitch: d.circularPitch * Math.cos(beta),
    /** Signed angular advance between the lower and upper faces, in degrees. */
    twistAngle: helixAngle === 0 ? 0 : (leftHanded ? -1 : 1) * (2 * props.faceWidth / d.pitchDiameter * Math.tan(beta) * 180) / Math.PI
  };
}
function validate2(props, context) {
  const { fn, helixAngle, leftHanded, segmentsPerTurn, ...spur } = props;
  const result = spurGearModelPropsSchema.safeParse(spur);
  if (!result.success) {
    for (const issue of result.error.issues) context.addIssue({ ...issue });
    return;
  }
  if (Object.values(
    dimensions2({ ...result.data, helixAngle, leftHanded, segmentsPerTurn })
  ).some((value) => !Number.isFinite(value)))
    context.addIssue({
      code: "custom",
      message: "Derived helical gear dimensions must be finite"
    });
}
var helicalGearModelPropsSchema = z5.object(shape2).strict().superRefine(validate2);
var helicalGearModelDefinitionSchema = z5.object({ fn: z5.literal("helicalgear"), ...shape2 }).strict().superRefine(validate2);
var getHelicalGearDimensions = (input = {}) => dimensions2(helicalGearModelPropsSchema.parse(input));

// src/parse-helical-gear-model-string.ts
var lengths = {
  m: "module",
  module: "module",
  w: "faceWidth",
  width: "faceWidth",
  facewidth: "faceWidth",
  bore: "boreDiameter",
  borediameter: "boreDiameter",
  backlash: "backlash",
  clearance: "clearance",
  hubdiameter: "hubDiameter",
  hublength: "hubLength"
};
function parseHelicalGearModelParams(raw) {
  const tokens = raw.string.split("_");
  const first = tokens[0]?.match(/^helicalgear(\d+)?$/i);
  if (!first || raw.fn !== "helicalgear")
    throw new Error("Expected helicalgear with an optional inline tooth count");
  const props = { fn: "helicalgear" };
  if (first[1]) props.toothCount = parseGearInteger(first[1], "toothCount");
  for (const token of tokens.slice(1)) {
    const [name, value] = parseGearToken(token);
    let property;
    let parsed;
    if (Object.hasOwn(lengths, name)) {
      property = lengths[name];
      parsed = value;
    } else if (name === "teeth" || name === "segments" || name === "turnsegments") {
      property = name === "teeth" ? "toothCount" : name === "segments" ? "segmentsPerTooth" : "segmentsPerTurn";
      parsed = parseGearInteger(value, property);
    } else if (name === "pa" || name === "pressureangle" || name === "phase" || name === "ha" || name === "helixangle") {
      property = name === "phase" ? "phase" : name === "ha" || name === "helixangle" ? "helixAngle" : "pressureAngle";
      parsed = parseGearAngle(value, property);
    } else if (name === "right" || name === "left") {
      if (value)
        throw new Error(`Helical flag "${name}" does not accept a value`);
      property = "leftHanded";
      parsed = name === "left";
    } else throw new Error(`Unknown helical gear token "${token}"`);
    if (property in props)
      throw new Error(
        `Helical gear property "${property}" is set more than once`
      );
    props[property] = parsed;
  }
  return helicalGearModelDefinitionSchema.parse(props);
}

// src/models/helicalgear/register.ts
var model2 = defineModel({
  name: "helicalgear",
  schema: helicalGearModelDefinitionSchema,
  parse: parseHelicalGearModelParams
});
function register2(registry2) {
  registry2.register(model2);
}

// src/jst-motor-connector.ts
import { z as z6 } from "zod";
function getJstMotorConnector(wireConnection) {
  const match = /^jst-(ph|sh)-([1-9][0-9]*)$/.exec(wireConnection ?? "");
  if (!match) return void 0;
  const pinCount = Number(match[2]);
  const isPh = match[1] === "ph";
  return {
    standard: isPh ? "jst_ph" : "jst_sh",
    pinCount,
    maxPinCount: isPh ? 16 : 15,
    pitch: isPh ? 2 : 1,
    bodyWidth: isPh ? (pinCount - 1) * 2 + 3.9 : pinCount + 3,
    bodyHeight: isPh ? 4.5 : 2.9,
    matingDepth: isPh ? 6 : 4.25,
    // Representative engagement profiles, with clearance inside the modeled
    // PH/SH header cavities. The full-width plug shoulder stays outside.
    plugInsertionDepth: isPh ? 3.4 : 2.9,
    plugTipWidth: isPh ? (pinCount - 1) * 2 + 2.7 : pinCount + 0.5,
    plugTipHeight: isPh ? 3.1 : 1.6,
    cavityFloorDepth: isPh ? 2.4 : 0.8,
    contactLength: isPh ? 5.5 : 3.45,
    contactOffsetZ: isPh ? 0 : -0.25,
    // BMxxB-SRSS solder tails are behind the internal contact row. Offset
    // from the signal-pad row toward the hold-downs in footprint-local mm.
    pcbContactRowOffset: isPh ? 0 : 1.55
  };
}
var jstMotorWireConnectionSchema = z6.string().refine((value) => {
  const connector = getJstMotorConnector(value);
  return connector !== void 0 && connector.pinCount >= 2 && connector.pinCount <= connector.maxPinCount;
}, "Expected jst-ph-N (2\u201316 pins) or jst-sh-N (2\u201315 pins)");

// src/nema-motor-schema.ts
import { z as z8 } from "zod";

// src/nema-motor-profile.ts
function isInsideNemaFace(x, y, p) {
  const h = p.width / 2;
  x = Math.abs(x);
  y = Math.abs(y);
  if (x > h || y > h) return false;
  const chamfer = p.chamfer;
  if (!p.stepped) return x + y <= 2 * h - chamfer;
  const c = chamfer / Math.SQRT2;
  if (c === 0) return true;
  const recess = p.recessRadius;
  const fillet = p.filletRadius;
  const k = h - c + recess;
  if (x > h - c && y > h - c)
    return x <= k && y <= k && Math.hypot(x - k, y - k) >= recess;
  if (y > h - fillet && x > h - c - fillet)
    return Math.hypot(x - (h - c - fillet), y - (h - fillet)) <= fillet;
  if (x > h - fillet && y > h - c - fillet)
    return Math.hypot(x - (h - fillet), y - (h - c - fillet)) <= fillet;
  return true;
}
var segmentDistance = (x, y, ax, ay, bx, by) => {
  const dx = bx - ax;
  const dy = by - ay;
  const t = Math.max(
    0,
    Math.min(1, ((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy || 1))
  );
  return Math.hypot(x - ax - t * dx, y - ay - t * dy);
};
var arcDistance = (x, y, cx, cy, r, start, end) => {
  const angle = (Math.atan2(y - cy, x - cx) + 2 * Math.PI) % (2 * Math.PI);
  if (angle >= start && angle <= end)
    return Math.abs(Math.hypot(x - cx, y - cy) - r);
  return Math.min(
    Math.hypot(x - cx - r * Math.cos(start), y - cy - r * Math.sin(start)),
    Math.hypot(x - cx - r * Math.cos(end), y - cy - r * Math.sin(end))
  );
};
var boundaryDistance = (x, y, p) => {
  const h = p.width / 2;
  x = Math.abs(x);
  y = Math.abs(y);
  const chamfer = p.chamfer;
  if (!p.stepped || chamfer === 0)
    return Math.min(
      Math.abs(h - x),
      Math.abs(h - y),
      Math.abs(2 * h - chamfer - x - y) / Math.SQRT2
    );
  const c = chamfer / Math.SQRT2;
  const recess = p.recessRadius;
  const fillet = p.filletRadius;
  const a = h - c - fillet;
  const k = h - c + recess;
  return Math.min(
    segmentDistance(x, y, -a, h, a, h),
    segmentDistance(x, y, h, -a, h, a),
    segmentDistance(x, y, h - c, h - fillet, h - c, k),
    segmentDistance(x, y, k, h - c, h - fillet, h - c),
    arcDistance(x, y, a, h - fillet, fillet, 0, Math.PI / 2),
    arcDistance(x, y, k, k, recess, Math.PI, 3 * Math.PI / 2),
    arcDistance(x, y, h - fillet, a, fillet, 0, Math.PI / 2)
  );
};
function fitsNemaCircle(x, y, radius, p) {
  return isInsideNemaFace(x, y, p) && boundaryDistance(x, y, p) > radius;
}
function clearsNemaCircle(x, y, radius, p) {
  return !isInsideNemaFace(x, y, p) && boundaryDistance(x, y, p) > radius;
}

// src/hex-socket-bolt-schema.ts
import { z as z7 } from "zod";
var hexSocketBoltDimensions = {
  M2: {
    diameter: 2,
    threadPitch: 0.4,
    headDiameter: 3.8,
    headHeight: 2,
    socketWidth: 1.5,
    socketDepth: 1
  },
  "M2.5": {
    diameter: 2.5,
    threadPitch: 0.45,
    headDiameter: 4.5,
    headHeight: 2.5,
    socketWidth: 2,
    socketDepth: 1.1
  },
  M3: {
    diameter: 3,
    threadPitch: 0.5,
    headDiameter: 5.5,
    headHeight: 3,
    socketWidth: 2.5,
    socketDepth: 1.3
  },
  M4: {
    diameter: 4,
    threadPitch: 0.7,
    headDiameter: 7,
    headHeight: 4,
    socketWidth: 3,
    socketDepth: 2
  },
  M5: {
    diameter: 5,
    threadPitch: 0.8,
    headDiameter: 8.5,
    headHeight: 5,
    socketWidth: 4,
    socketDepth: 2.5
  },
  M6: {
    diameter: 6,
    threadPitch: 1,
    headDiameter: 10,
    headHeight: 6,
    socketWidth: 5,
    socketDepth: 3
  },
  M8: {
    diameter: 8,
    threadPitch: 1.25,
    headDiameter: 13,
    headHeight: 8,
    socketWidth: 6,
    socketDepth: 4
  },
  M10: {
    diameter: 10,
    threadPitch: 1.5,
    headDiameter: 16,
    headHeight: 10,
    socketWidth: 8,
    socketDepth: 5
  },
  M12: {
    diameter: 12,
    threadPitch: 1.75,
    headDiameter: 18,
    headHeight: 12,
    socketWidth: 10,
    socketDepth: 6
  }
};
var metricBoltSizeSchema = z7.enum([
  "M2",
  "M2.5",
  "M3",
  "M4",
  "M5",
  "M6",
  "M8",
  "M10",
  "M12"
]);
var hexSocketBoltModelPropsShape = {
  metricSize: metricBoltSizeSchema,
  /** Length under the head, excluding the head itself. */
  length: positiveModelLengthSchema,
  showThreads: z7.boolean().default(true)
};
var hexSocketBoltModelPropsSchema = z7.object(hexSocketBoltModelPropsShape).strict();
var hexSocketBoltModelDefinitionSchema = z7.object({
  fn: z7.literal("hexsocketbolt"),
  ...hexSocketBoltModelPropsShape
}).strict();

// src/nema-motor-schema.ts
var nemaSizeSchema = z8.union([
  z8.literal(8),
  z8.literal(17),
  z8.literal(23),
  z8.literal(34)
]);
var nemaMotorDimensions = {
  8: {
    backFaceScrewSize: "M2",
    backFaceHoleDepth: 2,
    bodyWidth: 20.3,
    bodyLength: 33,
    mountingHoleSpacing: 16,
    mountingHoleDiameter: 2,
    mountingHoleDepth: 2,
    mountingHoleThrough: false,
    pilotDiameter: 15,
    pilotLength: 1.5,
    shaftDiameter: 4,
    shaftLength: 15,
    roundShaft: true,
    dShaft: false,
    shaftFlatDepth: 0.5,
    shaftFlatLength: 10,
    shaftFlatAngle: 0,
    frontCapLength: 3.5,
    rearCapLength: 3.5,
    faceCornerChamfer: 0.5,
    bodyCornerChamfer: 3
  },
  17: {
    backFaceScrewSize: "M3",
    backFaceHoleDepth: 4.5,
    bodyWidth: 42.3,
    bodyLength: 38,
    mountingHoleSpacing: 31,
    mountingHoleDiameter: 3,
    mountingHoleDepth: 4.5,
    mountingHoleThrough: false,
    pilotDiameter: 22,
    pilotLength: 2,
    shaftDiameter: 5,
    shaftLength: 24,
    roundShaft: false,
    dShaft: true,
    shaftFlatDepth: 0.5,
    shaftFlatLength: 15,
    shaftFlatAngle: 0,
    frontCapLength: 5,
    rearCapLength: 5,
    faceCornerChamfer: 3,
    bodyCornerChamfer: 6
  },
  23: {
    // Representative side-tab rear pattern from STEPPERONLINE's ST-M10 adapter.
    // The adapter's R5/R2.5 profile is a visual reference, not a frame guarantee:
    // https://www.omc-stepperonline.com/image/catalog/dimensions/ST-M10_Dimension.svg
    backFaceHoleSpacing: 50,
    backFaceHoleSpacingY: 32,
    rearCornerChamfer: 9 * Math.SQRT2,
    rearCornerRecessRadius: 5,
    rearCornerFilletRadius: 2.5,
    backFaceScrewSize: "M3",
    backFaceHoleDepth: 4.5,
    bodyWidth: 56.4,
    bodyLength: 51,
    mountingHoleSpacing: 47.14,
    mountingHoleDiameter: 5,
    mountingHoleDepth: 5,
    mountingHoleThrough: true,
    pilotDiameter: 38.1,
    pilotLength: 1.6,
    shaftDiameter: 6.35,
    shaftLength: 20.6,
    roundShaft: false,
    dShaft: true,
    shaftFlatDepth: 0.5,
    shaftFlatLength: 15,
    shaftFlatAngle: 0,
    frontCapLength: 5,
    rearCapLength: 5,
    faceCornerChamfer: 2,
    bodyCornerChamfer: 9 * Math.SQRT2,
    bodyCornerRecessRadius: 5,
    bodyCornerFilletRadius: 2.5,
    chamferedBodyCornerChamfer: 15
  },
  34: {
    // Illustrative rear details; independent of the mounting flange.
    backFaceHoleSpacing: 40,
    rearCornerChamfer: 24,
    backFaceScrewSize: "M5",
    backFaceHoleDepth: 6,
    bodyWidth: 86,
    bodyLength: 80,
    mountingHoleSpacing: 69.6,
    mountingHoleDiameter: 6.5,
    mountingHoleDepth: 10,
    mountingHoleThrough: true,
    pilotDiameter: 73,
    pilotLength: 1.6,
    shaftDiameter: 14,
    shaftLength: 32,
    roundShaft: true,
    dShaft: false,
    shaftFlatDepth: 0.5,
    shaftFlatLength: 15,
    shaftFlatAngle: 0,
    frontCapLength: 10,
    rearCapLength: 8,
    faceCornerChamfer: 2,
    bodyCornerChamfer: 24
  }
};
var shape3 = {
  nemaSize: nemaSizeSchema,
  /** Rear cap at Z=-bodyLength: bare, open bores or installed cap screws. */
  backFacePlain: z8.boolean().optional(),
  backFaceHoles: z8.boolean().optional(),
  backFaceScrews: z8.boolean().optional(),
  backFaceHoleSpacing: positiveModelLengthSchema.optional(),
  /** Axis overrides; the legacy scalar still sets a square pattern when supplied. */
  backFaceHoleSpacingX: positiveModelLengthSchema.optional(),
  backFaceHoleSpacingY: positiveModelLengthSchema.optional(),
  backFaceHoleDiameter: positiveModelLengthSchema.optional(),
  backFaceHoleDepth: positiveModelLengthSchema.optional(),
  backFaceScrewSize: metricBoltSizeSchema.optional(),
  /** Visual termination; the wireside reference exists even when hidden. */
  noWires: z8.boolean().optional(),
  wireStubs: z8.boolean().optional(),
  /** JST catalog designation, mutually exclusive with the visible-wire flags. */
  wireConnection: jstMotorWireConnectionSchema.optional(),
  /** Counterclockwise angle about local +Z; 0 is the +X side. */
  wireSideAngle: z8.number().finite().optional(),
  wireLength: positiveModelLengthSchema.optional(),
  wireDiameter: positiveModelLengthSchema.optional(),
  wireCount: z8.number().int().min(2).max(8).optional(),
  bodyWidth: positiveModelLengthSchema.optional(),
  bodyLength: positiveModelLengthSchema.optional(),
  mountingHoleSpacing: positiveModelLengthSchema.optional(),
  mountingHoleDiameter: positiveModelLengthSchema.optional(),
  mountingHoleDepth: positiveModelLengthSchema.optional(),
  mountingHoleThrough: z8.boolean().optional(),
  pilotDiameter: positiveModelLengthSchema.optional(),
  pilotLength: positiveModelLengthSchema.optional(),
  /** Distance from mounting face Z=0 to shaft tip, including pilot height. */
  shaftLength: positiveModelLengthSchema.optional(),
  shaftDiameter: positiveModelLengthSchema.optional(),
  roundShaft: z8.boolean().optional(),
  dShaft: z8.boolean().optional(),
  /** Radial material removed from the +X side before rotation. */
  shaftFlatDepth: nonnegativeModelLengthSchema.optional(),
  /** Flat extends back from the tip; leaves a round shoulder above the pilot. */
  shaftFlatLength: nonnegativeModelLengthSchema.optional(),
  /** Degrees around +Z, counterclockwise; zero puts the flat on +X. */
  shaftFlatAngle: z8.number().finite().optional(),
  frontCapLength: positiveModelLengthSchema.optional(),
  rearCapLength: positiveModelLengthSchema.optional(),
  faceCornerChamfer: nonnegativeModelLengthSchema.optional(),
  bodyCornerChamfer: nonnegativeModelLengthSchema.optional(),
  bodyCornerRecessRadius: nonnegativeModelLengthSchema.optional(),
  bodyCornerFilletRadius: nonnegativeModelLengthSchema.optional(),
  /** Rear outline is independent of the front mounting flange. */
  rearCornerChamfer: nonnegativeModelLengthSchema.optional(),
  rearCornerRecessRadius: nonnegativeModelLengthSchema.optional(),
  rearCornerFilletRadius: nonnegativeModelLengthSchema.optional(),
  rearChamfered: z8.boolean().optional(),
  rearStepped: z8.boolean().optional(),
  chamfered: z8.boolean().optional(),
  stepped: z8.boolean().optional()
};
var resolve = (p, ctx) => {
  const select = (flags11, fallback) => {
    const selected = flags11.filter((flag) => p[flag] === true);
    const specified = flags11.some((flag) => p[flag] !== void 0);
    if (selected.length > 1 || specified && selected.length === 0)
      ctx.addIssue({
        code: "custom",
        message: `Select exactly one of ${flags11.join(", ")}`
      });
    return selected[0] ?? fallback;
  };
  const back = select(
    ["backFacePlain", "backFaceHoles", "backFaceScrews"],
    p.nemaSize === 34 ? "backFacePlain" : "backFaceScrews"
  );
  const shaft = select(
    ["roundShaft", "dShaft"],
    nemaMotorDimensions[p.nemaSize].roundShaft ? "roundShaft" : "dShaft"
  );
  const corner = select(
    ["chamfered", "stepped"],
    p.nemaSize === 23 || p.nemaSize === 34 ? "stepped" : "chamfered"
  );
  const rearCorner = select(
    ["rearChamfered", "rearStepped"],
    p.chamfered === true ? "rearChamfered" : p.nemaSize === 23 || corner === "stepped" ? "rearStepped" : "rearChamfered"
  );
  const wireSpecified = p.noWires !== void 0 || p.wireStubs !== void 0 || p.wireConnection !== void 0;
  const wireSelections = Number(p.noWires === true) + Number(p.wireStubs === true) + Number(p.wireConnection !== void 0);
  if (wireSelections > 1 || wireSpecified && wireSelections === 0)
    ctx.addIssue({
      code: "custom",
      message: "Select exactly one of noWires, wireStubs or a JST wireConnection"
    });
  const d = nemaMotorDimensions[p.nemaSize];
  const bodyCornerChamfer = p.bodyCornerChamfer ?? (corner === "chamfered" && "chamferedBodyCornerChamfer" in d ? d.chamferedBodyCornerChamfer : d.bodyCornerChamfer);
  const defaultBodyRadius = Math.min(4, bodyCornerChamfer / Math.SQRT2 / 4);
  const backFaceScrewSize = p.backFaceScrewSize ?? d.backFaceScrewSize;
  const screw = hexSocketBoltDimensions[backFaceScrewSize];
  const backFaceHoleSpacing = p.backFaceHoleSpacing ?? ("backFaceHoleSpacing" in d ? d.backFaceHoleSpacing : p.mountingHoleSpacing ?? d.mountingHoleSpacing);
  const rearCornerChamfer = p.rearCornerChamfer ?? (p.nemaSize === 23 && rearCorner === "rearChamfered" ? p.faceCornerChamfer ?? d.faceCornerChamfer : "rearCornerChamfer" in d ? d.rearCornerChamfer : back === "backFacePlain" && (p.mountingHoleThrough ?? d.mountingHoleThrough) ? p.bodyCornerChamfer ?? d.bodyCornerChamfer : p.faceCornerChamfer ?? d.faceCornerChamfer);
  const defaultRearRadius = Math.min(4, rearCornerChamfer / Math.SQRT2 / 4);
  const defaultWireAngle = p.nemaSize === 23 ? 270 : p.nemaSize === 34 ? 90 : 0;
  return {
    nemaSize: p.nemaSize,
    noWires: p.noWires === true,
    wireStubs: p.wireStubs === true || !wireSpecified,
    ...p.wireConnection !== void 0 ? { wireConnection: p.wireConnection } : {},
    wireSideAngle: ((p.wireSideAngle ?? defaultWireAngle) % 360 + 360) % 360,
    wireLength: p.wireLength ?? (p.nemaSize === 34 ? 25 : 6),
    wireDiameter: p.wireDiameter ?? (p.nemaSize === 34 ? 2 : 1.2),
    wireCount: p.wireCount ?? 4,
    backFacePlain: back === "backFacePlain",
    backFaceHoles: back === "backFaceHoles",
    backFaceScrews: back === "backFaceScrews",
    backFaceHoleSpacing,
    backFaceHoleSpacingX: p.backFaceHoleSpacingX ?? backFaceHoleSpacing,
    backFaceHoleSpacingY: p.backFaceHoleSpacingY ?? p.backFaceHoleSpacing ?? ("backFaceHoleSpacingY" in d ? d.backFaceHoleSpacingY : backFaceHoleSpacing),
    backFaceHoleDiameter: p.backFaceHoleDiameter ?? screw.diameter,
    backFaceHoleDepth: p.backFaceHoleDepth ?? d.backFaceHoleDepth,
    backFaceScrewSize,
    bodyWidth: p.bodyWidth ?? d.bodyWidth,
    bodyLength: p.bodyLength ?? d.bodyLength,
    mountingHoleSpacing: p.mountingHoleSpacing ?? d.mountingHoleSpacing,
    mountingHoleDiameter: p.mountingHoleDiameter ?? d.mountingHoleDiameter,
    mountingHoleDepth: p.mountingHoleDepth ?? d.mountingHoleDepth,
    mountingHoleThrough: p.mountingHoleThrough ?? d.mountingHoleThrough,
    pilotDiameter: p.pilotDiameter ?? d.pilotDiameter,
    pilotLength: p.pilotLength ?? d.pilotLength,
    shaftDiameter: p.shaftDiameter ?? d.shaftDiameter,
    shaftLength: p.shaftLength ?? d.shaftLength,
    roundShaft: shaft === "roundShaft",
    dShaft: shaft === "dShaft",
    shaftFlatDepth: p.shaftFlatDepth ?? d.shaftFlatDepth,
    shaftFlatLength: p.shaftFlatLength ?? d.shaftFlatLength,
    shaftFlatAngle: p.shaftFlatAngle ?? d.shaftFlatAngle,
    frontCapLength: p.frontCapLength ?? d.frontCapLength,
    rearCapLength: p.rearCapLength ?? d.rearCapLength,
    faceCornerChamfer: p.faceCornerChamfer ?? d.faceCornerChamfer,
    bodyCornerChamfer,
    bodyCornerRecessRadius: p.bodyCornerRecessRadius ?? ("bodyCornerRecessRadius" in d ? d.bodyCornerRecessRadius : defaultBodyRadius),
    bodyCornerFilletRadius: p.bodyCornerFilletRadius ?? ("bodyCornerFilletRadius" in d ? d.bodyCornerFilletRadius : defaultBodyRadius),
    chamfered: corner === "chamfered",
    stepped: corner === "stepped",
    rearCornerChamfer,
    rearStepped: rearCorner === "rearStepped",
    rearChamfered: rearCorner === "rearChamfered",
    rearCornerRecessRadius: p.rearCornerRecessRadius ?? ("rearCornerRecessRadius" in d ? d.rearCornerRecessRadius : defaultRearRadius),
    rearCornerFilletRadius: p.rearCornerFilletRadius ?? ("rearCornerFilletRadius" in d ? d.rearCornerFilletRadius : defaultRearRadius)
  };
};
var validate3 = (p, ctx) => {
  const issue = (message) => ctx.addIssue({ code: "custom", message });
  if (p.stepped && p.bodyCornerRecessRadius + p.bodyCornerFilletRadius > p.bodyCornerChamfer / Math.SQRT2)
    issue("Body recess and fillet radii must fit within the corner shoulder");
  const rearChamfer = p.rearCornerChamfer ?? (p.backFacePlain && p.mountingHoleThrough ? p.bodyCornerChamfer : p.faceCornerChamfer);
  const rearEdge = p.rearStepped ? rearChamfer / Math.SQRT2 : rearChamfer;
  if (p.rearStepped && p.rearCornerRecessRadius + p.rearCornerFilletRadius > rearEdge)
    issue("Rear recess and fillet radii must fit within the corner shoulder");
  if (!p.backFacePlain) {
    const screw = hexSocketBoltDimensions[p.backFaceScrewSize];
    const radius = (p.backFaceScrews ? Math.max(p.backFaceHoleDiameter, screw.headDiameter) : p.backFaceHoleDiameter) / 2;
    if (p.backFaceHoleSpacingX <= 2 * radius || p.backFaceHoleSpacingY <= 2 * radius)
      issue("Rear holes and screw heads must not overlap each other");
    if (!fitsNemaCircle(
      p.backFaceHoleSpacingX / 2,
      p.backFaceHoleSpacingY / 2,
      radius,
      {
        width: p.bodyWidth,
        chamfer: p.rearCornerChamfer,
        stepped: p.rearStepped,
        recessRadius: p.rearCornerRecessRadius,
        filletRadius: p.rearCornerFilletRadius
      }
    ))
      issue("Rear holes and screw heads must fit entirely inside the rear face");
    if (p.backFaceHoleDepth >= p.rearCapLength)
      issue("Rear hole depth must be less than the rear cap length");
    if (p.backFaceScrews && p.backFaceHoleDiameter < screw.diameter)
      issue("Rear holes must accommodate the screw diameter");
  }
  if (p.wireStubs) {
    if (p.wireDiameter * p.wireCount * 1.5 > p.bodyWidth - 2 * rearEdge)
      issue("Wire bundle must fit on the cap side");
    if (p.wireDiameter >= p.rearCapLength)
      issue("Wire diameter must fit within the rear cap");
  }
  const connector = p.wireConnection === void 0 ? void 0 : getJstMotorConnector(p.wireConnection);
  if (connector && p.bodyWidth - 2 * rearEdge < connector.bodyWidth)
    issue("JST header must fit on the motor side");
  const r = p.mountingHoleDiameter / 2;
  if (p.frontCapLength + p.rearCapLength >= p.bodyLength)
    issue("End caps must leave a positive body length");
  if (p.faceCornerChamfer >= p.bodyWidth / 2 || p.bodyCornerChamfer >= p.bodyWidth / 2 || rearChamfer >= p.bodyWidth / 2)
    issue("Chamfer must be smaller than half the body width");
  if (p.mountingHoleSpacing + 2 * r >= p.bodyWidth || p.bodyWidth - p.faceCornerChamfer - p.mountingHoleSpacing <= r * Math.SQRT2)
    issue("Mounting holes must fit entirely inside the front face");
  if (p.pilotDiameter >= p.bodyWidth || p.pilotDiameter <= p.shaftDiameter)
    issue(
      "Pilot diameter must exceed the shaft diameter and fit inside the face"
    );
  if (p.mountingHoleSpacing / Math.SQRT2 <= p.pilotDiameter / 2 + r)
    issue("Mounting holes must clear the pilot");
  if (!p.mountingHoleThrough && p.mountingHoleDepth >= p.frontCapLength)
    issue("Blind mounting hole depth must be less than the front cap length");
  if (p.mountingHoleThrough && !clearsNemaCircle(p.mountingHoleSpacing / 2, p.mountingHoleSpacing / 2, r, {
    width: p.bodyWidth,
    chamfer: p.bodyCornerChamfer,
    stepped: p.stepped,
    recessRadius: p.bodyCornerRecessRadius,
    filletRadius: p.bodyCornerFilletRadius
  }))
    issue("Body must clear through front mounting holes");
  if (p.shaftLength <= p.pilotLength)
    issue("Shaft tip must extend beyond the pilot");
  if (p.dShaft && (p.shaftFlatDepth <= 0 || p.shaftFlatDepth >= p.shaftDiameter / 2 || p.shaftFlatLength <= 0 || p.shaftFlatLength > p.shaftLength - p.pilotLength))
    issue(
      "D flat must have positive depth less than the shaft radius and fit above the pilot"
    );
};
var nemaMotorModelPropsSchema = z8.object(shape3).strict().transform(resolve).superRefine(validate3);
var nemaMotorModelDefinitionSchema = z8.object({ fn: z8.literal("nema"), ...shape3 }).strict().transform(({ fn, ...props }, ctx) => ({ fn, ...resolve(props, ctx) })).superRefine(validate3);

// src/parse-nema-motor-model-string.ts
var lengths2 = {
  wirelength: "wireLength",
  wirediameter: "wireDiameter",
  l: "bodyLength",
  length: "bodyLength",
  bodylength: "bodyLength",
  bodywidth: "bodyWidth",
  backholespacing: "backFaceHoleSpacing",
  backholespacingx: "backFaceHoleSpacingX",
  backholespacingy: "backFaceHoleSpacingY",
  backholediameter: "backFaceHoleDiameter",
  backholedepth: "backFaceHoleDepth",
  shaftlength: "shaftLength",
  shaftdiameter: "shaftDiameter",
  flatdepth: "shaftFlatDepth",
  flatlength: "shaftFlatLength",
  holespacing: "mountingHoleSpacing",
  holediameter: "mountingHoleDiameter",
  holedepth: "mountingHoleDepth",
  pilotdiameter: "pilotDiameter",
  pilotlength: "pilotLength",
  frontcap: "frontCapLength",
  rearcap: "rearCapLength",
  facechamfer: "faceCornerChamfer",
  bodychamfer: "bodyCornerChamfer",
  bodyrecess: "bodyCornerRecessRadius",
  bodyfillet: "bodyCornerFilletRadius",
  rearchamfer: "rearCornerChamfer",
  rearrecess: "rearCornerRecessRadius",
  rearfillet: "rearCornerFilletRadius"
};
var flags = {
  backfaceplain: "backFacePlain",
  plainbackface: "backFacePlain",
  backfaceholes: "backFaceHoles",
  backfacescrews: "backFaceScrews",
  round: "roundShaft",
  roundshaft: "roundShaft",
  dshaft: "dShaft",
  chamfered: "chamfered",
  stepped: "stepped",
  rearstepped: "rearStepped",
  rearchamfered: "rearChamfered",
  nowires: "noWires",
  wirestubs: "wireStubs"
};
function parseNemaMotorModelParams(raw) {
  const tokens = normalizeNemaMotorModelString(raw.string).split("_");
  const match = tokens[0]?.match(/^nema(8|17|23|34)$/i);
  if (!match) throw new Error("Expected nema8, nema17, nema23 or nema34");
  const props = {
    fn: "nema",
    nemaSize: Number(match[1])
  };
  for (const token of tokens.slice(1)) {
    const match2 = token.match(/^([a-z]+)(.*)$/i);
    if (!match2) throw new Error(`Invalid NEMA token "${token}"`);
    const name = match2[1].toLowerCase(), value = match2[2];
    let property, parsed;
    if (name in lengths2) {
      property = lengths2[name];
      parsed = value;
    } else if (name in flags) {
      if (value) throw new Error(`NEMA flag "${name}" does not accept a value`);
      property = flags[name];
      parsed = true;
    } else if (name === "jstph" || name === "jstsh") {
      if (!/^[1-9][0-9]*$/.test(value))
        throw new Error(`Invalid wire connection token "${token}"`);
      property = "wireConnection";
      parsed = `jst-${name.slice(3)}-${value}`;
    } else if (name === "wirecount") {
      property = "wireCount";
      if (!/^\d+$/.test(value)) throw new Error("wirecount requires an integer");
      parsed = Number(value);
    } else if (name === "backscrewm") {
      property = "backFaceScrewSize";
      parsed = `M${value}`;
    } else if (name === "flatangle" || name === "wireangle") {
      property = name === "flatangle" ? "shaftFlatAngle" : "wireSideAngle";
      if (!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:deg)?$/i.test(value))
        throw new Error(`${name} requires a numeric angle in degrees`);
      parsed = Number(value.replace(/deg$/i, ""));
    } else if (name === "throughholes" || name === "blindholes") {
      if (value) throw new Error(`NEMA flag "${name}" does not accept a value`);
      property = "mountingHoleThrough";
      parsed = name === "throughholes";
    } else throw new Error(`Unknown NEMA motor token "${token}"`);
    if (property in props)
      throw new Error(`NEMA property "${property}" is set more than once`);
    props[property] = parsed;
  }
  return nemaMotorModelDefinitionSchema.parse(props);
}

// src/models/nema/register.ts
var model3 = defineModel({
  name: "nema",
  schema: nemaMotorModelDefinitionSchema,
  parse: parseNemaMotorModelParams
});
function register3(registry2) {
  registry2.register(model3);
}

// src/sheet-metal-schema.ts
import { z as z9 } from "zod";
var holePosition = {
  panel: z9.enum(["base", "left", "right"]),
  /** Panel-local mm, centered on its straight section: u along its length,
   * v along the sheet width. Side-panel u increases upward. */
  u: modelLengthSchema,
  v: modelLengthSchema
};
var sheetMetalHoleSchema = z9.union([
  z9.object({
    ...holePosition,
    round: z9.literal(true),
    slot: z9.literal(false).default(false),
    diameter: positiveModelLengthSchema
  }).strict(),
  z9.object({
    ...holePosition,
    round: z9.literal(false).default(false),
    slot: z9.literal(true),
    length: positiveModelLengthSchema,
    width: positiveModelLengthSchema,
    axis: z9.enum(["u", "v"]).default("v")
  }).strict()
]);
var sheetMetalShape = {
  plate: z9.boolean().default(false),
  angle: z9.boolean().default(false),
  channel: z9.boolean().default(false),
  width: positiveModelLengthSchema,
  /** Straight base length between bend tangencies, not overall width. */
  baseLength: positiveModelLengthSchema,
  /** Straight flange length above the bend tangent. */
  flangeHeight: positiveModelLengthSchema.default(12),
  thickness: positiveModelLengthSchema.default(1),
  insideBendRadius: positiveModelLengthSchema.default(1),
  holes: z9.array(sheetMetalHoleSchema).max(100).default([])
};
function validateFlags(props, context) {
  if ([props.plate, props.angle, props.channel].filter(Boolean).length > 1)
    context.addIssue({
      code: "custom",
      message: "Specify at most one of plate, angle, or channel"
    });
}
function resolveFlags(props) {
  return { ...props, plate: props.plate || !(props.angle || props.channel) };
}
var sheetMetalModelPropsSchema = z9.object(sheetMetalShape).strict().superRefine(validateFlags).transform(resolveFlags);
var sheetMetalModelDefinitionSchema = z9.object({ fn: z9.literal("sheetmetal"), ...sheetMetalShape }).strict().superRefine(validateFlags).transform((props) => ({ fn: props.fn, ...resolveFlags(props) }));

// src/parse-sheet-metal-feature.ts
function parseSheetMetalFeature(feature, flags11) {
  const match = feature.match(/^(hole|slot)[1-9]\d*\(([^()]+)\)$/);
  if (!match) throw new Error(`Invalid sheet metal feature "${feature}"`);
  const kind = match[1];
  const values = {};
  for (const token of match[2].split("_")) {
    const parameter = token.match(
      /^(leftofcenter|rightofcenter|abovecenter|belowcenter|r|d|l|w)([0-9.].*)$/
    );
    const key = parameter?.[1] ?? token;
    if (key in values) throw new Error(`Duplicate ${key} in ${feature}`);
    values[key] = parameter?.[2] ?? "";
  }
  const allowed = /* @__PURE__ */ new Set([
    "bottomface",
    "angledface",
    "leftface",
    "rightface",
    "leftofcenter",
    "rightofcenter",
    "abovecenter",
    "belowcenter",
    ...kind === "hole" ? ["r", "d"] : ["l", "w", "horizontal", "vertical"]
  ]);
  for (const key of Object.keys(values)) {
    if (!allowed.has(key)) throw new Error(`Unknown ${key} in ${feature}`);
  }
  const faces = ["bottomface", "angledface", "leftface", "rightface"].filter(
    (face2) => face2 in values
  );
  if (faces.length !== 1)
    throw new Error(`Specify exactly one face in ${feature}`);
  const face = faces[0];
  if (face === "angledface" && !flags11.angle || ["leftface", "rightface"].includes(face) && !flags11.channel)
    throw new Error(`No ${face} on the selected sheet metal form`);
  for (const [a, b] of [
    ["leftofcenter", "rightofcenter"],
    ["abovecenter", "belowcenter"],
    ["horizontal", "vertical"],
    ["r", "d"]
  ]) {
    if (a in values && b in values)
      throw new Error(`Conflicting ${a} and ${b} in ${feature}`);
  }
  const distance = (key) => key in values ? positiveModelLengthSchema.parse(values[key]) : 0;
  const horizontal = distance("rightofcenter") - distance("leftofcenter");
  const vertical = distance("abovecenter") - distance("belowcenter");
  const panel = face === "bottomface" ? "base" : face === "leftface" ? "left" : "right";
  const position = {
    panel,
    u: panel === "base" ? horizontal : vertical,
    v: panel === "base" ? vertical : horizontal * (panel === "left" ? -1 : 1)
  };
  if (kind === "hole") {
    if (!("r" in values) && !("d" in values))
      throw new Error(`Hole requires r or d in ${feature}`);
    return sheetMetalHoleSchema.parse({
      ...position,
      round: true,
      diameter: "r" in values ? 2 * distance("r") : distance("d")
    });
  }
  if (!("l" in values) || !("w" in values))
    throw new Error(`Slot requires l and w in ${feature}`);
  const length32 = distance("l"), width = distance("w");
  if (length32 < width) throw new Error("Slot length must be at least its width");
  return sheetMetalHoleSchema.parse({
    ...position,
    slot: true,
    length: length32,
    width,
    axis: panel === "base" === !("vertical" in values) ? "u" : "v"
  });
}

// src/parse-sheet-metal-model-string.ts
var lengths3 = {
  w: "width",
  l: "baseLength",
  h: "flangeHeight",
  t: "thickness",
  r: "insideBendRadius"
};
function parseSheetMetalModelParams(raw) {
  const props = {};
  const tokens = splitModelStringTokens(raw.string);
  if (tokens[0] !== "sheetmetal") throw new Error("Expected sheetmetal");
  const features = [];
  const featureNames = /* @__PURE__ */ new Set();
  for (const token of tokens.slice(1)) {
    if (/^(hole|slot)[1-9]\d*\(/.test(token)) {
      const name = token.slice(0, token.indexOf("("));
      if (featureNames.has(name)) throw new Error(`Duplicate feature "${name}"`);
      featureNames.add(name);
      features.push(token);
      continue;
    }
    if (["plate", "angle", "channel"].includes(token)) {
      if (["plate", "angle", "channel"].some((flag) => flag in props))
        throw new Error("Duplicate sheet metal form flag");
      props[token] = true;
      continue;
    }
    const key = lengths3[token[0]];
    if (!key || token.length < 2)
      throw new Error(`Unknown sheet metal token "${token}"`);
    if (key in props) throw new Error(`Duplicate sheet metal property "${key}"`);
    props[key] = token.slice(1);
  }
  const definition = sheetMetalModelDefinitionSchema.parse({
    fn: "sheetmetal",
    ...props
  });
  definition.holes = features.map(
    (feature) => parseSheetMetalFeature(feature, definition)
  );
  return definition;
}

// src/models/sheetmetal/register.ts
var model4 = defineModel({
  name: "sheetmetal",
  schema: sheetMetalModelDefinitionSchema,
  parse: parseSheetMetalModelParams
});
function register4(registry2) {
  registry2.register(model4);
}

// src/models/flexscreen/schema.ts
import { z as z10 } from "zod";
var positiveFiniteNumberSchema = z10.number().finite().positive();
var aspectRatioStringSchema = z10.string().refine((value) => {
  const parts = value.split(":");
  if (parts.length !== 2) return false;
  const width = Number(parts[0]);
  const height = Number(parts[1]);
  return Number.isFinite(width) && Number.isFinite(height) && width > 0 && height > 0;
}, 'Aspect ratio must look like "16:9"').transform((value) => value);
var flexScreenAspectRatioSchema = z10.union([
  positiveFiniteNumberSchema,
  aspectRatioStringSchema,
  z10.tuple([positiveFiniteNumberSchema, positiveFiniteNumberSchema])
]);
var modelPointSchema = z10.object({
  x: modelLengthSchema.optional(),
  y: modelLengthSchema.optional(),
  z: modelLengthSchema.optional()
}).strict();
var rotationValueSchema = z10.union([z10.number().finite(), z10.string().min(1)]);
var modelRotationSchema = z10.tuple([
  rotationValueSchema,
  rotationValueSchema,
  rotationValueSchema
]);
var orientationShortcutKeys = [
  "sitsFlat",
  "sitsFlatBelowBoard",
  "foldedToFaceAboveBoard",
  "foldedToFaceBelowBoard",
  "foldsAboveBoard",
  "foldsBelowBoard",
  "foldedToRightAngleAboveBoard",
  "foldedToRightAngleBelowBoard"
];
var flexScreenModelPropsShape = {
  width: positiveModelLengthSchema.optional(),
  height: positiveModelLengthSchema.optional(),
  diagonal: positiveModelLengthSchema.optional(),
  aspectRatio: flexScreenAspectRatioSchema.optional(),
  ratio: flexScreenAspectRatioSchema.optional(),
  defaultDiagonal: positiveModelLengthSchema.optional(),
  sitsFlat: z10.boolean().optional(),
  sitsFlatBelowBoard: z10.boolean().optional(),
  foldedToFaceAboveBoard: z10.boolean().optional(),
  foldedToFaceBelowBoard: z10.boolean().optional(),
  foldsAboveBoard: z10.boolean().optional(),
  foldsBelowBoard: z10.boolean().optional(),
  foldedToRightAngleAboveBoard: z10.boolean().optional(),
  foldedToRightAngleBelowBoard: z10.boolean().optional(),
  screenThickness: positiveModelLengthSchema.optional(),
  bezelInset: nonnegativeModelLengthSchema.optional(),
  bezelDepth: positiveModelLengthSchema.optional(),
  activeAreaWidth: positiveModelLengthSchema.optional(),
  activeAreaHeight: positiveModelLengthSchema.optional(),
  screenColor: z10.string().min(1).optional(),
  bezelColor: z10.string().min(1).optional(),
  showScreen: z10.boolean().optional(),
  flexCableLength: positiveModelLengthSchema.optional(),
  flexCableWidth: positiveModelLengthSchema.optional(),
  flexCableThickness: positiveModelLengthSchema.optional(),
  flexCableColor: z10.string().min(1).optional(),
  /** FPC contact parameters, matching the corresponding connector renderer. */
  pinCount: z10.number().int().positive().optional(),
  pitch: positiveModelLengthSchema.optional(),
  padWidth: positiveModelLengthSchema.optional(),
  padLength: nonnegativeModelLengthSchema.optional(),
  /** Length of the widened straight connector tail, before the taper. */
  tailLength: positiveModelLengthSchema.optional(),
  /** Length of the transition from connector tail to cable body. */
  taperLength: positiveModelLengthSchema.optional(),
  conductorCount: z10.number().int().positive().optional(),
  conductorPitch: positiveModelLengthSchema.optional(),
  conductorWidth: positiveModelLengthSchema.optional(),
  conductorThickness: positiveModelLengthSchema.optional(),
  conductorColor: z10.string().min(1).optional(),
  cableEdgeMargin: nonnegativeModelLengthSchema.optional(),
  exposedContactLength: nonnegativeModelLengthSchema.optional(),
  showConductors: z10.boolean().optional(),
  showFlexCable: z10.boolean().optional(),
  showStiffeners: z10.boolean().optional(),
  stiffenerLength: nonnegativeModelLengthSchema.optional(),
  stiffenerThickness: positiveModelLengthSchema.optional(),
  stiffenerColor: z10.string().min(1).optional(),
  bendRadius: positiveModelLengthSchema.optional(),
  bendSegments: z10.number().int().min(2).optional(),
  rightAngleVerticalLead: nonnegativeModelLengthSchema.optional(),
  distanceAboveBoard: nonnegativeModelLengthSchema.optional(),
  distanceBelowBoard: nonnegativeModelLengthSchema.optional(),
  foldDistanceFromConnector: nonnegativeModelLengthSchema.optional(),
  foldOutset: positiveModelLengthSchema.optional(),
  foldSegments: z10.number().int().min(4).optional(),
  screenGap: nonnegativeModelLengthSchema.optional(),
  boardTopZ: modelLengthSchema.optional(),
  boardThickness: positiveModelLengthSchema.optional(),
  boardClearance: nonnegativeModelLengthSchema.optional(),
  cableStartX: modelLengthSchema.optional(),
  cableStartY: modelLengthSchema.optional(),
  cableStartZ: modelLengthSchema.optional(),
  cableLateralOffset: modelLengthSchema.optional(),
  screenOffset: modelPointSchema.optional(),
  screenRotation: modelRotationSchema.optional(),
  rotation: modelRotationSchema.optional(),
  offset: modelPointSchema.optional()
};
var addOrientationShortcutIssue = (props, addIssue) => {
  const selectedShortcuts = orientationShortcutKeys.filter(
    (key) => props[key] === true
  );
  if (selectedShortcuts.length > 1) {
    addIssue(
      selectedShortcuts[1],
      "Only one FlexScreen orientation shortcut can be true"
    );
  } else if (selectedShortcuts.length === 0 && orientationShortcutKeys.some((key) => props[key] !== void 0)) {
    addIssue(
      "sitsFlat",
      "A FlexScreen orientation flag must be true when placement flags are supplied"
    );
  }
};
var normalizeOrientationFlags = (props) => {
  const {
    sitsFlat,
    sitsFlatBelowBoard,
    foldedToFaceAboveBoard,
    foldedToFaceBelowBoard,
    foldedToRightAngleAboveBoard,
    foldedToRightAngleBelowBoard,
    foldsAboveBoard,
    foldsBelowBoard,
    ...rest
  } = props;
  const above = foldedToFaceAboveBoard === true || foldsAboveBoard === true;
  const below = foldedToFaceBelowBoard === true || foldsBelowBoard === true;
  const selected = sitsFlatBelowBoard === true || above || below || foldedToRightAngleAboveBoard === true || foldedToRightAngleBelowBoard === true;
  return {
    ...rest,
    sitsFlat: sitsFlat === true || !selected,
    sitsFlatBelowBoard: sitsFlatBelowBoard === true,
    foldedToFaceAboveBoard: above,
    foldedToFaceBelowBoard: below,
    foldedToRightAngleAboveBoard: foldedToRightAngleAboveBoard === true,
    foldedToRightAngleBelowBoard: foldedToRightAngleBelowBoard === true
  };
};
var validateTailLengths = (props, context) => {
  if (props.flexCableLength === void 0) return;
  if (props.tailLength !== void 0 && props.tailLength >= props.flexCableLength) {
    context.addIssue({
      code: "custom",
      message: "tailLength must be shorter than flexCableLength",
      path: ["tailLength"]
    });
  }
  if ((props.tailLength ?? 0) + (props.taperLength ?? 0) > props.flexCableLength) {
    context.addIssue({
      code: "custom",
      message: "tailLength and taperLength must fit within flexCableLength",
      path: ["taperLength"]
    });
  }
};
var flexScreenModelPropsSchema = z10.object(flexScreenModelPropsShape).strict().superRefine((props, context) => {
  validateTailLengths(props, context);
  addOrientationShortcutIssue(props, (path, message) => {
    context.addIssue({
      code: "custom",
      message,
      path: [path]
    });
  });
}).transform(normalizeOrientationFlags);
var flexScreenModelDefinitionSchema = z10.object({
  fn: z10.literal("flexscreen"),
  ...flexScreenModelPropsShape
}).strict().superRefine((model55, context) => {
  validateTailLengths(model55, context);
  addOrientationShortcutIssue(model55, (path, message) => {
    context.addIssue({
      code: "custom",
      message,
      path: [path]
    });
  });
}).transform(normalizeOrientationFlags);

// src/parse-flex-screen-model-string.ts
var orientationTokens = {
  sitsflat: "sitsFlat",
  sitsflatbelow: "sitsFlatBelowBoard",
  sitsflatbelowboard: "sitsFlatBelowBoard",
  foldsabove: "foldedToFaceAboveBoard",
  foldsaboveboard: "foldedToFaceAboveBoard",
  foldedtofaceaboveboard: "foldedToFaceAboveBoard",
  foldsbelow: "foldedToFaceBelowBoard",
  foldsbelowboard: "foldedToFaceBelowBoard",
  foldedtofacebelowboard: "foldedToFaceBelowBoard",
  rightangleabove: "foldedToRightAngleAboveBoard",
  rightangleaboveboard: "foldedToRightAngleAboveBoard",
  foldedtorightangleaboveboard: "foldedToRightAngleAboveBoard",
  rightanglebelow: "foldedToRightAngleBelowBoard",
  rightanglebelowboard: "foldedToRightAngleBelowBoard",
  foldedtorightanglebelowboard: "foldedToRightAngleBelowBoard"
};
var lengthProperties = {
  width: ["width", "w"],
  height: ["height", "h"],
  diagonal: ["diagonal", "diag", "d"],
  defaultDiagonal: ["defaultdiagonal", "defaultdiag"],
  screenThickness: ["screenthickness"],
  bezelInset: ["bezelinset"],
  bezelDepth: ["bezeldepth"],
  activeAreaWidth: ["activeareawidth", "activew"],
  activeAreaHeight: ["activeareaheight", "activeh"],
  flexCableLength: ["flexcablelength", "flexlength", "flex"],
  flexCableWidth: ["flexcablewidth", "flexwidth"],
  flexCableThickness: ["flexcablethickness", "flexthickness"],
  pitch: ["pitch", "p"],
  padWidth: ["padwidth", "pw"],
  padLength: ["padlength", "pl"],
  tailLength: ["taillength", "tail"],
  taperLength: ["taperlength", "taper"],
  conductorPitch: ["conductorpitch"],
  conductorWidth: ["conductorwidth"],
  conductorThickness: ["conductorthickness"],
  cableEdgeMargin: ["cableedgemargin", "edgemargin"],
  exposedContactLength: ["exposedcontactlength", "contactlength"],
  stiffenerLength: ["stiffenerlength"],
  stiffenerThickness: ["stiffenerthickness"],
  bendRadius: ["bendradius"],
  rightAngleVerticalLead: ["rightangleverticallead", "verticallead"],
  distanceAboveBoard: ["distanceaboveboard", "distanceabove"],
  distanceBelowBoard: ["distancebelowboard", "distancebelow"],
  foldDistanceFromConnector: [
    "folddistancefromconnector",
    "folddistance",
    "foldstart"
  ],
  foldOutset: ["foldoutset", "outset"],
  screenGap: ["screengap"],
  boardTopZ: ["boardtopz"],
  boardThickness: ["boardthickness"],
  boardClearance: ["boardclearance"],
  cableStartX: ["cablestartx"],
  cableStartY: ["cablestarty"],
  cableStartZ: ["cablestartz"],
  cableLateralOffset: ["cablelateraloffset", "lateraloffset"]
};
var lengthTokenToProperty = Object.fromEntries(
  Object.entries(lengthProperties).flatMap(
    ([property, tokens]) => tokens.map((token) => [token, property])
  )
);
var integerTokenToProperty = {
  num_pins: "pinCount",
  pincount: "pinCount",
  conductorcount: "conductorCount",
  conductors: "conductorCount",
  bendsegments: "bendSegments",
  foldsegments: "foldSegments"
};
var booleanTokens = {
  showscreen: ["showScreen", true],
  hidescreen: ["showScreen", false],
  showflex: ["showFlexCable", true],
  hideflex: ["showFlexCable", false],
  showconductors: ["showConductors", true],
  hideconductors: ["showConductors", false],
  showstiffeners: ["showStiffeners", true],
  hidestiffeners: ["showStiffeners", false]
};
var colorProperties = {
  screencolor: "screenColor",
  bezelcolor: "bezelColor",
  flexcolor: "flexCableColor",
  conductorcolor: "conductorColor",
  stiffenercolor: "stiffenerColor"
};
var parseAspectRatio = (value) => {
  const normalized = String(value).toLowerCase().replace("x", ":");
  if (normalized.includes(":")) {
    const [width, height, extra] = normalized.split(":");
    const numericWidth = Number(width);
    const numericHeight = Number(height);
    if (extra !== void 0 || !Number.isFinite(numericWidth) || !Number.isFinite(numericHeight) || numericWidth <= 0 || numericHeight <= 0) {
      throw new Error(`Invalid FlexScreen aspect ratio "${String(value)}"`);
    }
    return `${numericWidth}:${numericHeight}`;
  }
  const numeric = Number(normalized);
  if (!Number.isFinite(numeric) || numeric <= 0) {
    throw new Error(`Invalid FlexScreen aspect ratio "${String(value)}"`);
  }
  return numeric;
};
var unwrapFunctionValue = (value, token) => {
  if (typeof value !== "string" || !/^\(.+\)$/.test(value)) {
    throw new Error(`FlexScreen token "${token}" requires a value in (...)`);
  }
  return value.slice(1, -1);
};
var assertBareToken = (value, token) => {
  if (value !== true) {
    throw new Error(`FlexScreen token "${token}" does not accept a value`);
  }
};
var parseFlexScreenModelParams = (rawParams) => {
  if (rawParams.fn !== "flexscreen") {
    throw new Error(`Expected FlexScreen params, got "${rawParams.fn}"`);
  }
  const props = {};
  let orientation;
  for (const part of splitModelStringTokens(rawParams.string).slice(1)) {
    const match = part.match(/^([a-zA-Z]+)(.*)$/);
    if (!match) continue;
    const token = match[1].toLowerCase();
    const selected = orientationTokens[token];
    if (!selected) continue;
    if (match[2] !== "") {
      throw new Error(`FlexScreen token "${token}" does not accept a value`);
    }
    if (orientation !== void 0) {
      throw new Error(
        orientation === selected ? `Duplicate FlexScreen orientation flag "${token}"` : "A FlexScreen model string can only set one orientation"
      );
    }
    orientation = selected;
    props[selected] = true;
  }
  let relativeDistance;
  for (const [token, value] of Object.entries(rawParams)) {
    if (token === "fn" || token === "string" || token === "flexscreen") {
      continue;
    }
    const tokenOrientation = orientationTokens[token];
    if (tokenOrientation) {
      assertBareToken(value, token);
      continue;
    }
    if (token in booleanTokens) {
      assertBareToken(value, token);
      const [property, enabled] = booleanTokens[token];
      props[property] = enabled;
      continue;
    }
    const colorProperty = colorProperties[token];
    if (colorProperty) {
      props[colorProperty] = unwrapFunctionValue(value, token);
      continue;
    }
    if (token === "ratio") {
      props.aspectRatio = parseAspectRatio(value);
      continue;
    }
    const lengthProperty = lengthTokenToProperty[token];
    if (lengthProperty) {
      props[lengthProperty] = value;
      continue;
    }
    if (token === "distance") {
      relativeDistance = value;
      continue;
    }
    const integerProperty = integerTokenToProperty[token];
    if (integerProperty) {
      const parsed = Number(value);
      if (!Number.isInteger(parsed) || parsed < 1) {
        throw new Error(
          `Invalid positive integer in FlexScreen token "${token}${String(value)}"`
        );
      }
      props[integerProperty] = parsed;
      continue;
    }
    throw new Error(`Unknown FlexScreen model token "${token}${String(value)}"`);
  }
  if (relativeDistance !== void 0) {
    if (orientation === "foldedToFaceAboveBoard") {
      props.distanceAboveBoard = relativeDistance;
    } else if (orientation === "foldedToFaceBelowBoard") {
      props.distanceBelowBoard = relativeDistance;
    } else {
      throw new Error(
        'The "distance" token requires foldsabove or foldsbelow; use distanceabove or distancebelow for an explicit side'
      );
    }
  }
  return flexScreenModelDefinitionSchema.parse({ fn: "flexscreen", ...props });
};

// src/models/flexscreen/register.ts
var model5 = defineModel({
  name: "flexscreen",
  schema: flexScreenModelDefinitionSchema,
  parse: parseFlexScreenModelParams
});
function register5(registry2) {
  registry2.register(model5);
}

// src/parse-hex-socket-bolt-model-string.ts
var parseHexSocketBoltModelParams = (raw) => {
  if (raw.fn !== "hexsocketbolt") {
    throw new Error(`Expected hexsocketbolt params, got "${raw.fn}"`);
  }
  const tokens = raw.string.split("_");
  if (tokens[0]?.toLowerCase() !== "hexsocketbolt") {
    throw new Error(
      "The hexsocketbolt function does not accept an inline value"
    );
  }
  const seen = /* @__PURE__ */ new Set();
  for (const token of tokens.slice(1)) {
    const name = token.match(/^[a-z]+/i)?.[0]?.toLowerCase();
    if (name && seen.has(name))
      throw new Error(`Duplicate bolt token "${name}"`);
    if (name) seen.add(name);
  }
  const props = {};
  for (const [token, value] of Object.entries(raw)) {
    if (["fn", "string", "hexsocketbolt"].includes(token)) continue;
    let property;
    let parsed = value;
    if (token === "m") {
      property = "metricSize";
      parsed = `M${String(value)}`;
    } else if (token === "l" || token === "length") {
      property = "length";
    } else if (token === "threads" || token === "nothreads") {
      if (value !== true)
        throw new Error(`Bolt token "${token}" does not accept a value`);
      property = "showThreads";
      parsed = token === "threads";
    } else {
      throw new Error(
        `Unknown hex socket bolt model token "${token}${String(value)}"`
      );
    }
    if (property in props)
      throw new Error(`Bolt property "${property}" is set more than once`);
    props[property] = parsed;
  }
  return hexSocketBoltModelDefinitionSchema.parse({
    fn: "hexsocketbolt",
    ...props
  });
};

// src/models/hexsocketbolt/register.ts
var model6 = defineModel({
  name: "hexsocketbolt",
  schema: hexSocketBoltModelDefinitionSchema,
  parse: parseHexSocketBoltModelParams
});
function register6(registry2) {
  registry2.register(model6);
}

// src/parse-spur-gear-model-string.ts
var lengths4 = {
  m: "module",
  module: "module",
  w: "faceWidth",
  width: "faceWidth",
  facewidth: "faceWidth",
  bore: "boreDiameter",
  borediameter: "boreDiameter",
  backlash: "backlash",
  clearance: "clearance",
  hubdiameter: "hubDiameter",
  hublength: "hubLength"
};
function parseSpurGearModelParams(raw) {
  const tokens = raw.string.split("_");
  const first = tokens[0]?.match(/^spurgear(\d+)?$/i);
  if (!first || raw.fn !== "spurgear")
    throw new Error("Expected spurgear with an optional inline tooth count");
  const props = { fn: "spurgear" };
  if (first[1]) props.toothCount = parseGearInteger(first[1], "toothCount");
  for (const token of tokens.slice(1)) {
    const [name, value] = parseGearToken(token);
    let property;
    let parsed;
    if (name in lengths4) {
      property = lengths4[name];
      parsed = value;
    } else if (name === "teeth" || name === "segments") {
      property = name === "teeth" ? "toothCount" : "segmentsPerTooth";
      parsed = parseGearInteger(value, property);
    } else if (name === "pa" || name === "pressureangle" || name === "phase") {
      property = name === "phase" ? "phase" : "pressureAngle";
      parsed = parseGearAngle(value, property);
    } else throw new Error(`Unknown spur gear token "${token}"`);
    if (property in props)
      throw new Error(`Spur gear property "${property}" is set more than once`);
    props[property] = parsed;
  }
  return spurGearModelDefinitionSchema.parse(props);
}

// src/models/spurgear/register.ts
var model7 = defineModel({
  name: "spurgear",
  schema: spurGearModelDefinitionSchema,
  parse: parseSpurGearModelParams
});
function register7(registry2) {
  registry2.register(model7);
}

// src/worm-gear-schema.ts
import { z as z11 } from "zod";
var shape4 = {
  /** Axial metric module; axial pitch is PI times this value. */
  module: positiveGearLengthSchema.default(1),
  pitchDiameter: positiveGearLengthSchema.default(10),
  length: positiveGearLengthSchema.default(20),
  starts: z11.number().int().min(1).max(8).default(1),
  /** Axial rack pressure angle in degrees. */
  pressureAngle: gearPressureAngleSchema.default(20),
  /** Axial tooth thinning at the pitch cylinder, in millimeters. */
  backlash: nonnegativeGearLengthSchema.default(0),
  /** Additional radial dedendum beyond one module, in millimeters. */
  clearance: nonnegativeGearLengthSchema.default(0.25),
  boreDiameter: nonnegativeGearLengthSchema.default(0),
  leftHanded: z11.boolean().default(false),
  /** Counterclockwise degrees about +Z, beginning at the Z=0 end. */
  phase: z11.number().finite().default(0),
  radialSegments: z11.number().int().min(24).max(256).refine(
    (value) => value % 4 === 0,
    "Radial segments must be divisible by four"
  ).default(96),
  segmentsPerTurn: z11.number().int().min(12).max(128).default(32)
};
function dimensions3(props) {
  const axialPitch = Math.PI * props.module;
  const lead = props.starts * axialPitch;
  return {
    pitchDiameter: props.pitchDiameter,
    outsideDiameter: props.pitchDiameter + 2 * props.module,
    rootDiameter: props.pitchDiameter - 2 * (props.module + props.clearance),
    axialPitch,
    lead,
    leadAngle: Math.atan(lead / (Math.PI * props.pitchDiameter)) * 180 / Math.PI,
    toothThickness: axialPitch / 2 - props.backlash
  };
}
function validate4(props, context) {
  const issue = (message, path) => context.addIssue({ code: "custom", message, path: path ? [path] : [] });
  const d = dimensions3(props);
  if (Object.values(d).some((value) => !Number.isFinite(value))) {
    issue("Derived worm dimensions must be finite");
    return;
  }
  if (d.rootDiameter <= 0) {
    issue("Dedendum must leave a positive root diameter", "pitchDiameter");
    return;
  }
  if (props.boreDiameter >= d.rootDiameter)
    issue(
      "Bore diameter must be smaller than the root diameter",
      "boreDiameter"
    );
  const slope = Math.tan(props.pressureAngle * Math.PI / 180);
  const tipThickness = d.toothThickness - 2 * props.module * slope;
  const rootThickness = d.toothThickness + 2 * (props.module + props.clearance) * slope;
  if (!Number.isFinite(tipThickness) || tipThickness <= 0)
    issue("Axial tooth tip must have positive thickness", "backlash");
  if (!Number.isFinite(rootThickness) || rootThickness >= d.axialPitch)
    issue("Adjacent threads must leave a positive root gap", "pressureAngle");
}
var wormGearModelPropsSchema = z11.object(shape4).strict().superRefine(validate4);
var wormGearModelDefinitionSchema = z11.object({ fn: z11.literal("wormgear"), ...shape4 }).strict().superRefine(validate4);
var getWormGearDimensions = (input = {}) => dimensions3(wormGearModelPropsSchema.parse(input));

// src/parse-worm-gear-model-string.ts
var lengths5 = {
  m: "module",
  module: "module",
  d: "pitchDiameter",
  pitchdiameter: "pitchDiameter",
  l: "length",
  length: "length",
  bore: "boreDiameter",
  borediameter: "boreDiameter",
  backlash: "backlash",
  clearance: "clearance"
};
function parseWormGearModelParams(raw) {
  const tokens = raw.string.split("_");
  if (tokens[0]?.toLowerCase() !== "wormgear" || raw.fn !== "wormgear")
    throw new Error("The wormgear function does not accept an inline value");
  const props = { fn: "wormgear" };
  for (const token of tokens.slice(1)) {
    const [name, value] = parseGearToken(token);
    let property;
    let parsed;
    if (Object.hasOwn(lengths5, name)) {
      property = lengths5[name];
      parsed = value;
    } else if (["starts", "segments", "turnsegments"].includes(name)) {
      property = name === "starts" ? "starts" : name === "segments" ? "radialSegments" : "segmentsPerTurn";
      parsed = parseGearInteger(value, property);
    } else if (name === "pa" || name === "pressureangle" || name === "phase") {
      property = name === "phase" ? "phase" : "pressureAngle";
      parsed = parseGearAngle(value, property);
    } else if (name === "right" || name === "left") {
      if (value) throw new Error(`Worm flag "${name}" does not accept a value`);
      property = "leftHanded";
      parsed = name === "left";
    } else throw new Error(`Unknown worm gear token "${token}"`);
    if (property in props)
      throw new Error(`Worm gear property "${property}" is set more than once`);
    props[property] = parsed;
  }
  return wormGearModelDefinitionSchema.parse(props);
}

// src/models/wormgear/register.ts
var model8 = defineModel({
  name: "wormgear",
  schema: wormGearModelDefinitionSchema,
  parse: parseWormGearModelParams
});
function register8(registry2) {
  registry2.register(model8);
}

// src/models/adhesivemountelectricalcomponentheatsink/schema.ts
import { z as z12 } from "zod";
var length = z12.union([
  z12.number(),
  z12.string().regex(/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:mm|cm|m|in|inch|mil|ft|feet)?$/i).transform((value) => value.toLowerCase())
]).pipe(modelLengthSchema);
var positive = length.refine((value) => value > 0, "Length must be positive");
var shape5 = {
  width: positive.default(20),
  length: positive.default(20),
  /** Total height, including the base. Adhesive bonding face is Z=0; adhesive thickness is excluded. */
  height: positive.default(10),
  baseThickness: positive.default(2),
  finThickness: positive.default(1),
  finCount: z12.number().int().min(2).max(128).default(6)
};
function validate5(p, context) {
  if (p.height <= p.baseThickness)
    context.addIssue({
      code: "custom",
      path: ["height"],
      message: "Height must exceed base thickness"
    });
  if (p.finCount * p.finThickness >= p.width)
    context.addIssue({
      code: "custom",
      path: ["finThickness"],
      message: "Fins must leave positive gaps across the width"
    });
  if (!Number.isFinite(p.width * p.length * p.height))
    context.addIssue({
      code: "custom",
      message: "Envelope volume must be finite"
    });
}
var adhesiveMountElectricalComponentHeatsinkModelPropsSchema = z12.object(shape5).strict().superRefine(validate5);
var adhesiveMountElectricalComponentHeatsinkModelDefinitionSchema = z12.object({
  fn: z12.literal("adhesivemountelectricalcomponentheatsink"),
  ...shape5
}).strict().superRefine(validate5);
function getAdhesiveMountElectricalComponentHeatsinkDimensions(input) {
  const p = adhesiveMountElectricalComponentHeatsinkModelPropsSchema.parse(input);
  const finPitch = (p.width - p.finThickness) / (p.finCount - 1);
  const finHeight = p.height - p.baseThickness;
  return {
    width: p.width,
    length: p.length,
    height: p.height,
    finPitch,
    finGap: finPitch - p.finThickness,
    finHeight,
    baseBottomZ: 0,
    baseTopZ: p.baseThickness,
    volume: p.width * p.length * p.baseThickness + p.finCount * p.finThickness * p.length * finHeight
  };
}

// src/models/adhesivemountelectricalcomponentheatsink/parse-model-string.ts
var lengths6 = {
  w: "width",
  l: "length",
  h: "height",
  base: "baseThickness",
  fin: "finThickness"
};
function parseAdhesiveMountElectricalComponentHeatsinkModelParams(raw) {
  const tokens = splitModelStringTokens(raw.string);
  if (raw.fn !== "adhesivemountelectricalcomponentheatsink" || tokens[0]?.toLowerCase() !== "adhesivemountelectricalcomponentheatsink")
    throw new Error(
      "Expected adhesivemountelectricalcomponentheatsink without an inline value"
    );
  const props = {
    fn: "adhesivemountelectricalcomponentheatsink"
  };
  for (const token of tokens.slice(1)) {
    const match = token.match(/^([a-z]+)(.*)$/i);
    const name = match?.[1]?.toLowerCase(), value = match?.[2];
    if (!name || !value) throw new Error(`Invalid heatsink token "${token}"`);
    let property, parsed = value;
    if (name in lengths6) property = lengths6[name];
    else if (name === "fins") {
      property = "finCount";
      if (!/^\d+$/.test(value))
        throw new Error("Fin count requires a unitless integer");
      parsed = Number(value);
    } else throw new Error(`Unknown heatsink token "${token}"`);
    if (property in props)
      throw new Error(`Duplicate heatsink property "${property}"`);
    props[property] = parsed;
  }
  return adhesiveMountElectricalComponentHeatsinkModelDefinitionSchema.parse(
    props
  );
}

// src/models/adhesivemountelectricalcomponentheatsink/register.ts
var model9 = defineModel({
  name: "adhesivemountelectricalcomponentheatsink",
  schema: adhesiveMountElectricalComponentHeatsinkModelDefinitionSchema,
  parse: parseAdhesiveMountElectricalComponentHeatsinkModelParams
});
function register9(registry2) {
  registry2.register(model9);
}

// src/models/anglebar/schema.ts
import { z as z13 } from "zod";
var length2 = z13.union([
  z13.number(),
  z13.string().regex(/^[+]?(?:\d+(?:\.\d*)?|\.\d+)(?:mm|cm|m|in|inch|mil|ft|feet)?$/i).transform((value) => value.toLowerCase())
]).pipe(modelLengthSchema);
var positiveLength = length2.refine(
  (value) => value > 0,
  "Length must be positive"
);
var nonnegativeLength = length2.refine(
  (value) => value >= 0,
  "Length cannot be negative"
);
var shape6 = {
  width: positiveLength,
  height: positiveLength,
  thickness: positiveLength,
  length: positiveLength,
  innerRadius: nonnegativeLength.default(0),
  tipRadius: nonnegativeLength.default(0)
};
function validate6(p, context) {
  if (p.thickness >= Math.min(p.width, p.height))
    context.addIssue({
      code: "custom",
      message: "Invalid anglebar dimensions: constraint 1"
    });
  if (p.innerRadius >= Math.min(p.width, p.height) - p.thickness)
    context.addIssue({
      code: "custom",
      message: "Invalid anglebar dimensions: constraint 2"
    });
  if (2 * p.tipRadius >= p.thickness)
    context.addIssue({
      code: "custom",
      message: "Invalid anglebar dimensions: constraint 3"
    });
  if (p.innerRadius + p.tipRadius >= Math.min(p.width, p.height) - p.thickness)
    context.addIssue({
      code: "custom",
      message: "Invalid anglebar dimensions: constraint 4"
    });
}
var angleBarModelPropsSchema = z13.object(shape6).strict().superRefine(validate6);
var angleBarModelDefinitionSchema = z13.object({ fn: z13.literal("anglebar"), ...shape6 }).strict().superRefine(validate6);
function getAngleBarDimensions(input) {
  const p = angleBarModelPropsSchema.parse(input);
  return {
    ...p,
    size: [p.width, p.height, p.length],
    bottomZ: 0,
    topZ: p.length
  };
}

// src/models/anglebar/parse-model-string.ts
var aliases2 = {
  w: "width",
  h: "height",
  t: "thickness",
  l: "length",
  innerr: "innerRadius",
  tipr: "tipRadius",
  width: "width",
  height: "height",
  thickness: "thickness",
  length: "length",
  innerradius: "innerRadius",
  tipradius: "tipRadius"
};
function parseAngleBarModelParams(raw) {
  const [name, ...tokens] = splitModelStringTokens(raw.string);
  if (raw.fn !== "anglebar" || name?.toLowerCase() !== "anglebar")
    throw new Error("Expected anglebar without inline values");
  const props = { fn: "anglebar" };
  for (const token of tokens) {
    const match = token.match(/^([a-z]+)(.*)$/i);
    const key = match?.[1]?.toLowerCase();
    const value = match?.[2];
    if (!key || !Object.hasOwn(aliases2, key) || !value)
      throw new Error(`Unknown or malformed anglebar token "${token}"`);
    const property = aliases2[key];
    if (Object.hasOwn(props, property))
      throw new Error(`Duplicate anglebar property "${property}"`);
    props[property] = value;
  }
  return angleBarModelDefinitionSchema.parse(props);
}

// src/models/anglebar/register.ts
var model10 = defineModel({
  name: "anglebar",
  schema: angleBarModelDefinitionSchema,
  parse: parseAngleBarModelParams
});
function register10(registry2) {
  registry2.register(model10);
}

// src/models/ballbearing/schema.ts
import { z as z14 } from "zod";
var ballBearingStandardSizes = {
  "608": { innerDiameter: 8, outerDiameter: 22, width: 7 },
  "625": { innerDiameter: 5, outerDiameter: 16, width: 5 },
  "624": { innerDiameter: 4, outerDiameter: 13, width: 5 },
  "6000": { innerDiameter: 10, outerDiameter: 26, width: 8 },
  "6001": { innerDiameter: 12, outerDiameter: 28, width: 8 },
  "6002": { innerDiameter: 15, outerDiameter: 32, width: 9 }
};
var ballBearingDefaults = {
  innerDiameter: 8,
  outerDiameter: 22,
  width: 7
};
var ballBearingCodeSchema = z14.enum([
  "608",
  "625",
  "624",
  "6000",
  "6001",
  "6002"
]);
var positiveLength2 = z14.union([
  z14.number(),
  z14.string().regex(/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:mm|cm|m|in|inch|mil|ft|feet)?$/i).transform((value) => value.toLowerCase())
]).pipe(modelLengthSchema).refine((value) => value > 0, "Length must be positive");
var shape7 = {
  innerDiameter: positiveLength2.optional(),
  outerDiameter: positiveLength2.optional(),
  width: positiveLength2.optional(),
  code: ballBearingCodeSchema.optional(),
  bothSidesOpen: z14.boolean().optional(),
  bothSidesShielded: z14.boolean().optional(),
  bothSidesSealed: z14.boolean().optional(),
  topSideOpen: z14.boolean().optional(),
  topSideShielded: z14.boolean().optional(),
  topSideSealed: z14.boolean().optional(),
  bottomSideOpen: z14.boolean().optional(),
  bottomSideShielded: z14.boolean().optional(),
  bottomSideSealed: z14.boolean().optional()
};
function resolve2(input, context) {
  const envelope = input.code === void 0 ? ballBearingDefaults : ballBearingStandardSizes[input.code];
  const kinds = ["Open", "Shielded", "Sealed"];
  const globals = kinds.filter((kind) => input[`bothSides${kind}`] === true);
  if (globals.length > 1)
    context.addIssue({ code: "custom", message: "Both-side flags conflict" });
  const selectFace = (side) => {
    const selected = kinds.filter(
      (kind) => input[`${side}Side${kind}`] === true
    );
    const specified = kinds.some(
      (kind) => input[`${side}Side${kind}`] !== void 0
    );
    if (selected.length > 1 || specified && selected.length === 0)
      context.addIssue({
        code: "custom",
        message: `${side} face must select exactly one flag`
      });
    return selected[0] ?? globals[0] ?? "Open";
  };
  const top = selectFace("top");
  const bottom = selectFace("bottom");
  const props = {
    innerDiameter: input.innerDiameter ?? envelope.innerDiameter,
    outerDiameter: input.outerDiameter ?? envelope.outerDiameter,
    width: input.width ?? envelope.width,
    topSideOpen: top === "Open",
    topSideShielded: top === "Shielded",
    topSideSealed: top === "Sealed",
    bottomSideOpen: bottom === "Open",
    bottomSideShielded: bottom === "Shielded",
    bottomSideSealed: bottom === "Sealed"
  };
  if (input.code !== void 0) {
    for (const key of ["innerDiameter", "outerDiameter", "width"])
      if (Math.abs(props[key] - envelope[key]) > 1e-9)
        context.addIssue({
          code: "custom",
          path: [key],
          message: `Dimension conflicts with bearing designation ${input.code}`
        });
  }
  if (props.innerDiameter >= props.outerDiameter)
    context.addIssue({
      code: "custom",
      path: ["innerDiameter"],
      message: "Inner diameter must be smaller than outer diameter"
    });
  return props;
}
var ballBearingModelPropsSchema = z14.object(shape7).strict().transform(resolve2);
var ballBearingModelDefinitionSchema = z14.object({ fn: z14.literal("ballbearing"), ...shape7 }).strict().transform((input, context) => ({ fn: input.fn, ...resolve2(input, context) }));
function getBallBearingDimensions(input = {}) {
  const props = ballBearingModelPropsSchema.parse(input);
  const boreRadius = props.innerDiameter / 2;
  const outerRadius = props.outerDiameter / 2;
  const pitchRadius = (boreRadius + outerRadius) / 2;
  const ballCount = 8;
  const ballRadius = Math.min(
    (outerRadius - boreRadius) * 0.28,
    props.width * 0.3,
    pitchRadius * Math.sin(Math.PI / ballCount) * 0.85
  );
  const innerRaceOuterRadius = pitchRadius - 0.9 * ballRadius;
  const outerRaceInnerRadius = pitchRadius + 0.9 * ballRadius;
  const grooveRadius = 1.03 * ballRadius;
  return {
    ...props,
    boreRadius,
    outerRadius,
    pitchRadius,
    ballCount,
    ballRadius,
    innerRaceOuterRadius,
    outerRaceInnerRadius,
    grooveRadius,
    grooveHalfWidth: ballRadius * Math.sqrt(1.03 ** 2 - 0.9 ** 2),
    rimChamfer: Math.min(
      props.width * 0.035,
      (innerRaceOuterRadius - boreRadius) * 0.1,
      (outerRadius - outerRaceInnerRadius) * 0.1
    ),
    closureThickness: props.width * 0.1,
    cageInnerRadius: pitchRadius - 0.16 * ballRadius,
    cageOuterRadius: pitchRadius + 0.16 * ballRadius,
    cageSeparatorHalfAngle: Math.PI / ballCount - Math.asin(1.1 * ballRadius / pitchRadius),
    midZ: props.width / 2
  };
}

// src/models/ballbearing/parse-model-string.ts
var lengths7 = {
  id: "innerDiameter",
  innerdiameter: "innerDiameter",
  od: "outerDiameter",
  outerdiameter: "outerDiameter",
  w: "width",
  width: "width"
};
var flags2 = {
  open: "bothSidesOpen",
  bothsidesopen: "bothSidesOpen",
  shielded: "bothSidesShielded",
  bothsidesshielded: "bothSidesShielded",
  sealed: "bothSidesSealed",
  bothsidessealed: "bothSidesSealed",
  topsideopen: "topSideOpen",
  topsideshielded: "topSideShielded",
  topsidesealed: "topSideSealed",
  bottomsideopen: "bottomSideOpen",
  bottomsideshielded: "bottomSideShielded",
  bottomsidesealed: "bottomSideSealed"
};
var suffixes = ["", "z", "zz", "2z", "rs", "2rs"];
function parseBallBearingModelParams(raw) {
  const tokens = splitModelStringTokens(raw.string);
  const designation = tokens[0]?.toLowerCase() ?? "";
  if (raw.fn !== "ballbearing") throw new Error("Expected ballbearing");
  const props = { fn: "ballbearing" };
  let suffix = "";
  if (designation !== "ballbearing") {
    const compact = designation.slice("ballbearing".length);
    const code = Object.keys(ballBearingStandardSizes).sort((a, b) => b.length - a.length).find(
      (candidate) => compact.startsWith(candidate) && suffixes.some((end) => compact === candidate + end)
    );
    if (!designation.startsWith("ballbearing") || !code)
      throw new Error(`Unsupported ballbearing designation "${designation}"`);
    props.code = code;
    suffix = compact.slice(code.length);
  }
  const scopes = /* @__PURE__ */ new Set();
  for (const token of tokens.slice(1)) {
    const lower = token.toLowerCase();
    if (Object.hasOwn(flags2, lower)) {
      const property2 = flags2[lower];
      const scope = property2.startsWith("both") ? "both" : property2.startsWith("top") ? "top" : "bottom";
      if (scopes.has(scope))
        throw new Error(
          `ballbearing ${scope} face flags are repeated or conflict`
        );
      scopes.add(scope);
      props[property2] = true;
      continue;
    }
    const match = token.match(/^([a-z]+)(.*)$/i);
    if (!match) throw new Error(`Invalid ballbearing token "${token}"`);
    const name = match[1].toLowerCase();
    const value = match[2];
    let property;
    if (Object.hasOwn(lengths7, name))
      property = lengths7[name];
    else if (name === "code") {
      property = "code";
      if (!/^\d+$/.test(value))
        throw new Error("Bearing code must be a complete numeric designation");
    } else throw new Error(`Unknown ballbearing token "${token}"`);
    if (Object.hasOwn(props, property))
      throw new Error(
        `ballbearing property "${property}" is set more than once`
      );
    props[property] = value;
  }
  if (!scopes.has("both")) {
    const kind = suffix === "zz" || suffix === "2z" ? "Shielded" : suffix === "2rs" ? "Sealed" : "Open";
    props[`bothSides${kind}`] = true;
    if (!scopes.has("bottom") && (suffix === "z" || suffix === "rs"))
      props[suffix === "z" ? "bottomSideShielded" : "bottomSideSealed"] = true;
  }
  return ballBearingModelDefinitionSchema.parse(props);
}
function decimal(value) {
  const source = String(value);
  if (!source.includes("e")) return source;
  const [mantissa, exponent] = source.split("e");
  const [whole, fraction = ""] = mantissa.split(".");
  const digits = whole + fraction;
  const point = whole.length + Number(exponent);
  if (point <= 0) return `0.${"0".repeat(-point)}${digits}`;
  if (point >= digits.length) return digits + "0".repeat(point - digits.length);
  return `${digits.slice(0, point)}.${digits.slice(point)}`;
}
function normalizeBallBearingModelString(value) {
  const props = parseBallBearingModelParams(parseModelStringParams(value));
  const top = props.topSideOpen ? "open" : props.topSideShielded ? "shielded" : "sealed";
  const bottom = props.bottomSideOpen ? "open" : props.bottomSideShielded ? "shielded" : "sealed";
  const faces = top === bottom ? `bothsides${top}` : `topside${top}_bottomside${bottom}`;
  return `ballbearing_id${decimal(props.innerDiameter)}mm_od${decimal(props.outerDiameter)}mm_w${decimal(props.width)}mm_${faces}`;
}

// src/models/ballbearing/register.ts
var model11 = defineModel({
  name: "ballbearing",
  schema: ballBearingModelDefinitionSchema,
  parse: parseBallBearingModelParams,
  normalizeString: normalizeBallBearingModelString
});
function register11(registry2) {
  registry2.register(model11);
}

// src/models/balltransferunit/schema.ts
import { z as z15 } from "zod";
var ballTransferUnitDefaults = {
  ballDiameter: 25,
  bodyDiameter: 31,
  height: 30,
  ballProtrusion: 7.5,
  flangeDiameter: 45,
  flangeThickness: 3,
  pitchCircleDiameter: 36,
  holeDiameter: 4,
  socketClearance: 0.25,
  faceThreeHole: true
};
var length3 = z15.union([
  z15.number().finite(),
  z15.string().regex(
    /^[+]?(?:\d+(?:\.\d*)?|\.\d+)(?:mm|cm|m|in|inch|mil|ft|feet)?$/i,
    "Expected a complete length with a supported unit"
  ).transform((value) => value.toLowerCase())
]).pipe(modelLengthSchema);
var positive2 = length3.refine((value) => value > 0, "Length must be positive");
var nonnegative = length3.refine(
  (value) => value >= 0,
  "Length cannot be negative"
);
var shape8 = {
  ballDiameter: positive2.default(ballTransferUnitDefaults.ballDiameter),
  bodyDiameter: positive2.default(ballTransferUnitDefaults.bodyDiameter),
  /** Overall height from the flat body bottom to the load-ball top. */
  height: positive2.default(ballTransferUnitDefaults.height),
  ballProtrusion: positive2.default(ballTransferUnitDefaults.ballProtrusion),
  flangeDiameter: positive2.default(ballTransferUnitDefaults.flangeDiameter),
  flangeThickness: positive2.default(ballTransferUnitDefaults.flangeThickness),
  pitchCircleDiameter: positive2.default(
    ballTransferUnitDefaults.pitchCircleDiameter
  ),
  holeDiameter: positive2.default(ballTransferUnitDefaults.holeDiameter),
  /** Nominal radial clearance of the spherical visualization socket. */
  socketClearance: nonnegative.default(
    ballTransferUnitDefaults.socketClearance
  ),
  faceThreeHole: z15.literal(true).default(true)
};
function validate7(props, context) {
  const issue = (path, message) => context.addIssue({ code: "custom", path: [path], message });
  const ballRadius = props.ballDiameter / 2;
  const socketRadius = ballRadius + props.socketClearance;
  const bodyHeight = props.height - props.ballProtrusion;
  const centerZ = props.height - ballRadius;
  const openingSquared = socketRadius ** 2 - (ballRadius - props.ballProtrusion) ** 2;
  if (!Object.values(props).every(
    (value) => typeof value !== "number" || Number.isFinite(value ** 2)
  ) || !Number.isFinite(socketRadius ** 2))
    issue("height", "Derived dimensions must be finite");
  if (props.bodyDiameter <= socketRadius * 2)
    issue("bodyDiameter", "The socket must leave a positive housing wall");
  if (props.ballProtrusion >= ballRadius || openingSquared <= 0 || openingSquared >= ballRadius ** 2)
    issue(
      "ballProtrusion",
      "The load ball must protrude through an opening smaller than its diameter"
    );
  if (centerZ - socketRadius <= 0)
    issue("height", "The socket must leave a positive housing floor");
  if (props.flangeThickness >= bodyHeight)
    issue("flangeThickness", "The flange must leave a projecting cup body");
  if (props.pitchCircleDiameter - props.holeDiameter <= props.bodyDiameter)
    issue("pitchCircleDiameter", "Mounting holes must clear the cup body");
  if (props.pitchCircleDiameter + props.holeDiameter >= props.flangeDiameter)
    issue("flangeDiameter", "Mounting holes must lie inside the flange edge");
  if (props.holeDiameter >= props.pitchCircleDiameter * Math.sqrt(3) / 2)
    issue("holeDiameter", "Mounting holes must not intersect one another");
}
var ballTransferUnitModelPropsSchema = z15.object(shape8).strict().superRefine(validate7);
var ballTransferUnitModelDefinitionSchema = z15.object({ fn: z15.literal("balltransferunit"), ...shape8 }).strict().superRefine(validate7);
function getBallTransferUnitDimensions(input = {}) {
  const props = ballTransferUnitModelPropsSchema.parse(input);
  const ballRadius = props.ballDiameter / 2;
  const socketRadius = ballRadius + props.socketClearance;
  const ballCenterZ = props.height - ballRadius;
  const bodyHeight = props.height - props.ballProtrusion;
  const flangeBottomZ = bodyHeight - props.flangeThickness;
  return {
    ...props,
    bodyHeight,
    bodyRadius: props.bodyDiameter / 2,
    flangeRadius: props.flangeDiameter / 2,
    flangeBottomZ,
    ballRadius,
    ballCenterZ,
    socketRadius,
    socketBottomZ: ballCenterZ - socketRadius,
    openingRadius: Math.sqrt(
      socketRadius ** 2 - (ballRadius - props.ballProtrusion) ** 2
    ),
    mountingHoles: [0, 120, 240].map((degrees) => {
      const angle = degrees * Math.PI / 180;
      return {
        x: props.pitchCircleDiameter / 2 * Math.cos(angle),
        y: props.pitchCircleDiameter / 2 * Math.sin(angle),
        diameter: props.holeDiameter,
        z: flangeBottomZ,
        depth: props.flangeThickness
      };
    })
  };
}

// src/models/balltransferunit/parse-model-string.ts
var lengths8 = {
  balld: "ballDiameter",
  balldiameter: "ballDiameter",
  bodyod: "bodyDiameter",
  bodydiameter: "bodyDiameter",
  h: "height",
  height: "height",
  ballprotrusion: "ballProtrusion",
  flangeod: "flangeDiameter",
  flangediameter: "flangeDiameter",
  flangethickness: "flangeThickness",
  pcd: "pitchCircleDiameter",
  pitchcirclediameter: "pitchCircleDiameter",
  holed: "holeDiameter",
  holediameter: "holeDiameter",
  socketclearance: "socketClearance"
};
function parseBallTransferUnitModelParams(raw) {
  const tokens = splitModelStringTokens(raw.string);
  if (raw.fn !== "balltransferunit" || tokens[0]?.toLowerCase() !== "balltransferunit")
    throw new Error("Expected balltransferunit without an inline value");
  const props = { fn: "balltransferunit" };
  for (const token of tokens.slice(1)) {
    const lower = token.toLowerCase();
    let property;
    let value;
    if (lower === "face3hole") {
      property = "faceThreeHole";
      value = true;
    } else {
      const match = token.match(/^([a-z]+)(.*)$/i);
      const name = match?.[1]?.toLowerCase() ?? "";
      if (!Object.hasOwn(lengths8, name))
        throw new Error(`Unknown balltransferunit token "${token}"`);
      property = lengths8[name];
      value = match[2];
      if (!value) throw new Error(`Token "${name}" requires a length`);
    }
    if (Object.hasOwn(props, property))
      throw new Error(`Duplicate balltransferunit property "${property}"`);
    props[property] = value;
  }
  return ballTransferUnitModelDefinitionSchema.parse(props);
}

// src/models/balltransferunit/register.ts
var model12 = defineModel({
  name: "balltransferunit",
  schema: ballTransferUnitModelDefinitionSchema,
  parse: parseBallTransferUnitModelParams
});
function register12(registry2) {
  registry2.register(model12);
}

// src/models/buttonscrew/schema.ts
import { z as z16 } from "zod";
var buttonScrewDimensions = {
  M3: {
    diameter: 3,
    threadPitch: 0.5,
    headDiameter: 5.7,
    headHeight: 1.65,
    crownFlatDiameter: 2.6,
    crownRadius: 3.5,
    socketWidth: 2,
    socketDepth: 1.04,
    underHeadRadius: 0.3,
    referenceThreadLength: 18
  },
  M4: {
    diameter: 4,
    threadPitch: 0.7,
    headDiameter: 7.6,
    headHeight: 2.2,
    crownFlatDiameter: 3.8,
    crownRadius: 4.4,
    socketWidth: 2.5,
    socketDepth: 1.3,
    underHeadRadius: 0.4,
    referenceThreadLength: 20
  },
  M5: {
    diameter: 5,
    threadPitch: 0.8,
    headDiameter: 9.5,
    headHeight: 2.75,
    crownFlatDiameter: 5,
    crownRadius: 5.5,
    socketWidth: 3,
    socketDepth: 1.56,
    underHeadRadius: 0.45,
    referenceThreadLength: 22
  },
  M6: {
    diameter: 6,
    threadPitch: 1,
    headDiameter: 10.5,
    headHeight: 3.3,
    crownFlatDiameter: 6,
    crownRadius: 5.9,
    socketWidth: 4,
    socketDepth: 2.08,
    underHeadRadius: 0.5,
    referenceThreadLength: 24
  }
};
var length4 = z16.union([
  z16.number(),
  z16.string().regex(/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:mm|cm|m|in|inch|mil|ft|feet)?$/i).transform((value) => value.toLowerCase())
]).pipe(modelLengthSchema).refine((value) => value > 0, "Length must be positive");
var buttonScrewMetricSizeSchema = z16.enum(["M3", "M4", "M5", "M6"]);
var shape9 = {
  iso73801: z16.literal(true).default(true),
  metricSize: buttonScrewMetricSizeSchema,
  /** Under-head length; this family supports short fully threaded screws only. */
  length: length4,
  hexSocket: z16.literal(true).default(true),
  fullThread: z16.literal(true).default(true),
  threadPitch: length4.optional(),
  leftHanded: z16.literal(false).default(false),
  threadClass: z16.literal("6g").default("6g"),
  showThreads: z16.boolean().default(true)
};
function validate8(props, context) {
  const dimensions5 = buttonScrewDimensions[props.metricSize];
  if (props.threadPitch !== void 0 && Math.abs(props.threadPitch - dimensions5.threadPitch) > 1e-9)
    context.addIssue({
      code: "custom",
      path: ["threadPitch"],
      message: "ISO 7380-1 requires the tabulated coarse pitch"
    });
  if (props.length > dimensions5.referenceThreadLength)
    context.addIssue({
      code: "custom",
      path: ["length"],
      message: "This family supports only lengths at or below the reference full-thread length"
    });
  if (props.length < 2 * dimensions5.threadPitch)
    context.addIssue({
      code: "custom",
      path: ["length"],
      message: "Length must allow the fixed thread runout and tip chamfer"
    });
}
function normalize(props) {
  return {
    ...props,
    threadPitch: buttonScrewDimensions[props.metricSize].threadPitch
  };
}
var buttonScrewModelPropsSchema = z16.object(shape9).strict().superRefine(validate8).transform(normalize);
var buttonScrewModelDefinitionSchema = z16.object({ fn: z16.literal("buttonscrew"), ...shape9 }).strict().superRefine(validate8).transform(normalize);
function getButtonScrewDimensions(input) {
  const props = buttonScrewModelPropsSchema.parse(input);
  const dims = buttonScrewDimensions[props.metricSize];
  const dr = dims.crownFlatDiameter / 2 - dims.headDiameter / 2;
  const dz = dims.headHeight;
  const chord = Math.hypot(dr, dz);
  const offset = Math.sqrt(dims.crownRadius ** 2 - chord ** 2 / 4);
  return {
    ...dims,
    length: props.length,
    overallLength: props.length + dims.headHeight,
    crownArcCenterR: (dims.headDiameter + dims.crownFlatDiameter) / 4 - offset * dz / chord,
    crownArcCenterZ: dz / 2 + offset * dr / chord,
    threadMinorDiameter: dims.diameter - 5 * Math.sqrt(3) / 8 * dims.threadPitch,
    threadPitchDiameter: dims.diameter - 3 * Math.sqrt(3) / 8 * dims.threadPitch,
    threadRunoutLength: dims.threadPitch,
    tipChamfer: dims.threadPitch / 2,
    bearingZ: 0,
    tipZ: -props.length,
    topZ: dims.headHeight
  };
}

// src/models/buttonscrew/parse-model-string.ts
function parseButtonScrewModelParams(raw) {
  const tokens = splitModelStringTokens(raw.string);
  if (raw.fn !== "buttonscrew" || tokens[0]?.toLowerCase() !== "buttonscrew")
    throw new Error("Expected buttonscrew without an inline argument");
  const props = { fn: "buttonscrew" };
  const lengths25 = {
    l: "length",
    length: "length",
    threadpitch: "threadPitch"
  };
  const selectors5 = {
    threadclass: "threadClass"
  };
  const booleanFlags4 = {
    hexsocket: { property: "hexSocket", value: true },
    fullthread: { property: "fullThread", value: true },
    righthanded: { property: "leftHanded", value: false },
    lefthanded: { property: "leftHanded", value: true }
  };
  for (const token of tokens.slice(1)) {
    if (token.toLowerCase() === "iso7380-1") {
      if ("iso73801" in props)
        throw new Error('Duplicate button screw property "iso73801"');
      props.iso73801 = true;
      continue;
    }
    const match = token.match(/^([a-z]+)(.*)$/i);
    if (!match) throw new Error(`Invalid button screw token "${token}"`);
    const name = match[1].toLowerCase();
    const value = match[2];
    let property;
    let parsed = value;
    if (Object.hasOwn(booleanFlags4, name)) {
      if (value) throw new Error(`Flag "${name}" does not accept a value`);
      property = booleanFlags4[name].property;
      parsed = booleanFlags4[name].value;
    } else if (name === "m") {
      property = "metricSize";
      parsed = `M${value}`;
    } else if (Object.hasOwn(lengths25, name))
      property = lengths25[name];
    else if (Object.hasOwn(selectors5, name)) {
      property = selectors5[name];
      if (!/^\([^()]+\)$/.test(value))
        throw new Error(`Expected a parenthesized ${name}`);
      parsed = value.slice(1, -1).toLowerCase();
    } else if (name === "threads" || name === "nothreads") {
      if (value) throw new Error("Thread visibility flags cannot have a value");
      property = "showThreads";
      parsed = name === "threads";
    } else throw new Error(`Unknown button screw token "${token}"`);
    if (property in props)
      throw new Error(`Duplicate button screw property "${property}"`);
    props[property] = parsed;
  }
  return buttonScrewModelDefinitionSchema.parse(props);
}

// src/models/buttonscrew/register.ts
var model13 = defineModel({
  name: "buttonscrew",
  schema: buttonScrewModelDefinitionSchema,
  parse: parseButtonScrewModelParams
});
function register13(registry2) {
  registry2.register(model13);
}

// src/models/cablegrommet/schema.ts
import { z as z17 } from "zod";
var length5 = z17.union([
  z17.number(),
  z17.string().regex(
    /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:mm|cm|m|in|inch|mil|ft|feet)?$/i,
    "Expected a complete numeric length with an optional unit"
  )
]).pipe(positiveModelLengthSchema);
var shape10 = {
  panelHoleDiameter: length5,
  innerDiameter: length5,
  outerDiameter: length5,
  height: length5,
  grooveWidth: length5,
  /** Radial recess from the flange outside diameter. */
  grooveDepth: length5,
  symmetricRing: z17.literal(true).default(true)
};
function validate9(props, context) {
  if (props.innerDiameter >= props.panelHoleDiameter || props.panelHoleDiameter >= props.outerDiameter)
    context.addIssue({
      code: "custom",
      path: ["panelHoleDiameter"],
      message: "Diameters must satisfy ID < panel hole < OD"
    });
  if (props.grooveWidth >= props.height)
    context.addIssue({
      code: "custom",
      path: ["grooveWidth"],
      message: "Groove width must leave two positive-thickness flanges"
    });
  const rootDiameter = props.outerDiameter - 2 * props.grooveDepth;
  const tolerance = 1e-9 * props.outerDiameter;
  if (!Number.isFinite(rootDiameter) || Math.abs(rootDiameter - props.panelHoleDiameter) > tolerance)
    context.addIssue({
      code: "custom",
      path: ["grooveDepth"],
      message: "Panel hole must equal OD minus twice the radial groove depth"
    });
  if ((rootDiameter - props.innerDiameter) / 2 <= 0 || (props.height - props.grooveWidth) / 2 <= 0)
    context.addIssue({
      code: "custom",
      message: "Derived root wall and flange thicknesses must be positive"
    });
}
var cableGrommetModelPropsSchema = z17.object(shape10).strict().superRefine(validate9);
var cableGrommetModelDefinitionSchema = z17.object({ fn: z17.literal("cablegrommet"), ...shape10 }).strict().superRefine(validate9);
function getCableGrommetDimensions(input) {
  const props = cableGrommetModelPropsSchema.parse(input);
  const grooveRootDiameter = props.outerDiameter - 2 * props.grooveDepth;
  return {
    grooveRootDiameter,
    flangeThickness: (props.height - props.grooveWidth) / 2,
    minimumWallThickness: (grooveRootDiameter - props.innerDiameter) / 2,
    grooveStartZ: -props.grooveWidth / 2,
    grooveEndZ: props.grooveWidth / 2
  };
}

// src/models/cablegrommet/parse-model-string.ts
var lengths9 = {
  panelhole: "panelHoleDiameter",
  panelholediameter: "panelHoleDiameter",
  id: "innerDiameter",
  innerdiameter: "innerDiameter",
  od: "outerDiameter",
  outerdiameter: "outerDiameter",
  h: "height",
  height: "height",
  groovew: "grooveWidth",
  groovewidth: "grooveWidth",
  grooved: "grooveDepth",
  groovedepth: "grooveDepth"
};
function parseCableGrommetModelParams(raw) {
  const tokens = splitModelStringTokens(raw.string);
  if (raw.fn !== "cablegrommet" || !/^cablegrommet$/i.test(tokens[0]))
    throw new Error("Expected cablegrommet without an inline value");
  const props = { fn: "cablegrommet" };
  for (const token of tokens.slice(1)) {
    const match = token.match(/^([a-z]+)(.*)$/i);
    const name = match?.[1]?.toLowerCase();
    const value = match?.[2];
    if (!name) throw new Error(`Invalid grommet token "${token}"`);
    let property;
    let parsed = value;
    if (name in lengths9) property = lengths9[name];
    else if (name === "symmetricring") {
      property = "symmetricRing";
      if (value !== "") throw new Error("symmetricring is a value-free flag");
      parsed = true;
    } else throw new Error(`Unknown grommet token "${token}"`);
    if (property in props)
      throw new Error(`Grommet property "${property}" is set more than once`);
    props[property] = parsed;
  }
  return cableGrommetModelDefinitionSchema.parse(props);
}

// src/models/cablegrommet/register.ts
var model14 = defineModel({
  name: "cablegrommet",
  schema: cableGrommetModelDefinitionSchema,
  parse: parseCableGrommetModelParams
});
function register14(registry2) {
  registry2.register(model14);
}

// src/models/channelbar/schema.ts
import { z as z18 } from "zod";
var length6 = z18.union([
  z18.number(),
  z18.string().regex(/^[+]?(?:\d+(?:\.\d*)?|\.\d+)(?:mm|cm|m|in|inch|mil|ft|feet)?$/i).transform((value) => value.toLowerCase())
]).pipe(modelLengthSchema);
var positiveLength3 = length6.refine(
  (value) => value > 0,
  "Length must be positive"
);
var nonnegativeLength2 = length6.refine(
  (value) => value >= 0,
  "Length cannot be negative"
);
var shape11 = {
  width: positiveLength3,
  height: positiveLength3,
  webThickness: positiveLength3,
  flangeThickness: positiveLength3,
  length: positiveLength3,
  innerRadius: nonnegativeLength2.default(0),
  tipRadius: nonnegativeLength2.default(0)
};
function validate10(p, context) {
  if (2 * p.flangeThickness >= p.width)
    context.addIssue({
      code: "custom",
      message: "Invalid channelbar dimensions: constraint 1"
    });
  if (p.webThickness >= p.height)
    context.addIssue({
      code: "custom",
      message: "Invalid channelbar dimensions: constraint 2"
    });
  if (2 * p.innerRadius >= p.width - 2 * p.flangeThickness)
    context.addIssue({
      code: "custom",
      message: "Invalid channelbar dimensions: constraint 3"
    });
  if (p.innerRadius + p.tipRadius >= p.height - p.webThickness)
    context.addIssue({
      code: "custom",
      message: "Invalid channelbar dimensions: constraint 4"
    });
  if (2 * p.tipRadius >= p.flangeThickness)
    context.addIssue({
      code: "custom",
      message: "Invalid channelbar dimensions: constraint 5"
    });
}
var channelBarModelPropsSchema = z18.object(shape11).strict().superRefine(validate10);
var channelBarModelDefinitionSchema = z18.object({ fn: z18.literal("channelbar"), ...shape11 }).strict().superRefine(validate10);
function getChannelBarDimensions(input) {
  const p = channelBarModelPropsSchema.parse(input);
  return {
    ...p,
    size: [p.width, p.height, p.length],
    bottomZ: 0,
    topZ: p.length
  };
}

// src/models/channelbar/parse-model-string.ts
var aliases3 = {
  w: "width",
  h: "height",
  web: "webThickness",
  flange: "flangeThickness",
  l: "length",
  innerr: "innerRadius",
  tipr: "tipRadius",
  width: "width",
  height: "height",
  webthickness: "webThickness",
  flangethickness: "flangeThickness",
  length: "length",
  innerradius: "innerRadius",
  tipradius: "tipRadius"
};
function parseChannelBarModelParams(raw) {
  const [name, ...tokens] = splitModelStringTokens(raw.string);
  if (raw.fn !== "channelbar" || name?.toLowerCase() !== "channelbar")
    throw new Error("Expected channelbar without inline values");
  const props = { fn: "channelbar" };
  for (const token of tokens) {
    const match = token.match(/^([a-z]+)(.*)$/i);
    const key = match?.[1]?.toLowerCase();
    const value = match?.[2];
    if (!key || !Object.hasOwn(aliases3, key) || !value)
      throw new Error(`Unknown or malformed channelbar token "${token}"`);
    const property = aliases3[key];
    if (Object.hasOwn(props, property))
      throw new Error(`Duplicate channelbar property "${property}"`);
    props[property] = value;
  }
  return channelBarModelDefinitionSchema.parse(props);
}

// src/models/channelbar/register.ts
var model15 = defineModel({
  name: "channelbar",
  schema: channelBarModelDefinitionSchema,
  parse: parseChannelBarModelParams
});
function register15(registry2) {
  registry2.register(model15);
}

// src/models/clampingshaftcollar/schema.ts
import { z as z19 } from "zod";
var length7 = z19.union([
  z19.number().finite(),
  z19.string().regex(
    /^[+]?(?:\d+(?:\.\d*)?|\.\d+)(?:mm|cm|m|in|inch|mil|ft|feet)?$/i,
    "Expected a complete length with a supported unit"
  ).transform((value) => value.toLowerCase())
]).pipe(modelLengthSchema);
var positive3 = length7.refine((value) => value > 0, "Length must be positive");
var nonnegative2 = length7.refine(
  (value) => value >= 0,
  "Length cannot be negative"
);
var shape12 = {
  boreDiameter: positive3,
  outerDiameter: positive3,
  width: positive3,
  screwZ: positive3.optional(),
  splitWidth: positive3,
  clampX: positive3.optional(),
  clearanceHoleDiameter: positive3.optional(),
  singleClamp: z19.literal(true).default(true),
  metricSize: metricBoltSizeSchema,
  threadPitch: positive3.optional(),
  leftHanded: z19.boolean().default(false),
  threadClass: z19.literal("6H").default("6H"),
  chamfer: nonnegative2.default(0)
};
function resolve3(props) {
  const threadDiameter = hexSocketBoltDimensions[props.metricSize].diameter;
  const threadPitch = props.threadPitch ?? hexSocketBoltDimensions[props.metricSize].threadPitch;
  return {
    ...props,
    threadPitch,
    screwZ: props.screwZ ?? props.width / 2,
    clampX: props.clampX ?? (props.outerDiameter + props.boreDiameter) / 4,
    clearanceHoleDiameter: props.clearanceHoleDiameter ?? threadDiameter + 0.5
  };
}
function validate11(props, context) {
  const p = resolve3(props);
  const issue = (message) => context.addIssue({ code: "custom", message });
  const diameter = hexSocketBoltDimensions[p.metricSize].diameter;
  if (!Number.isFinite(p.outerDiameter ** 2))
    issue("Derived dimensions must be finite");
  const wall = (p.outerDiameter - p.boreDiameter) / 2;
  if (wall <= 0) issue("Outer diameter must exceed the bore diameter");
  if (p.threadPitch >= diameter)
    issue("Thread pitch must be smaller than its nominal diameter");
  if (p.splitWidth >= p.boreDiameter)
    issue("Split width must be smaller than the shaft bore");
  if (p.clearanceHoleDiameter <= diameter)
    issue("Clearance hole diameter must exceed the thread diameter");
  const radius = p.clearanceHoleDiameter / 2;
  if (p.clampX - radius <= p.boreDiameter / 2 || p.clampX + radius >= p.outerDiameter / 2)
    issue(
      "Clamp hole must fit within the radial wall without intersecting the shaft bore"
    );
  if (p.screwZ - radius <= p.chamfer || p.screwZ + radius >= p.width - p.chamfer)
    issue("Clamp hole must clear both end faces and chamfers");
  if (p.chamfer >= wall / 2 || p.chamfer >= p.width / 2)
    issue("Chamfer must leave material between the bore and exterior");
  const outerRadius = p.outerDiameter / 2;
  if (p.clampX + radius < outerRadius && p.splitWidth / 2 >= Math.sqrt(outerRadius ** 2 - (p.clampX + radius) ** 2))
    issue("Split must leave material around both sides of the clamping bore");
}
var clampingShaftCollarModelPropsSchema = z19.object(shape12).strict().superRefine(validate11).transform(resolve3);
var clampingShaftCollarModelDefinitionSchema = z19.object({ fn: z19.literal("clampingshaftcollar"), ...shape12 }).strict().superRefine(validate11).transform((props) => ({ fn: props.fn, ...resolve3(props) }));
function getClampingShaftCollarDimensions(input) {
  const p = clampingShaftCollarModelPropsSchema.parse(input);
  const threadDiameter = hexSocketBoltDimensions[p.metricSize].diameter;
  const radius = p.outerDiameter / 2;
  const clearanceExtent = Math.sqrt(
    radius ** 2 - (p.clampX - p.clearanceHoleDiameter / 2) ** 2
  );
  const threadedExtent = Math.sqrt(
    radius ** 2 - (p.clampX - threadDiameter / 2) ** 2
  );
  return {
    threadDiameter,
    split: {
      xMin: 0,
      xMax: radius,
      yMin: -p.splitWidth / 2,
      yMax: p.splitWidth / 2,
      zMin: 0,
      zMax: p.width
    },
    clearanceHole: {
      start: [p.clampX, -clearanceExtent, p.screwZ],
      direction: [0, 1, 0],
      diameter: p.clearanceHoleDiameter,
      depth: clearanceExtent - p.splitWidth / 2
    },
    threadedHole: {
      start: [p.clampX, p.splitWidth / 2, p.screwZ],
      direction: [0, 1, 0],
      diameter: threadDiameter,
      depth: threadedExtent - p.splitWidth / 2,
      threadPitch: p.threadPitch,
      leftHanded: p.leftHanded,
      threadGender: "female",
      threadClass: p.threadClass
    }
  };
}

// src/models/clampingshaftcollar/parse-model-string.ts
var tokenProperties = {
  bore: "boreDiameter",
  od: "outerDiameter",
  m: "metricSize",
  threadpitch: "threadPitch",
  threadclass: "threadClass",
  chamfer: "chamfer",
  w: "width",
  width: "width",
  screwz: "screwZ",
  split: "splitWidth",
  clampx: "clampX",
  clearance: "clearanceHoleDiameter"
};
function parseClampingShaftCollarModelParams(raw) {
  const tokens = splitModelStringTokens(raw.string);
  if (raw.fn !== "clampingshaftcollar" || tokens[0]?.toLowerCase() !== "clampingshaftcollar")
    throw new Error("Expected an unadorned clampingshaftcollar function");
  const props = {};
  for (const token of tokens.slice(1)) {
    const match = token.match(/^([a-z]+)(.*)$/i);
    const name = match?.[1]?.toLowerCase() ?? "";
    const value = match?.[2] ?? "";
    if (["singleclamp", "lefthanded", "righthanded"].includes(name)) {
      if (value) throw new Error(`Flag "${name}" does not take a value`);
      const property2 = name === "singleclamp" ? "singleClamp" : "leftHanded";
      if (property2 in props)
        throw new Error(
          `Duplicate or conflicting clampingshaftcollar flag "${property2}"`
        );
      props[property2] = name !== "righthanded";
      continue;
    }
    const property = tokenProperties[name];
    if (!property)
      throw new Error(`Unknown clampingshaftcollar token "${token}"`);
    if (property in props)
      throw new Error(`Duplicate clampingshaftcollar property "${property}"`);
    if (!value) throw new Error(`Token "${name}" requires a value`);
    if (property === "threadClass") {
      const argument = value.match(/^\(([^()]+)\)$/);
      if (!argument)
        throw new Error(`Token "${name}" requires one parenthesized argument`);
      props[property] = argument[1].toUpperCase();
    } else if (property === "metricSize") {
      if (!/^\d+(?:\.\d+)?$/.test(value))
        throw new Error("m requires a unitless metric designation");
      props[property] = `M${value}`;
    } else {
      props[property] = value;
    }
  }
  return clampingShaftCollarModelDefinitionSchema.parse({
    fn: "clampingshaftcollar",
    ...props
  });
}

// src/models/clampingshaftcollar/register.ts
var model16 = defineModel({
  name: "clampingshaftcollar",
  schema: clampingShaftCollarModelDefinitionSchema,
  parse: parseClampingShaftCollarModelParams
});
function register16(registry2) {
  registry2.register(model16);
}

// src/models/compressionspring/schema.ts
import { z as z20 } from "zod";
var length8 = z20.union([
  z20.number(),
  z20.string().regex(/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:mm|cm|m|in|inch|mil|ft|feet)?$/i).transform((value) => value.toLowerCase())
]).pipe(modelLengthSchema).refine((value) => value > 0, "Length must be positive");
var turnCount = z20.number().int().min(1).max(Number.MAX_SAFE_INTEGER);
var shape13 = {
  custom: z20.literal(true).default(true),
  outerDiameter: length8,
  wireDiameter: length8,
  freeLength: length8,
  totalTurns: turnCount.min(3),
  /** Closed-ground ends have exactly one inactive turn at each end. */
  activeTurns: turnCount.optional(),
  closedGround: z20.literal(true).default(true),
  leftHanded: z20.boolean().default(false),
  free: z20.literal(true).default(true)
};
function validate12(props, context) {
  if (props.outerDiameter <= 2 * props.wireDiameter)
    context.addIssue({
      code: "custom",
      path: ["outerDiameter"],
      message: "Outer diameter must exceed twice the wire diameter to leave a positive bore"
    });
  if (props.activeTurns !== void 0 && props.activeTurns !== props.totalTurns - 2)
    context.addIssue({
      code: "custom",
      path: ["activeTurns"],
      message: "Closed-ground ends require totalTurns = activeTurns + 2"
    });
  const solidHeight = props.totalTurns * props.wireDiameter;
  if (!Number.isFinite(solidHeight) || props.freeLength <= solidHeight)
    context.addIssue({
      code: "custom",
      path: ["freeLength"],
      message: "Free length must exceed the finite solid height totalTurns * wireDiameter"
    });
}
function normalize2(props) {
  return { ...props, activeTurns: props.activeTurns ?? props.totalTurns - 2 };
}
var compressionSpringModelPropsSchema = z20.object(shape13).strict().superRefine(validate12).transform(normalize2);
var compressionSpringModelDefinitionSchema = z20.object({ fn: z20.literal("compressionspring"), ...shape13 }).strict().superRefine(validate12).transform(normalize2);
function getCompressionSpringDimensions(input) {
  const props = compressionSpringModelPropsSchema.parse(input);
  return {
    outerDiameter: props.outerDiameter,
    wireDiameter: props.wireDiameter,
    insideDiameter: props.outerDiameter - 2 * props.wireDiameter,
    meanDiameter: props.outerDiameter - props.wireDiameter,
    freeLength: props.freeLength,
    totalTurns: props.totalTurns,
    activeTurns: props.activeTurns,
    endTurns: 1,
    endPitch: props.wireDiameter,
    activePitch: (props.freeLength - 2 * props.wireDiameter) / props.activeTurns,
    solidHeight: props.totalTurns * props.wireDiameter,
    availableTravel: props.freeLength - props.totalTurns * props.wireDiameter,
    lowerBearingZ: 0,
    upperBearingZ: props.freeLength
  };
}
function getCompressionSpringCenterlinePoint(input, turn) {
  const props = compressionSpringModelPropsSchema.parse(input);
  if (!Number.isFinite(turn) || turn < 0 || turn > props.totalTurns)
    throw new Error("Turn coordinate must be finite and within [0,totalTurns]");
  const radius = (props.outerDiameter - props.wireDiameter) / 2;
  const pitch = (props.freeLength - 2 * props.wireDiameter) / props.activeTurns;
  const phase = (props.leftHanded ? -1 : 1) * 2 * Math.PI * (turn % 1);
  const z59 = turn <= 1 ? props.wireDiameter * turn : turn >= props.totalTurns - 1 ? props.freeLength - props.wireDiameter * (props.totalTurns - turn) : props.wireDiameter + pitch * (turn - 1);
  return { x: radius * Math.cos(phase), y: radius * Math.sin(phase), z: z59 };
}

// src/models/compressionspring/parse-model-string.ts
function parseCompressionSpringModelParams(raw) {
  const tokens = splitModelStringTokens(raw.string);
  if (raw.fn !== "compressionspring" || tokens[0]?.toLowerCase() !== "compressionspring")
    throw new Error("Expected compressionspring without an inline argument");
  const props = { fn: "compressionspring" };
  const lengths25 = {
    od: "outerDiameter",
    wire: "wireDiameter",
    l: "freeLength",
    length: "freeLength",
    freelength: "freeLength"
  };
  const flags11 = {
    custom: "custom",
    closedground: "closedGround",
    free: "free",
    lefthanded: "leftHanded",
    righthanded: "leftHanded"
  };
  for (const token of tokens.slice(1)) {
    const match = token.match(/^([a-z]+)(.*)$/i);
    if (!match) throw new Error(`Invalid compression spring token "${token}"`);
    const name = match[1].toLowerCase();
    const value = match[2];
    let property;
    let parsed = value;
    if (name in lengths25) property = lengths25[name];
    else if (name === "turns" || name === "active") {
      property = name === "turns" ? "totalTurns" : "activeTurns";
      if (!/^\d+$/.test(value))
        throw new Error(`${name} requires a unitless integer`);
      parsed = Number(value);
    } else if (Object.hasOwn(flags11, name)) {
      if (value) throw new Error(`Flag "${name}" does not take a value`);
      property = flags11[name];
      parsed = name !== "righthanded";
    } else throw new Error(`Unknown compression spring token "${token}"`);
    if (property in props)
      throw new Error(`Duplicate compression spring property "${property}"`);
    props[property] = parsed;
  }
  return compressionSpringModelDefinitionSchema.parse(props);
}

// src/models/compressionspring/register.ts
var model17 = defineModel({
  name: "compressionspring",
  schema: compressionSpringModelDefinitionSchema,
  parse: parseCompressionSpringModelParams
});
function register17(registry2) {
  registry2.register(model17);
}

// src/models/dowelpin/schema.ts
import { z as z21 } from "zod";
var length9 = z21.union([
  z21.number(),
  z21.string().regex(/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:mm|cm|m|in|inch|mil|ft|feet)?$/i).transform((value) => value.toLowerCase())
]).pipe(modelLengthSchema).refine((value) => value > 0, "Length must be positive");
var dowelPinEndLeadLengths = {
  "1": 0.2,
  "1.5": 0.3,
  "2": 0.35,
  "2.5": 0.4,
  "3": 0.5,
  "4": 0.63,
  "5": 0.8,
  "6": 1.2,
  "8": 1.6,
  "10": 2,
  "12": 2.5,
  "16": 3,
  "20": 3.5
};
var dowelPinNominalLengths = [
  3,
  4,
  5,
  6,
  8,
  10,
  12,
  14,
  16,
  20,
  22,
  24,
  26,
  28,
  30,
  32,
  35,
  40,
  45,
  50,
  55,
  60,
  65,
  70,
  75,
  80,
  85,
  90,
  95,
  100
];
var diameterValues = Object.keys(dowelPinEndLeadLengths).map(Number);
var near = (a, b) => Math.abs(a - b) <= 1e-9;
function selectedDiameter(diameter) {
  return diameterValues.find((value) => near(value, diameter));
}
var shape14 = {
  /** The pinned ISO contract is the default and cannot be disabled. */
  iso8734: z21.literal(true).default(true),
  diameter: length9,
  /** Overall distance between the two flat end planes, including leads. */
  length: length9,
  endLeadLength: length9.optional(),
  endLeadAngle: z21.number().finite().positive().optional()
};
function validate13(props, context) {
  const issue = (path, message) => context.addIssue({ code: "custom", path: [path], message });
  const diameter = selectedDiameter(props.diameter);
  if (diameter === void 0) {
    issue("diameter", "Diameter must be a supported ISO 8734 nominal value");
    return;
  }
  const c = dowelPinEndLeadLengths[String(diameter)];
  if (!dowelPinNominalLengths.some((value) => near(value, props.length)))
    issue(
      "length",
      "Length must be a tabulated nominal value from 3 through 100 mm"
    );
  if (props.length <= 2 * c)
    issue("length", "Length must separate the two fixed end leads");
  if (props.endLeadLength !== void 0 && !near(props.endLeadLength, c))
    issue(
      "endLeadLength",
      "End lead contradicts the selected ISO 8734 diameter"
    );
  if (props.endLeadAngle !== void 0 && !near(props.endLeadAngle, 15))
    issue(
      "endLeadAngle",
      "The visual ISO 8734 end lead uses the fixed approximate 15-degree angle"
    );
}
function resolve4(props) {
  const diameter = selectedDiameter(props.diameter);
  return {
    ...props,
    diameter,
    length: dowelPinNominalLengths.find((value) => near(value, props.length)),
    endLeadLength: dowelPinEndLeadLengths[String(diameter)],
    endLeadAngle: 15
  };
}
var dowelPinModelPropsSchema = z21.object(shape14).strict().superRefine(validate13).transform(resolve4);
var dowelPinModelDefinitionSchema = z21.object({ fn: z21.literal("dowelpin"), ...shape14 }).strict().superRefine(validate13).transform(resolve4);
function getDowelPinDimensions(input) {
  const props = dowelPinModelPropsSchema.parse(input);
  return {
    ...props,
    endDiameter: props.diameter - 2 * props.endLeadLength * Math.tan(props.endLeadAngle * Math.PI / 180),
    bearingZ: 0,
    topZ: props.length
  };
}

// src/models/dowelpin/parse-model-string.ts
var lengths10 = {
  d: "diameter",
  diameter: "diameter",
  l: "length",
  length: "length",
  c: "endLeadLength",
  endleadlength: "endLeadLength"
};
function parseDowelPinModelParams(raw) {
  const tokens = splitModelStringTokens(raw.string);
  if (raw.fn !== "dowelpin" || tokens[0]?.toLowerCase() !== "dowelpin")
    throw new Error("Expected dowelpin without an inline argument");
  const props = { fn: "dowelpin" };
  for (const token of tokens.slice(1)) {
    if (token.toLowerCase() === "iso8734") {
      if (Object.hasOwn(props, "iso8734"))
        throw new Error('Duplicate dowel pin property "iso8734"');
      props.iso8734 = true;
      continue;
    }
    const match = token.match(/^([a-z]+)(.*)$/i);
    if (!match) throw new Error(`Invalid dowel pin token "${token}"`);
    const name = match[1].toLowerCase(), value = match[2];
    let property, parsed = value;
    if (Object.hasOwn(lengths10, name))
      property = lengths10[name];
    else if (name === "endleadangle") {
      property = "endLeadAngle";
      if (!/^\d+(?:\.\d+)?$/.test(value))
        throw new Error("End lead angle must be a unitless number");
      parsed = Number(value);
    } else throw new Error(`Unknown dowel pin token "${token}"`);
    if (Object.hasOwn(props, property))
      throw new Error(`Duplicate dowel pin property "${property}"`);
    props[property] = parsed;
  }
  return dowelPinModelDefinitionSchema.parse(props);
}

// src/models/dowelpin/register.ts
var model18 = defineModel({
  name: "dowelpin",
  schema: dowelPinModelDefinitionSchema,
  parse: parseDowelPinModelParams
});
function register18(registry2) {
  registry2.register(model18);
}

// src/models/femalestandoff/schema.ts
import { z as z22 } from "zod";
var femaleStandoffMetricDimensions = {
  M2: { diameter: 2, threadPitch: 0.4, acrossFlats: 4 },
  "M2.5": { diameter: 2.5, threadPitch: 0.45, acrossFlats: 5 },
  M3: { diameter: 3, threadPitch: 0.5, acrossFlats: 5.5 },
  M4: { diameter: 4, threadPitch: 0.7, acrossFlats: 7 },
  M5: { diameter: 5, threadPitch: 0.8, acrossFlats: 8 },
  M6: { diameter: 6, threadPitch: 1, acrossFlats: 10 },
  M8: { diameter: 8, threadPitch: 1.25, acrossFlats: 13 },
  M10: { diameter: 10, threadPitch: 1.5, acrossFlats: 17 },
  M12: { diameter: 12, threadPitch: 1.75, acrossFlats: 19 }
};
var length10 = z22.union([
  z22.number(),
  z22.string().regex(/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:mm|cm|m|in|inch|mil|ft|feet)?$/i).transform((value) => value.toLowerCase())
]).pipe(modelLengthSchema);
var positiveLength4 = length10.refine(
  (value) => value > 0,
  "Length must be positive"
);
var shape15 = {
  metricSize: z22.enum(["M2", "M2.5", "M3", "M4", "M5", "M6", "M8", "M10", "M12"]).default("M3"),
  acrossFlats: positiveLength4.optional(),
  /** End-plane distance of the body; lower mounting face is Z=0. */
  length: positiveLength4.default(10),
  threadPitch: positiveLength4.optional(),
  hex: z22.literal(true).default(true),
  threadedThrough: z22.literal(true).default(true),
  leftHand: z22.boolean().default(false),
  showThreads: z22.boolean().default(true),
  /** Axial/radial 45-degree setback of the outer hex edges at both ends. */
  endChamfer: length10.refine((value) => value >= 0).optional()
};
function normalize3(props) {
  const defaults = femaleStandoffMetricDimensions[props.metricSize];
  const acrossFlats = props.acrossFlats ?? defaults.acrossFlats;
  const threadPitch = props.threadPitch ?? defaults.threadPitch;
  const endChamfer = props.endChamfer ?? Math.min(
    0.2,
    props.length / 4,
    (acrossFlats - defaults.diameter * 1.08) / 8
  );
  return { ...props, acrossFlats, threadPitch, endChamfer };
}
function validate14(props, context) {
  const resolved = normalize3(props);
  const diameter = femaleStandoffMetricDimensions[props.metricSize].diameter;
  const minor = diameter - 5 * Math.sqrt(3) / 8 * resolved.threadPitch;
  const issue = (path, message) => context.addIssue({ code: "custom", path: [path], message });
  if (resolved.threadPitch > diameter / 3)
    issue(
      "threadPitch",
      "Thread pitch must not exceed one third of the major diameter"
    );
  if (resolved.acrossFlats - 2 * resolved.endChamfer <= diameter * 1.08)
    issue("acrossFlats", "The hex end face must surround the thread mouth");
  if (resolved.endChamfer < 0 || resolved.endChamfer >= props.length / 2)
    issue("endChamfer", "End chamfers must leave positive straight body length");
  if ((diameter * 1.08 - minor) / 2 >= props.length / 2)
    issue(
      "length",
      "Length must leave positive thread length between the bore chamfers"
    );
}
var femaleStandoffModelPropsSchema = z22.object(shape15).strict().superRefine(validate14).transform(normalize3);
var femaleStandoffModelDefinitionSchema = z22.object({ fn: z22.literal("femalestandoff"), ...shape15 }).strict().superRefine(validate14).transform(normalize3);
function getFemaleStandoffDimensions(input) {
  const props = femaleStandoffModelPropsSchema.parse(input);
  const diameter = femaleStandoffMetricDimensions[props.metricSize].diameter;
  const boreMinorDiameter = diameter - 5 * Math.sqrt(3) / 8 * props.threadPitch;
  const mouthDiameter = diameter * 1.08;
  return {
    diameter,
    boreMinorDiameter,
    mouthDiameter,
    boreChamferDepth: (mouthDiameter - boreMinorDiameter) / 2,
    acrossFlats: props.acrossFlats,
    acrossCorners: 2 * props.acrossFlats / Math.sqrt(3),
    endAcrossFlats: props.acrossFlats - 2 * props.endChamfer,
    endChamfer: props.endChamfer,
    length: props.length,
    threadPitch: props.threadPitch,
    threadDepth: props.length,
    bearingZ: 0,
    topZ: props.length
  };
}

// src/models/femalestandoff/parse-model-string.ts
var lengths11 = {
  af: "acrossFlats",
  acrossflats: "acrossFlats",
  l: "length",
  length: "length",
  p: "threadPitch",
  threadpitch: "threadPitch",
  endchamfer: "endChamfer"
};
function parseFemaleStandoffModelParams(raw) {
  const tokens = splitModelStringTokens(raw.string);
  if (raw.fn !== "femalestandoff" || tokens[0]?.toLowerCase() !== "femalestandoff")
    throw new Error("Expected femalestandoff without an inline argument");
  const props = { fn: "femalestandoff" };
  for (const token of tokens.slice(1)) {
    const match = token.match(/^([a-z]+)(.*)$/i);
    if (!match) throw new Error(`Invalid female standoff token "${token}"`);
    const name = match[1].toLowerCase();
    const value = match[2];
    let property;
    let parsed = value;
    if (name === "m") {
      property = "metricSize";
      parsed = `M${value}`;
    } else if (Object.hasOwn(lengths11, name))
      property = lengths11[name];
    else if ([
      "hex",
      "threadedthrough",
      "lefthand",
      "righthand",
      "threads",
      "nothreads"
    ].includes(name)) {
      if (value) throw new Error("Female standoff flags cannot have values");
      if (name === "hex") {
        property = "hex";
        parsed = true;
      } else if (name === "threadedthrough") {
        property = "threadedThrough";
        parsed = true;
      } else if (name === "lefthand" || name === "righthand") {
        property = "leftHand";
        parsed = name === "lefthand";
      } else {
        property = "showThreads";
        parsed = name === "threads";
      }
    } else throw new Error(`Unknown female standoff token "${token}"`);
    if (Object.hasOwn(props, property))
      throw new Error(`Duplicate female standoff property "${property}"`);
    props[property] = parsed;
  }
  return femaleStandoffModelDefinitionSchema.parse(props);
}

// src/models/femalestandoff/register.ts
var model19 = defineModel({
  name: "femalestandoff",
  schema: femaleStandoffModelDefinitionSchema,
  parse: parseFemaleStandoffModelParams
});
function register19(registry2) {
  registry2.register(model19);
}

// src/models/flangebolt/schema.ts
import { z as z23 } from "zod";
var positiveLength5 = z23.union([
  z23.number(),
  z23.string().regex(/^(?:\d+(?:\.\d+)?|\.\d+)(?:mm|cm|m|in|inch)?$/i).transform((value) => value.toLowerCase())
]).pipe(modelLengthSchema).refine((value) => value > 0, "Length must be positive");
var flangeboltDimensions = {
  M5: {
    diameter: 5,
    threadPitch: 0.8,
    headAcrossFlats: 7,
    headHeight: 5.6,
    flangeDiameter: 11.4,
    flangeThickness: 1,
    underHeadRadius: 0.2,
    tipChamfer: 0.4,
    headChamferAngle: 30,
    headChamferDiameter: 7,
    headCornerDiameter: 8.082903768654761,
    flangeSlopeAngle: 22.5,
    threadRootDiameter: 4.018504542377636,
    threadPitchDiameter: 4.480384757729337
  },
  M6: {
    diameter: 6,
    threadPitch: 1,
    headAcrossFlats: 8,
    headHeight: 6.8,
    flangeDiameter: 13.6,
    flangeThickness: 1.1,
    underHeadRadius: 0.25,
    tipChamfer: 0.5,
    headChamferAngle: 30,
    headChamferDiameter: 8,
    headCornerDiameter: 9.237604307034013,
    flangeSlopeAngle: 22.5,
    threadRootDiameter: 4.773130677972045,
    threadPitchDiameter: 5.350480947161671
  },
  M8: {
    diameter: 8,
    threadPitch: 1.25,
    headAcrossFlats: 10,
    headHeight: 8.5,
    flangeDiameter: 17,
    flangeThickness: 1.2,
    underHeadRadius: 0.4,
    tipChamfer: 0.625,
    headChamferAngle: 30,
    headChamferDiameter: 10,
    headCornerDiameter: 11.547005383792516,
    flangeSlopeAngle: 22.5,
    threadRootDiameter: 6.466413347465057,
    threadPitchDiameter: 7.188101183952089
  },
  M10: {
    diameter: 10,
    threadPitch: 1.5,
    headAcrossFlats: 13,
    headHeight: 9.7,
    flangeDiameter: 20.8,
    flangeThickness: 1.5,
    underHeadRadius: 0.4,
    tipChamfer: 0.75,
    headChamferAngle: 30,
    headChamferDiameter: 13,
    headCornerDiameter: 15.01110699893027,
    flangeSlopeAngle: 22.5,
    threadRootDiameter: 8.159696016958067,
    threadPitchDiameter: 9.025721420742506
  }
};
var flangeboltMetricSizeSchema = z23.enum(["M5", "M6", "M8", "M10"]);
var shape16 = {
  iso4162: z23.literal(true).default(true),
  metricSize: flangeboltMetricSizeSchema,
  length: positiveLength5,
  fullThread: z23.literal(true).default(true),
  plainFace: z23.literal(true).default(true),
  leftHand: z23.boolean().default(false),
  showThreads: z23.boolean().default(true),
  diameter: positiveLength5.optional(),
  threadPitch: positiveLength5.optional(),
  headAcrossFlats: positiveLength5.optional(),
  headHeight: positiveLength5.optional(),
  flangeDiameter: positiveLength5.optional(),
  flangeThickness: positiveLength5.optional(),
  underHeadRadius: positiveLength5.optional(),
  tipChamfer: positiveLength5.optional(),
  headChamferAngle: z23.number().finite().positive().optional(),
  headChamferDiameter: positiveLength5.optional(),
  headCornerDiameter: positiveLength5.optional(),
  flangeSlopeAngle: z23.number().finite().positive().optional(),
  threadRootDiameter: positiveLength5.optional(),
  threadPitchDiameter: positiveLength5.optional()
};
var validate15 = (props, context) => {
  const dimensions5 = flangeboltDimensions[props.metricSize];
  for (const key of Object.keys(dimensions5)) {
    if (props[key] !== void 0 && Math.abs(props[key] - dimensions5[key]) > 1e-9)
      context.addIssue({
        code: "custom",
        path: [key],
        message: `Dimension ${key} contradicts ISO 4162:2012 ${props.metricSize}`
      });
  }
  if (props.length <= dimensions5.underHeadRadius + dimensions5.tipChamfer)
    context.addIssue({
      code: "custom",
      path: ["length"],
      message: "Length must leave material between fixed end features"
    });
};
var flangeboltModelPropsSchema = z23.object(shape16).strict().superRefine(validate15).transform((props) => ({
  ...props,
  ...flangeboltDimensions[props.metricSize]
}));
var flangeboltModelDefinitionSchema = z23.object({ fn: z23.literal("flangebolt"), ...shape16 }).strict().superRefine(validate15).transform((props) => ({
  ...props,
  ...flangeboltDimensions[props.metricSize]
}));

// src/models/flangebolt/parse-model-string.ts
var aliases4 = {
  m: "metricSize",
  metricsize: "metricSize",
  l: "length",
  length: "length",
  d: "diameter",
  af: "headAcrossFlats",
  diameter: "diameter",
  threadpitch: "threadPitch",
  headacrossflats: "headAcrossFlats",
  headheight: "headHeight",
  flangediameter: "flangeDiameter",
  flangethickness: "flangeThickness",
  underheadradius: "underHeadRadius",
  tipchamfer: "tipChamfer",
  headchamferangle: "headChamferAngle",
  headchamferdiameter: "headChamferDiameter",
  headcornerdiameter: "headCornerDiameter",
  flangeslopeangle: "flangeSlopeAngle",
  threadrootdiameter: "threadRootDiameter",
  threadpitchdiameter: "threadPitchDiameter"
};
var flags3 = {
  fullthread: "fullThread",
  plainface: "plainFace",
  lefthanded: "leftHand",
  righthanded: "leftHand",
  threads: "showThreads",
  nothreads: "showThreads"
};
function parseFlangeBoltModelParams(raw) {
  if (raw.fn !== "flangebolt") throw new Error("Expected flangebolt params");
  const [root, ...tokens] = splitModelStringTokens(raw.string);
  if (root?.toLowerCase() !== "flangebolt")
    throw new Error("The flangebolt function does not accept an inline value");
  const props = {};
  for (const token of tokens) {
    if (token.toLowerCase() === "iso4162") {
      if ("iso4162" in props)
        throw new Error("Property iso4162 is set more than once");
      props.iso4162 = true;
      continue;
    }
    const match = token.match(/^([a-z]+)(.*)$/i);
    const key = match?.[1]?.toLowerCase() ?? "";
    const value = match?.[2] ?? "";
    let property;
    let parsed;
    if (flags3[key]) {
      if (value) throw new Error(`Flag ${key} does not accept a value`);
      property = flags3[key];
      parsed = !["righthanded", "nothreads"].includes(key);
    } else {
      if (key === "standard" || key === "headstandard")
        throw new Error(
          "ISO 4162 is the default head/flange envelope; use the bare iso4162 flag or omit it. Full threading is an extension of ISO 4162"
        );
      property = aliases4[key] ?? "";
      if (!property || !value)
        throw new Error(`Unknown or missing flangebolt token ${token}`);
      if (property === "metricSize") {
        const size = key === "m" ? value : value.match(/^\((m\d+)\)$/i)?.[1]?.slice(1);
        if (!size || !/^\d+$/.test(size)) throw new Error("Invalid metric size");
        parsed = `M${size}`;
      } else {
        if (!/^(?:\d+(?:\.\d+)?|\.\d+)(?:mm|cm|m|in|inch)?$/i.test(value))
          throw new Error(`Invalid dimension token ${token}`);
        if (property.endsWith("Angle")) {
          if (!/^(?:\d+(?:\.\d+)?|\.\d+)$/.test(value))
            throw new Error("Angles require unitless degrees");
          parsed = Number(value);
        } else parsed = value;
      }
    }
    if (property in props)
      throw new Error(`Property ${property} is set more than once`);
    props[property] = parsed;
  }
  return flangeboltModelDefinitionSchema.parse({ fn: "flangebolt", ...props });
}

// src/models/flangebolt/register.ts
var model20 = defineModel({
  name: "flangebolt",
  schema: flangeboltModelDefinitionSchema,
  parse: parseFlangeBoltModelParams
});
function register20(registry2) {
  registry2.register(model20);
}

// src/models/flangedbushing/schema.ts
import { z as z24 } from "zod";
var positiveLength6 = z24.union([
  z24.number(),
  z24.string().regex(/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:mm|cm|m|in|inch|mil|ft|feet)?$/i).transform((value) => value.toLowerCase())
]).pipe(modelLengthSchema).refine((value) => value > 0);
var shape17 = {
  innerDiameter: positiveLength6,
  outerDiameter: positiveLength6,
  flangeDiameter: positiveLength6,
  /** Overall end-plane distance including the integral flange. */
  length: positiveLength6,
  flangeThickness: positiveLength6,
  plainClosed: z24.literal(true).default(true)
};
function validate16(props, context) {
  if (props.outerDiameter <= props.innerDiameter)
    context.addIssue({
      code: "custom",
      path: ["outerDiameter"],
      message: "Sleeve outside diameter must exceed the bore diameter"
    });
  if (props.flangeDiameter <= props.outerDiameter)
    context.addIssue({
      code: "custom",
      path: ["flangeDiameter"],
      message: "Flange diameter must exceed the sleeve outside diameter"
    });
  if (props.flangeThickness >= props.length)
    context.addIssue({
      code: "custom",
      path: ["flangeThickness"],
      message: "Flange thickness must leave a positive projecting sleeve length"
    });
}
var flangedBushingModelPropsSchema = z24.object(shape17).strict().superRefine(validate16);
var flangedBushingModelDefinitionSchema = z24.object({ fn: z24.literal("flangedbushing"), ...shape17 }).strict().superRefine(validate16);
function getFlangedBushingDimensions(input) {
  const props = flangedBushingModelPropsSchema.parse(input);
  return {
    innerDiameter: props.innerDiameter,
    outerDiameter: props.outerDiameter,
    flangeDiameter: props.flangeDiameter,
    length: props.length,
    flangeThickness: props.flangeThickness,
    sleeveLength: props.length - props.flangeThickness,
    wallThickness: (props.outerDiameter - props.innerDiameter) / 2,
    flangeProjection: (props.flangeDiameter - props.outerDiameter) / 2,
    shoulderZ: props.flangeThickness
  };
}

// src/models/flangedbushing/parse-model-string.ts
var lengths12 = {
  id: "innerDiameter",
  innerdiameter: "innerDiameter",
  od: "outerDiameter",
  outerdiameter: "outerDiameter",
  flangeod: "flangeDiameter",
  flangediameter: "flangeDiameter",
  l: "length",
  length: "length",
  flangethickness: "flangeThickness"
};
function parseFlangedBushingModelParams(raw) {
  const tokens = splitModelStringTokens(raw.string);
  if (raw.fn !== "flangedbushing" || tokens[0]?.toLowerCase() !== "flangedbushing")
    throw new Error("Expected flangedbushing without an inline value");
  const props = { fn: "flangedbushing" };
  for (const token of tokens.slice(1)) {
    const match = token.match(/^([a-z]+)(.*)$/i);
    if (!match) throw new Error(`Invalid flanged bushing token "${token}"`);
    const name = match[1].toLowerCase();
    const value = match[2];
    let property;
    let parsed;
    if (Object.hasOwn(lengths12, name)) {
      property = lengths12[name];
      parsed = value;
    } else if (name === "plainclosed") {
      property = "plainClosed";
      if (value !== "") throw new Error("plainclosed is a value-free flag");
      parsed = true;
    } else throw new Error(`Unknown flanged bushing token "${token}"`);
    if (Object.hasOwn(props, property))
      throw new Error(
        `Flanged bushing property "${property}" is set more than once`
      );
    props[property] = parsed;
  }
  return flangedBushingModelDefinitionSchema.parse(props);
}

// src/models/flangedbushing/register.ts
var model21 = defineModel({
  name: "flangedbushing",
  schema: flangedBushingModelDefinitionSchema,
  parse: parseFlangedBushingModelParams
});
function register21(registry2) {
  registry2.register(model21);
}

// src/models/flangenut/schema.ts
import { z as z25 } from "zod";
var flangeNutDimensions = {
  M5: {
    diameter: 5,
    threadPitch: 0.8,
    acrossFlats: 8,
    height: 5,
    flangeDiameter: 11.8,
    mouthDiameter: 5.75,
    minimumFlangeThickness: 1,
    minimumBearingDiameter: 9.8,
    minimumWrenchingHeight: 2.5
  },
  M6: {
    diameter: 6,
    threadPitch: 1,
    acrossFlats: 10,
    height: 6,
    flangeDiameter: 14.2,
    mouthDiameter: 6.75,
    minimumFlangeThickness: 1.1,
    minimumBearingDiameter: 12.2,
    minimumWrenchingHeight: 3.1
  },
  M8: {
    diameter: 8,
    threadPitch: 1.25,
    acrossFlats: 13,
    height: 8,
    flangeDiameter: 17.9,
    mouthDiameter: 8.75,
    minimumFlangeThickness: 1.2,
    minimumBearingDiameter: 15.8,
    minimumWrenchingHeight: 4.6
  },
  M10: {
    diameter: 10,
    threadPitch: 1.5,
    acrossFlats: 15,
    height: 10,
    flangeDiameter: 21.8,
    mouthDiameter: 10.8,
    minimumFlangeThickness: 1.5,
    minimumBearingDiameter: 19.6,
    minimumWrenchingHeight: 5.6
  },
  M12: {
    diameter: 12,
    threadPitch: 1.75,
    acrossFlats: 18,
    height: 12,
    flangeDiameter: 26,
    mouthDiameter: 13,
    minimumFlangeThickness: 1.8,
    minimumBearingDiameter: 23.8,
    minimumWrenchingHeight: 6.8
  },
  M14: {
    diameter: 14,
    threadPitch: 2,
    acrossFlats: 21,
    height: 14,
    flangeDiameter: 29.9,
    mouthDiameter: 15.1,
    minimumFlangeThickness: 2.1,
    minimumBearingDiameter: 27.6,
    minimumWrenchingHeight: 7.7
  },
  M16: {
    diameter: 16,
    threadPitch: 2,
    acrossFlats: 24,
    height: 16,
    flangeDiameter: 34.5,
    mouthDiameter: 17.3,
    minimumFlangeThickness: 2.4,
    minimumBearingDiameter: 31.9,
    minimumWrenchingHeight: 8.9
  },
  M20: {
    diameter: 20,
    threadPitch: 2.5,
    acrossFlats: 30,
    height: 20,
    flangeDiameter: 42.8,
    mouthDiameter: 21.6,
    minimumFlangeThickness: 3,
    minimumBearingDiameter: 39.9,
    minimumWrenchingHeight: 10.7
  }
};
var flangeNutMetricSizeSchema = z25.enum([
  "M5",
  "M6",
  "M8",
  "M10",
  "M12",
  "M14",
  "M16",
  "M20"
]);
var positiveLength7 = z25.union([
  z25.number().finite(),
  z25.string().regex(/^[+]?(?:\d+(?:\.\d*)?|\.\d+)(?:mm|cm|m|in|inch|mil|ft|feet)?$/i).transform((value) => value.toLowerCase())
]).pipe(modelLengthSchema).refine((value) => value > 0, "Length must be positive");
var shape18 = {
  iso4161: z25.literal(true).default(true),
  metricSize: flangeNutMetricSizeSchema,
  plainFace: z25.literal(true).default(true),
  threadPitch: positiveLength7.optional(),
  rightHanded: z25.literal(true).default(true),
  threadClass: z25.literal("6H").default("6H"),
  showThreads: z25.boolean().default(true)
};
function validate17(props, context) {
  if (props.threadPitch !== void 0 && Math.abs(
    props.threadPitch - flangeNutDimensions[props.metricSize].threadPitch
  ) > 1e-9)
    context.addIssue({
      code: "custom",
      path: ["threadPitch"],
      message: "ISO 4161 flange nuts require the tabulated coarse pitch"
    });
}
function normalize4(props) {
  return {
    ...props,
    threadPitch: flangeNutDimensions[props.metricSize].threadPitch
  };
}
var flangeNutModelPropsSchema = z25.object(shape18).strict().superRefine(validate17).transform(normalize4);
var flangeNutModelDefinitionSchema = z25.object({ fn: z25.literal("flangenut"), ...shape18 }).strict().superRefine(validate17).transform(normalize4);
function getFlangeNutDimensions(input) {
  const props = flangeNutModelPropsSchema.parse(input);
  const d = flangeNutDimensions[props.metricSize];
  const acrossCorners = 2 * d.acrossFlats / Math.sqrt(3);
  const boreMinorDiameter = d.diameter - 5 * Math.sqrt(3) / 8 * d.threadPitch;
  return {
    ...d,
    acrossCorners,
    boreMinorDiameter,
    bearingDiameter: d.flangeDiameter,
    flangeRimHeight: d.minimumFlangeThickness,
    flangeTaperAngle: 20,
    flangeTopAtFlatZ: d.minimumFlangeThickness + (d.flangeDiameter - d.acrossFlats) / 2 * Math.tan(Math.PI / 9),
    faceDiameter: d.acrossFlats,
    topChamferAngle: 30,
    topChamferDepth: (acrossCorners - d.acrossFlats) / 2 / Math.sqrt(3),
    transitionRadius: 0,
    boreChamferAngle: 90,
    boreChamferDepth: (d.mouthDiameter - boreMinorDiameter) / 2,
    bearingZ: 0,
    topZ: d.height,
    threadDepth: d.height
  };
}

// src/models/flangenut/parse-model-string.ts
function parseFlangeNutModelParams(raw) {
  const tokens = splitModelStringTokens(raw.string);
  if (raw.fn !== "flangenut" || tokens[0]?.toLowerCase() !== "flangenut")
    throw new Error("Expected flangenut without an inline argument");
  const props = { fn: "flangenut" };
  for (const token of tokens.slice(1)) {
    if (token.toLowerCase() === "iso4161") {
      if ("iso4161" in props)
        throw new Error('Duplicate flange nut property "iso4161"');
      props.iso4161 = true;
      continue;
    }
    const match = token.match(/^([a-z]+)(.*)$/i);
    if (!match) throw new Error(`Invalid flange nut token "${token}"`);
    const name = match[1].toLowerCase(), value = match[2];
    let property, parsed;
    if (name === "m") {
      if (!/^\d+$/.test(value))
        throw new Error("m requires a unitless metric designation");
      property = "metricSize";
      parsed = `M${value}`;
    } else if (name === "threadpitch") {
      property = "threadPitch";
      parsed = value;
    } else if (name === "plainface" || name === "righthanded" || name === "threads" || name === "nothreads") {
      if (value) throw new Error("Flange nut flags cannot have a value");
      property = name === "plainface" ? "plainFace" : name === "righthanded" ? "rightHanded" : "showThreads";
      parsed = name === "plainface" ? true : name === "righthanded" ? true : name === "threads";
    } else throw new Error(`Unknown flange nut token "${token}"`);
    if (property in props)
      throw new Error(`Duplicate flange nut property "${property}"`);
    props[property] = parsed;
  }
  return flangeNutModelDefinitionSchema.parse(props);
}

// src/models/flangenut/register.ts
var model22 = defineModel({
  name: "flangenut",
  schema: flangeNutModelDefinitionSchema,
  parse: parseFlangeNutModelParams
});
function register22(registry2) {
  registry2.register(model22);
}

// src/models/flatcableclip/schema.ts
import { z as z26 } from "zod";
var length11 = z26.union([
  z26.number().finite(),
  z26.string().regex(
    /^[+]?(?:\d+(?:\.\d*)?|\.\d+)(?:mm|cm|m|in|inch|mil|ft|feet)?$/i,
    "Expected a complete length with a supported unit"
  ).transform((value) => value.toLowerCase())
]).pipe(modelLengthSchema);
var positive4 = length11.refine((value) => value > 0, "Length must be positive");
var nonnegative3 = length11.refine(
  (value) => value >= 0,
  "Length cannot be negative"
);
var shape19 = {
  innerWidth: positive4,
  innerHeight: positive4,
  depth: positive4,
  thickness: positive4,
  footLength: positive4,
  holeCount: z26.literal(2).default(2),
  holeDiameter: positive4,
  holePitch: positive4
};
function validate18(p, context) {
  const issue = (message) => context.addIssue({ code: "custom", message });
  const lengths25 = Object.entries(p).filter(
    ([key, value]) => typeof value === "number" && !key.endsWith("Count") && key !== "arcDegrees"
  ).map(([, value]) => value);
  if (!Number.isFinite(Math.max(...lengths25) ** 3))
    issue("Derived geometry dimensions must remain finite");
  const legOuter = p.innerWidth / 2 + p.thickness;
  const holeInner = (p.holePitch - p.holeDiameter) / 2;
  const holeOuter = (p.holePitch + p.holeDiameter) / 2;
  if (holeInner <= legOuter || holeOuter >= legOuter + p.footLength)
    issue(
      "Both mounting bores must fit completely within the outward feet and clear the bridge legs"
    );
  if (p.holeDiameter >= p.depth)
    issue(
      "Mounting bores must leave material on the front and back of the feet"
    );
  if (p.innerHeight <= p.thickness)
    issue("Cable opening height must exceed foot thickness");
}
var flatCableClipModelPropsSchema = z26.object(shape19).strict().superRefine(validate18);
var flatCableClipModelDefinitionSchema = z26.object({ fn: z26.literal("flatcableclip"), ...shape19 }).strict().superRefine(validate18);
function getFlatCableClipDimensions(input) {
  const p = flatCableClipModelPropsSchema.parse(input);
  const half = p.innerWidth / 2 + p.thickness + p.footLength;
  return {
    bounds: [
      [-half, -p.depth / 2, 0],
      [half, p.depth / 2, p.innerHeight + p.thickness]
    ],
    cableOpening: {
      xMin: -p.innerWidth / 2,
      xMax: p.innerWidth / 2,
      yMin: -p.depth / 2,
      yMax: p.depth / 2,
      zMin: 0,
      zMax: p.innerHeight
    },
    holeCenters: [
      [-p.holePitch / 2, 0],
      [p.holePitch / 2, 0]
    ],
    holeDiameter: p.holeDiameter,
    holeDepth: p.thickness
  };
}

// src/models/flatcableclip/parse-model-string.ts
var properties = {
  iw: "innerWidth",
  innerwidth: "innerWidth",
  ih: "innerHeight",
  innerheight: "innerHeight",
  d: "depth",
  depth: "depth",
  t: "thickness",
  thickness: "thickness",
  feet: "footLength",
  footlength: "footLength",
  holes: "holeCount",
  hole: "holeDiameter",
  holediameter: "holeDiameter",
  hp: "holePitch",
  holepitch: "holePitch"
};
function parseFlatCableClipModelParams(raw) {
  const tokens = splitModelStringTokens(raw.string);
  if (raw.fn !== "flatcableclip" || tokens[0]?.toLowerCase() !== "flatcableclip")
    throw new Error("Expected an unadorned flatcableclip function");
  const props = {};
  for (const token of tokens.slice(1)) {
    const match = token.match(/^([a-z]+)(.*)$/i);
    const key = match?.[1]?.toLowerCase() ?? "";
    const property = properties[key];
    if (!property) throw new Error(`Unknown flatcableclip token "${token}"`);
    if (property in props)
      throw new Error(`Duplicate flatcableclip property "${property}"`);
    const value = match[2];
    if (!value) throw new Error(`Token "${key}" requires a value`);
    if (["holeCount"].includes(property)) {
      if (!/^\d+$/.test(value))
        throw new Error(`Token "${key}" requires a unitless integer`);
      props[property] = Number(value);
    } else if (property === "arcDegrees") {
      if (!/^(?:\d+(?:\.\d*)?|\.\d+)deg$/i.test(value))
        throw new Error(
          "Arc requires an angle in degrees, for example arc240deg"
        );
      props[property] = Number(value.slice(0, -3));
    } else props[property] = value;
  }
  return flatCableClipModelDefinitionSchema.parse({
    fn: "flatcableclip",
    ...props
  });
}

// src/models/flatcableclip/register.ts
var model23 = defineModel({
  name: "flatcableclip",
  schema: flatCableClipModelDefinitionSchema,
  parse: parseFlatCableClipModelParams
});
function register23(registry2) {
  registry2.register(model23);
}

// src/models/flatgasket/schema.ts
import { z as z27 } from "zod";
var length12 = z27.union([
  z27.number(),
  z27.string().regex(
    /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:mm|cm|m|in|inch|mil|ft|feet)?$/i,
    "Expected a complete numeric length with an optional unit"
  ).transform((value) => value.toLowerCase())
]).pipe(modelLengthSchema);
var positiveLength8 = length12.refine(
  (value) => value > 0,
  "Length must be positive"
);
var nonnegativeLength3 = length12.refine(
  (value) => value >= 0,
  "Length cannot be negative"
);
var shape20 = {
  innerDiameter: positiveLength8,
  outerDiameter: positiveLength8,
  thickness: positiveLength8,
  flatAnnulus: z27.literal(true).default(true)
};
function validate19(p, context) {
  const issue = (message, path) => context.addIssue({ code: "custom", message, path: [path] });
  if (p.innerDiameter >= p.outerDiameter)
    issue(
      "The bore must leave a positive-width annular sealing face",
      "innerDiameter"
    );
  if (!Number.isFinite(
    8 * Math.max(p.innerDiameter, p.outerDiameter, p.thickness) ** 3
  ))
    issue("Dimensions exceed finite derived geometry limits", "innerDiameter");
}
var flatGasketModelPropsSchema = z27.object(shape20).strict().superRefine(validate19);
var flatGasketModelDefinitionSchema = z27.object({ fn: z27.literal("flatgasket"), ...shape20 }).strict().superRefine(validate19);
function getFlatGasketDimensions(input) {
  const p = flatGasketModelPropsSchema.parse(input);
  return {
    ...p,
    size: [p.outerDiameter, p.outerDiameter, p.thickness],
    bottomZ: 0,
    topZ: p.thickness,
    radialWidth: (p.outerDiameter - p.innerDiameter) / 2,
    nominalVolume: Math.PI * (p.outerDiameter ** 2 - p.innerDiameter ** 2) * p.thickness / 4
  };
}

// src/models/flatgasket/parse-model-string.ts
var lengths13 = {
  id: "innerDiameter",
  od: "outerDiameter",
  t: "thickness",
  innerdiameter: "innerDiameter",
  outerdiameter: "outerDiameter",
  thickness: "thickness"
};
var flags4 = { flatannulus: "flatAnnulus" };
var integers = {};
var tuples = {};
function parseFlatGasketModelParams(raw) {
  const [name, ...tokens] = splitModelStringTokens(raw.string);
  if (raw.fn !== "flatgasket" || name?.toLowerCase() !== "flatgasket")
    throw new Error("Expected flatgasket without inline values");
  const props = { fn: "flatgasket" };
  const assign = (property, value) => {
    if (Object.hasOwn(props, property))
      throw new Error(`Duplicate flatgasket property "${property}"`);
    props[property] = value;
  };
  for (const token of tokens) {
    const match = token.match(/^([a-z]+)(.*)$/i);
    if (!match) throw new Error(`Malformed flatgasket token "${token}"`);
    const key = match[1].toLowerCase(), value = match[2];
    if (Object.hasOwn(lengths13, key) && value) assign(lengths13[key], value);
    else if (Object.hasOwn(flags4, key) && !value) assign(flags4[key], true);
    else if (Object.hasOwn(integers, key) && /^\d+$/.test(value))
      assign(integers[key], Number(value));
    else if (Object.hasOwn(tuples, key)) {
      const pair = value.match(/^\(([^(),]+),([^(),]+)\)$/);
      if (!pair)
        throw new Error(`Token "${key}" requires two parenthesized lengths`);
      assign(tuples[key][0], pair[1].trim());
      assign(tuples[key][1], pair[2].trim());
    } else throw new Error(`Unknown or malformed flatgasket token "${token}"`);
  }
  return flatGasketModelDefinitionSchema.parse(props);
}

// src/models/flatgasket/register.ts
var model24 = defineModel({
  name: "flatgasket",
  schema: flatGasketModelDefinitionSchema,
  parse: parseFlatGasketModelParams
});
function register24(registry2) {
  registry2.register(model24);
}

// src/models/flatheadscrew/schema.ts
import { z as z28 } from "zod";
var positiveModelLengthSchema3 = z28.union([
  z28.number(),
  z28.string().regex(/^(?:\d+(?:\.\d+)?|\.\d+)(?:mm|cm|m|in|inch)?$/i).transform((value) => value.toLowerCase())
]).pipe(modelLengthSchema).refine((value) => value > 0, "Length must be positive");
var flatHeadScrewDimensions = {
  M3: {
    diameter: 3,
    threadPitch: 0.5,
    headDiameter: 6.72,
    headHeight: 1.86,
    socketAcrossFlats: 2,
    socketDepth: 1.1,
    underHeadRadius: 0.1,
    maximumThreadLength: 18,
    headAngle: 90,
    tipChamferAngle: 45,
    threadFlankAngle: 60,
    tipChamfer: 0.25,
    threadRootDiameter: 2.3865653389860224,
    threadPitchDiameter: 2.6752404735808355
  },
  M4: {
    diameter: 4,
    threadPitch: 0.7,
    headDiameter: 8.96,
    headHeight: 2.48,
    socketAcrossFlats: 2.5,
    socketDepth: 1.5,
    underHeadRadius: 0.2,
    maximumThreadLength: 20,
    headAngle: 90,
    tipChamferAngle: 45,
    threadFlankAngle: 60,
    tipChamfer: 0.35,
    threadRootDiameter: 3.141191474580432,
    threadPitchDiameter: 3.5453366630131695
  },
  M5: {
    diameter: 5,
    threadPitch: 0.8,
    headDiameter: 11.2,
    headHeight: 3.1,
    socketAcrossFlats: 3,
    socketDepth: 1.9,
    underHeadRadius: 0.2,
    maximumThreadLength: 22,
    headAngle: 90,
    tipChamferAngle: 45,
    threadFlankAngle: 60,
    tipChamfer: 0.4,
    threadRootDiameter: 4.018504542377636,
    threadPitchDiameter: 4.480384757729337
  },
  M6: {
    diameter: 6,
    threadPitch: 1,
    headDiameter: 13.44,
    headHeight: 3.72,
    socketAcrossFlats: 4,
    socketDepth: 2.2,
    underHeadRadius: 0.25,
    maximumThreadLength: 24,
    headAngle: 90,
    tipChamferAngle: 45,
    threadFlankAngle: 60,
    tipChamfer: 0.5,
    threadRootDiameter: 4.773130677972045,
    threadPitchDiameter: 5.350480947161671
  }
};
var flatHeadScrewMetricSizeSchema = z28.enum(["M3", "M4", "M5", "M6"]);
var flatHeadScrewModelPropsShape = {
  iso10642: z28.literal(true).default(true),
  metricSize: flatHeadScrewMetricSizeSchema,
  length: positiveModelLengthSchema3,
  fullThread: z28.literal(true).default(true),
  hexSocket: z28.literal(true).default(true),
  leftHanded: z28.boolean().default(false),
  threadClass: z28.literal("6g").default("6g"),
  male: z28.literal(true).default(true),
  showThreads: z28.boolean().default(true),
  diameter: positiveModelLengthSchema3.optional(),
  threadPitch: positiveModelLengthSchema3.optional(),
  headDiameter: positiveModelLengthSchema3.optional(),
  headHeight: positiveModelLengthSchema3.optional(),
  socketAcrossFlats: positiveModelLengthSchema3.optional(),
  socketDepth: positiveModelLengthSchema3.optional(),
  underHeadRadius: positiveModelLengthSchema3.optional(),
  maximumThreadLength: positiveModelLengthSchema3.optional(),
  headAngle: z28.number().finite().positive().optional(),
  tipChamferAngle: z28.number().finite().positive().optional(),
  threadFlankAngle: z28.number().finite().positive().optional(),
  tipChamfer: positiveModelLengthSchema3.optional(),
  threadRootDiameter: positiveModelLengthSchema3.optional(),
  threadPitchDiameter: positiveModelLengthSchema3.optional()
};
var validateFlatHeadScrew = (props, context) => {
  const dimensions5 = flatHeadScrewDimensions[props.metricSize];
  for (const key of Object.keys(dimensions5)) {
    if (props[key] !== void 0 && Math.abs(props[key] - dimensions5[key]) > 1e-9) {
      context.addIssue({
        code: "custom",
        path: [key],
        message: `Dimension ${key} contradicts ISO 10642:2019 ${props.metricSize}`
      });
    }
  }
  if (props.length <= dimensions5.tipChamfer) {
    context.addIssue({
      code: "custom",
      path: ["length"],
      message: "Length must exceed the fixed tip chamfer"
    });
  }
  if (props.length <= dimensions5.headHeight + dimensions5.underHeadRadius + dimensions5.tipChamfer) {
    context.addIssue({
      code: "custom",
      path: ["length"],
      message: "Overall length must leave a shank beyond the countersunk head, under-head fillet and tip chamfer"
    });
  }
  if (props.length - dimensions5.headHeight > dimensions5.maximumThreadLength + 1e-9) {
    context.addIssue({
      code: "custom",
      path: ["length"],
      message: "This contract supports full-thread screws only; length exceeds the pinned thread-length range"
    });
  }
};
var flatHeadScrewModelPropsSchema = z28.object(flatHeadScrewModelPropsShape).strict().superRefine(validateFlatHeadScrew).transform((props) => ({
  ...props,
  ...flatHeadScrewDimensions[props.metricSize]
}));
var flatHeadScrewModelDefinitionSchema = z28.object({
  fn: z28.literal("flatheadscrew"),
  ...flatHeadScrewModelPropsShape
}).strict().superRefine(validateFlatHeadScrew).transform((props) => ({
  ...props,
  ...flatHeadScrewDimensions[props.metricSize]
}));

// src/models/flatheadscrew/parse-model-string.ts
var aliases5 = {
  m: "metricSize",
  metricsize: "metricSize",
  l: "length",
  length: "length",
  threadclass: "threadClass",
  diameter: "diameter",
  threadpitch: "threadPitch",
  headdiameter: "headDiameter",
  headheight: "headHeight",
  socketacrossflats: "socketAcrossFlats",
  socketdepth: "socketDepth",
  underheadradius: "underHeadRadius",
  maximumthreadlength: "maximumThreadLength",
  headangle: "headAngle",
  tipchamferangle: "tipChamferAngle",
  threadflankangle: "threadFlankAngle",
  tipchamfer: "tipChamfer",
  threadrootdiameter: "threadRootDiameter",
  threadpitchdiameter: "threadPitchDiameter",
  d: "diameter",
  headh: "headHeight",
  headd: "headDiameter",
  socketaf: "socketAcrossFlats",
  socketh: "socketDepth"
};
var selectors2 = /* @__PURE__ */ new Set(["threadClass"]);
var booleanFlags2 = {
  hexsocket: { property: "hexSocket", value: true },
  fullthread: { property: "fullThread", value: true },
  male: { property: "male", value: true },
  lefthanded: { property: "leftHanded", value: true },
  righthanded: { property: "leftHanded", value: false }
};
var parseFlatHeadScrewModelParams = (raw) => {
  if (raw.fn !== "flatheadscrew")
    throw new Error(`Expected flatheadscrew params, got "${raw.fn}"`);
  const [root, ...tokens] = splitModelStringTokens(raw.string);
  if (root?.toLowerCase() !== "flatheadscrew")
    throw new Error(
      "The flatheadscrew function does not accept an inline value"
    );
  const props = {};
  for (const token of tokens) {
    if (token.toLowerCase() === "iso10642") {
      if ("iso10642" in props)
        throw new Error('Property "iso10642" is set more than once');
      props.iso10642 = true;
      continue;
    }
    const match = token.match(/^([a-z]+)(.*)$/i);
    const key = match?.[1]?.toLowerCase();
    const value = match?.[2];
    let property;
    let parsed;
    if (key && Object.hasOwn(booleanFlags2, key)) {
      if (value !== "") throw new Error(`Flag "${key}" does not accept a value`);
      property = booleanFlags2[key].property;
      parsed = booleanFlags2[key].value;
    } else if (key === "threads" || key === "nothreads") {
      if (value !== "")
        throw new Error(`Token "${key}" does not accept a value`);
      property = "showThreads";
      parsed = key === "threads";
    } else {
      property = key && Object.hasOwn(aliases5, key) ? aliases5[key] : "";
      if (!property || !value)
        throw new Error(`Unknown or missing flatheadscrew token "${token}"`);
      if (selectors2.has(property)) {
        const selector = value.match(/^\(([^()]+)\)$/)?.[1];
        if (!selector)
          throw new Error(`Token "${key}" requires a parenthesized selector`);
        parsed = selector.toLowerCase();
      } else if (property === "metricSize") {
        const size = key === "m" ? value : value.match(/^\((m\d+)\)$/i)?.[1]?.slice(1);
        if (!size || !/^\d+$/.test(size)) throw new Error("Invalid metric size");
        parsed = `M${size}`;
      } else {
        if (!/^(?:\d+(?:\.\d+)?|\.\d+)(?:mm|cm|m|in|inch)?$/i.test(value)) {
          throw new Error(`Invalid dimension token "${token}"`);
        }
        parsed = ["headAngle", "tipChamferAngle", "threadFlankAngle"].includes(
          property
        ) ? Number(value) : value;
      }
    }
    if (property in props)
      throw new Error(`Property "${property}" is set more than once`);
    props[property] = parsed;
  }
  return flatHeadScrewModelDefinitionSchema.parse({
    fn: "flatheadscrew",
    ...props
  });
};

// src/models/flatheadscrew/register.ts
var model25 = defineModel({
  name: "flatheadscrew",
  schema: flatHeadScrewModelDefinitionSchema,
  parse: parseFlatHeadScrewModelParams
});
function register25(registry2) {
  registry2.register(model25);
}

// src/models/hatsection/schema.ts
import { z as z29 } from "zod";
var shape21 = {
  crownWidth: positiveGearLengthSchema,
  height: positiveGearLengthSchema,
  lipWidth: positiveGearLengthSchema,
  thickness: positiveGearLengthSchema,
  bendRadius: nonnegativeGearLengthSchema,
  length: positiveGearLengthSchema
};
function validate20(p, context) {
  const issue = (message, path) => context.addIssue({ code: "custom", message, path: [path] });
  const largestDimension = Math.max(
    ...Object.values(p).filter(
      (value) => typeof value === "number"
    )
  );
  if (!Number.isFinite((4 * largestDimension) ** 3)) {
    issue(
      "Dimensions must permit finite derived coordinates and volume",
      "crownWidth"
    );
    return;
  }
  if (2 * (p.bendRadius + p.thickness) >= p.crownWidth)
    issue(
      "The crown must retain a straight portion between both bends",
      "crownWidth"
    );
  if (2 * (p.bendRadius + p.thickness) >= p.height)
    issue(
      "Height must leave straight webs between the crown and lip bends",
      "height"
    );
  if (p.lipWidth <= p.bendRadius)
    issue("Lips must extend beyond their bend tangents", "lipWidth");
  if (!Number.isFinite(p.crownWidth + 2 * p.lipWidth))
    issue("The combined section width must be finite", "crownWidth");
}
var hatSectionModelPropsSchema = z29.object(shape21).strict().superRefine(validate20);
var hatSectionModelDefinitionSchema = z29.object({ fn: z29.literal("hatsection"), ...shape21 }).strict().superRefine(validate20);
function getHatSectionDimensions(input) {
  const p = hatSectionModelPropsSchema.parse(input);
  return {
    ...p,
    size: [p.crownWidth + 2 * p.lipWidth, p.height, p.length],
    bottomZ: 0,
    topZ: p.length
  };
}

// src/models/hatsection/parse-model-string.ts
var aliases6 = {
  crownw: "crownWidth",
  h: "height",
  lip: "lipWidth",
  t: "thickness",
  bendr: "bendRadius",
  l: "length",
  crownwidth: "crownWidth",
  height: "height",
  lipwidth: "lipWidth",
  thickness: "thickness",
  bendradius: "bendRadius",
  length: "length"
};
function parseHatSectionModelParams(raw) {
  const [name, ...tokens] = splitModelStringTokens(raw.string);
  if (raw.fn !== "hatsection" || name?.toLowerCase() !== "hatsection")
    throw new Error("Expected hatsection without inline values");
  const props = { fn: "hatsection" };
  for (const token of tokens) {
    const [key, value] = parseGearToken(token);
    if (!Object.hasOwn(aliases6, key) || !value)
      throw new Error(`Unknown or malformed hatsection token "${token}"`);
    const property = aliases6[key];
    if (Object.hasOwn(props, property))
      throw new Error(`Repeated hatsection property "${property}"`);
    props[property] = value;
  }
  return hatSectionModelDefinitionSchema.parse(props);
}

// src/models/hatsection/register.ts
var model26 = defineModel({
  name: "hatsection",
  schema: hatSectionModelDefinitionSchema,
  parse: parseHatSectionModelParams
});
function register26(registry2) {
  registry2.register(model26);
}

// src/models/heatsetinsert/schema.ts
import { z as z30 } from "zod";
var positiveLength9 = z30.union([
  z30.number(),
  z30.string().regex(/^(?:\d+(?:\.\d+)?|\.\d+)(?:mm|cm|m|in|inch)?$/i).transform((value) => value.toLowerCase())
]).pipe(modelLengthSchema).refine((value) => value > 0, "Length must be positive");
var heatSetInsertCoarsePitches = {
  M3: 0.5,
  M4: 0.7,
  M5: 0.8,
  M6: 1
};
var heatSetInsertMetricSizeSchema = z30.enum(["M3", "M4", "M5", "M6"]);
var shape22 = {
  metricSize: heatSetInsertMetricSizeSchema,
  outerDiameter: positiveLength9,
  length: positiveLength9,
  knurlDepth: positiveLength9,
  knurlPitch: positiveLength9,
  knurlTeeth: z30.number().int().min(3).max(96),
  diamondKnurl: z30.literal(true).default(true),
  leftHand: z30.boolean().default(false),
  showThreads: z30.boolean().default(true),
  diameter: positiveLength9.optional(),
  threadPitch: positiveLength9.optional(),
  threadMinorDiameter: positiveLength9.optional(),
  threadPitchDiameter: positiveLength9.optional(),
  rootOuterDiameter: positiveLength9.optional()
};
function dimensions4(p) {
  const diameter = Number(p.metricSize.slice(1)), threadPitch = heatSetInsertCoarsePitches[p.metricSize];
  const H = Math.sqrt(3) * threadPitch / 2;
  return {
    diameter,
    threadPitch,
    threadMinorDiameter: diameter - 5 * H / 4,
    threadPitchDiameter: diameter - 3 * H / 4,
    rootOuterDiameter: p.outerDiameter - 2 * p.knurlDepth
  };
}
function validate21(p, context) {
  const d = dimensions4(p);
  for (const key of Object.keys(d))
    if (p[key] !== void 0 && Math.abs(p[key] - d[key]) > 1e-9)
      context.addIssue({
        code: "custom",
        path: [key],
        message: `Dimension ${key} conflicts with the metric size or knurl envelope`
      });
  if (d.rootOuterDiameter - d.diameter <= 1e-6)
    context.addIssue({
      code: "custom",
      path: ["knurlDepth"],
      message: "Knurl roots must leave more than 0.000001 mm diametral material outside the thread major diameter"
    });
  if (p.length / Math.min(p.knurlPitch, d.threadPitch) > 1e3)
    context.addIssue({
      code: "custom",
      path: ["length"],
      message: "Insert exceeds the 1000-repeat contract limit"
    });
}
var heatSetInsertModelPropsSchema = z30.object(shape22).strict().superRefine(validate21).transform((p) => ({ ...p, ...dimensions4(p) }));
var heatSetInsertModelDefinitionSchema = z30.object({ fn: z30.literal("heatsetinsert"), ...shape22 }).strict().superRefine(validate21).transform((p) => ({ ...p, ...dimensions4(p) }));

// src/models/heatsetinsert/parse-model-string.ts
var aliases7 = {
  m: "metricSize",
  metricsize: "metricSize",
  od: "outerDiameter",
  outerdiameter: "outerDiameter",
  l: "length",
  length: "length",
  knurldepth: "knurlDepth",
  knurlp: "knurlPitch",
  knurlpitch: "knurlPitch",
  knurlteeth: "knurlTeeth",
  diameter: "diameter",
  threadpitch: "threadPitch",
  threadminordiameter: "threadMinorDiameter",
  threadpitchdiameter: "threadPitchDiameter",
  rootouterdiameter: "rootOuterDiameter"
};
var flags5 = {
  diamondknurl: "diamondKnurl",
  lefthanded: "leftHand",
  righthanded: "leftHand",
  threads: "showThreads",
  nothreads: "showThreads"
};
function parseHeatSetInsertModelParams(raw) {
  if (raw.fn !== "heatsetinsert")
    throw new Error("Expected heatsetinsert params");
  const [root, ...tokens] = splitModelStringTokens(raw.string);
  if (root?.toLowerCase() !== "heatsetinsert")
    throw new Error("heatsetinsert does not accept an inline value");
  const props = {};
  for (const token of tokens) {
    const match = token.match(/^([a-z]+)(.*)$/i), key = match?.[1]?.toLowerCase() ?? "", value = match?.[2] ?? "";
    let property, parsed;
    if (flags5[key]) {
      if (value) throw new Error("Flags do not accept values");
      property = flags5[key];
      parsed = !["righthanded", "nothreads"].includes(key);
    } else {
      property = aliases7[key] ?? "";
      if (!property || !value)
        throw new Error(`Unknown or missing heatsetinsert token ${token}`);
      if (property === "metricSize") {
        const size = key === "m" ? value : value.match(/^\((m\d+)\)$/i)?.[1]?.slice(1);
        if (!size || !/^\d+$/.test(size)) throw new Error("Invalid metric size");
        parsed = `M${size}`;
      } else if (property === "knurlTeeth") {
        if (!/^\d+$/.test(value))
          throw new Error("knurlteeth requires a unitless integer");
        parsed = Number(value);
      } else {
        if (!/^(?:\d+(?:\.\d+)?|\.\d+)(?:mm|cm|m|in|inch)?$/i.test(value))
          throw new Error(`Invalid length ${token}`);
        parsed = value;
      }
    }
    if (property in props)
      throw new Error(`Property ${property} is set more than once`);
    props[property] = parsed;
  }
  return heatSetInsertModelDefinitionSchema.parse({
    fn: "heatsetinsert",
    ...props
  });
}

// src/models/heatsetinsert/register.ts
var model27 = defineModel({
  name: "heatsetinsert",
  schema: heatSetInsertModelDefinitionSchema,
  parse: parseHeatSetInsertModelParams
});
function register27(registry2) {
  registry2.register(model27);
}

// src/models/hexnut/schema.ts
import { z as z31 } from "zod";
var hexNutDimensions = {
  M5: {
    diameter: 5,
    threadPitch: 0.8,
    acrossFlats: 8,
    height: 4.7,
    mouthDiameter: 5.75
  },
  M6: {
    diameter: 6,
    threadPitch: 1,
    acrossFlats: 10,
    height: 5.2,
    mouthDiameter: 6.75
  },
  M8: {
    diameter: 8,
    threadPitch: 1.25,
    acrossFlats: 13,
    height: 6.8,
    mouthDiameter: 8.75
  },
  M10: {
    diameter: 10,
    threadPitch: 1.5,
    acrossFlats: 16,
    height: 8.4,
    mouthDiameter: 10.8
  },
  M12: {
    diameter: 12,
    threadPitch: 1.75,
    acrossFlats: 18,
    height: 10.8,
    mouthDiameter: 12.96
  }
};
var hexNutDinDimensions = {
  "M1.6": {
    diameter: 1.6,
    threadPitch: 0.35,
    acrossFlats: 3.2,
    height: 1.3,
    mouthDiameter: 1.728
  },
  M2: {
    diameter: 2,
    threadPitch: 0.4,
    acrossFlats: 4,
    height: 1.6,
    mouthDiameter: 2.16
  },
  "M2.5": {
    diameter: 2.5,
    threadPitch: 0.45,
    acrossFlats: 5,
    height: 2,
    mouthDiameter: 2.7
  },
  M3: {
    diameter: 3,
    threadPitch: 0.5,
    acrossFlats: 5.5,
    height: 2.4,
    mouthDiameter: 3.24
  },
  "M3.5": {
    diameter: 3.5,
    threadPitch: 0.6,
    acrossFlats: 6,
    height: 2.8,
    mouthDiameter: 3.78
  },
  M4: {
    diameter: 4,
    threadPitch: 0.7,
    acrossFlats: 7,
    height: 3.2,
    mouthDiameter: 4.32
  },
  M5: {
    diameter: 5,
    threadPitch: 0.8,
    acrossFlats: 8,
    height: 4,
    mouthDiameter: 5.4
  },
  M6: {
    diameter: 6,
    threadPitch: 1,
    acrossFlats: 10,
    height: 5,
    mouthDiameter: 6.48
  },
  M7: {
    diameter: 7,
    threadPitch: 1,
    acrossFlats: 11,
    height: 5.5,
    mouthDiameter: 7.56
  },
  M8: {
    diameter: 8,
    threadPitch: 1.25,
    acrossFlats: 13,
    height: 6.5,
    mouthDiameter: 8.64
  },
  M10: {
    diameter: 10,
    threadPitch: 1.5,
    acrossFlats: 17,
    height: 8,
    mouthDiameter: 10.8
  },
  M12: {
    diameter: 12,
    threadPitch: 1.75,
    acrossFlats: 19,
    height: 10,
    mouthDiameter: 12.96
  },
  M14: {
    diameter: 14,
    threadPitch: 2,
    acrossFlats: 22,
    height: 11,
    mouthDiameter: 15.12
  },
  M16: {
    diameter: 16,
    threadPitch: 2,
    acrossFlats: 24,
    height: 13,
    mouthDiameter: 17.28
  },
  M18: {
    diameter: 18,
    threadPitch: 2.5,
    acrossFlats: 27,
    height: 15,
    mouthDiameter: 19.44
  },
  M20: {
    diameter: 20,
    threadPitch: 2.5,
    acrossFlats: 30,
    height: 16,
    mouthDiameter: 21.6
  },
  M22: {
    diameter: 22,
    threadPitch: 2.5,
    acrossFlats: 32,
    height: 18,
    mouthDiameter: 23.76
  },
  M24: {
    diameter: 24,
    threadPitch: 3,
    acrossFlats: 36,
    height: 19,
    mouthDiameter: 25.92
  }
};
var hexNutMetricSizeSchema = z31.enum([
  "M1.6",
  "M2",
  "M2.5",
  "M3",
  "M3.5",
  "M4",
  "M5",
  "M6",
  "M7",
  "M8",
  "M10",
  "M12",
  "M14",
  "M16",
  "M18",
  "M20",
  "M22",
  "M24"
]);
function inchNut(diameter, threadsPerInch, acrossFlats, height) {
  return {
    diameter: diameter * 25.4,
    threadPitch: 25.4 / threadsPerInch,
    threadsPerInch,
    acrossFlats: acrossFlats * 25.4,
    height: height * 25.4,
    mouthDiameter: diameter * 25.4 * 1.08
  };
}
var hexNutImperialDimensions = {
  "#2": inchNut(0.086, 56, 3 / 16, 1 / 16),
  "#4": inchNut(0.112, 40, 1 / 4, 3 / 32),
  "#6": inchNut(0.138, 32, 5 / 16, 7 / 64),
  "#8": inchNut(0.164, 32, 11 / 32, 1 / 8),
  "#10": inchNut(0.19, 24, 3 / 8, 1 / 8),
  "#12": inchNut(0.216, 24, 7 / 16, 5 / 32),
  "1/4": inchNut(1 / 4, 20, 7 / 16, 7 / 32),
  "5/16": inchNut(5 / 16, 18, 1 / 2, 17 / 64),
  "3/8": inchNut(3 / 8, 16, 9 / 16, 21 / 64),
  "7/16": inchNut(7 / 16, 14, 11 / 16, 3 / 8),
  "1/2": inchNut(1 / 2, 13, 3 / 4, 7 / 16),
  "5/8": inchNut(5 / 8, 11, 15 / 16, 35 / 64),
  "3/4": inchNut(3 / 4, 10, 1 + 1 / 8, 41 / 64),
  "7/8": inchNut(7 / 8, 9, 1 + 5 / 16, 3 / 4),
  "1": inchNut(1, 8, 1 + 1 / 2, 55 / 64)
};
var hexNutImperialSizeSchema = z31.enum([
  "#2",
  "#4",
  "#6",
  "#8",
  "#10",
  "#12",
  "1/4",
  "5/16",
  "3/8",
  "7/16",
  "1/2",
  "5/8",
  "3/4",
  "7/8",
  "1"
]);
var length13 = z31.union([
  z31.number(),
  z31.string().regex(/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:mm|cm|m|in|inch|mil|ft|feet)?$/i).transform((value) => value.toLowerCase())
]).pipe(modelLengthSchema).refine((value) => value > 0, "Length must be positive");
var shape23 = {
  iso4032: z31.boolean().optional(),
  din934: z31.boolean().optional(),
  asmeb1822: z31.boolean().optional(),
  metricSize: hexNutMetricSizeSchema.optional(),
  imperialSize: hexNutImperialSizeSchema.optional(),
  threadPitch: length13.optional(),
  rightHanded: z31.literal(true).default(true),
  threadClass: z31.enum(["6H", "2B"]).optional(),
  showThreads: z31.boolean().default(true)
};
function selectedFamily(props) {
  if (props.iso4032 || props.din934 || props.asmeb1822)
    return {
      iso4032: props.iso4032 === true,
      din934: props.din934 === true,
      asmeb1822: props.asmeb1822 === true
    };
  const asmeb1822 = !!props.imperialSize;
  const din934 = !asmeb1822 && !!props.metricSize && !(props.metricSize in hexNutDimensions);
  return { iso4032: !asmeb1822 && !din934, din934, asmeb1822 };
}
function selectedDimensions(props) {
  const family = selectedFamily(props);
  if (family.asmeb1822)
    return props.imperialSize ? hexNutImperialDimensions[props.imperialSize] : void 0;
  if (!props.metricSize) return void 0;
  return family.din934 ? hexNutDinDimensions[props.metricSize] : hexNutDimensions[props.metricSize];
}
function validate22(props, context) {
  const issue = (path, message) => context.addIssue({ code: "custom", path: [path], message });
  if (!!props.metricSize === !!props.imperialSize)
    issue("metricSize", "Select exactly one metric or imperial size");
  const flags11 = ["iso4032", "din934", "asmeb1822"];
  const family = selectedFamily(props);
  if (flags11.filter((flag) => props[flag] === true).length > 1)
    issue("iso4032", "Select only one ISO, DIN or ASME family");
  for (const flag of flags11)
    if (family[flag] && props[flag] === false)
      issue(
        flag,
        "The size-default family cannot be disabled without selecting another family"
      );
  const dims = selectedDimensions(props);
  if (!dims)
    issue(
      "metricSize",
      "The selected ISO, DIN or ASME family does not support this size"
    );
  if (dims && props.threadPitch !== void 0 && Math.abs(props.threadPitch - dims.threadPitch) > 1e-9)
    issue("threadPitch", "Hex nuts require the tabulated coarse pitch");
  const threadClass = selectedFamily(props).asmeb1822 ? "2B" : "6H";
  if (props.threadClass && props.threadClass !== threadClass)
    issue("threadClass", `The selected standard requires ${threadClass}`);
}
function normalize5(props) {
  return {
    ...props,
    ...selectedFamily(props),
    threadPitch: selectedDimensions(props).threadPitch,
    threadClass: props.threadClass ?? (selectedFamily(props).asmeb1822 ? "2B" : "6H")
  };
}
var hexNutModelPropsSchema = z31.object(shape23).strict().superRefine(validate22).transform(normalize5);
var hexNutModelDefinitionSchema = z31.object({ fn: z31.literal("hexnut"), ...shape23 }).strict().superRefine(validate22).transform(normalize5);
function getHexNutDimensions(input) {
  const props = hexNutModelPropsSchema.parse(input);
  const dims = selectedDimensions(props);
  const acrossCorners = 2 * dims.acrossFlats / Math.sqrt(3);
  const boreMinorDiameter = dims.diameter - 5 * Math.sqrt(3) / 8 * dims.threadPitch;
  return {
    ...dims,
    acrossCorners,
    boreMinorDiameter,
    faceDiameter: dims.acrossFlats,
    outerChamferAngle: 30,
    outerChamferDepth: (acrossCorners - dims.acrossFlats) / 2 / Math.sqrt(3),
    boreChamferAngle: 90,
    boreChamferDepth: (dims.mouthDiameter - boreMinorDiameter) / 2,
    bearingZ: 0,
    topZ: dims.height,
    threadDepth: dims.height
  };
}

// src/models/hexnut/parse-model-string.ts
function parseHexNutModelParams(raw) {
  const tokens = splitModelStringTokens(raw.string);
  if (raw.fn !== "hexnut" || tokens[0]?.toLowerCase() !== "hexnut")
    throw new Error("Expected hexnut without an inline argument");
  const props = { fn: "hexnut" };
  const selectors5 = {
    threadclass: "threadClass"
  };
  let explicitFamily = false;
  for (const token of tokens.slice(1)) {
    const lower = token.toLowerCase();
    if (["iso4032", "din934", "asmeb18.2.2", "asmeb1822"].includes(lower)) {
      if (explicitFamily)
        throw new Error("Select only one hex nut ISO, DIN or ASME flag");
      explicitFamily = true;
      props[lower === "asmeb18.2.2" ? "asmeb1822" : lower] = true;
      continue;
    }
    const match = token.match(/^([a-z]+)(.*)$/i);
    if (!match) throw new Error(`Invalid hex nut token "${token}"`);
    const name = match[1].toLowerCase();
    const value = match[2];
    let property;
    let parsed = value;
    if (name === "m") {
      property = "metricSize";
      parsed = `M${value}`;
    } else if (name === "imperial" || name === "unc") {
      if (!/^\([^()]+\)$/.test(value))
        throw new Error("Expected a parenthesized imperial size");
      const designation = value.slice(1, -1);
      const parts = designation.split("-");
      if (parts.length > 2) throw new Error("Invalid UNC designation");
      property = "imperialSize";
      parsed = parts[0];
      if (parts.length === 2) {
        if (!/^\d+$/.test(parts[1]) || Number(parts[1]) <= 0)
          throw new Error("Invalid threads per inch");
        if ("threadPitch" in props)
          throw new Error("Duplicate hex nut property threadPitch");
        props.threadPitch = 25.4 / Number(parts[1]);
      }
    } else if (name === "righthanded") {
      if (value) throw new Error("Handedness flags cannot have a value");
      property = "rightHanded";
      parsed = true;
    } else if (name === "threadpitch") property = "threadPitch";
    else if (name in selectors5) {
      property = selectors5[name];
      if (!/^\([^()]+\)$/.test(value))
        throw new Error(`Expected a parenthesized ${name}`);
      parsed = value.slice(1, -1).toLowerCase();
      if (property === "threadClass") parsed = String(parsed).toUpperCase();
    } else if (name === "threads" || name === "nothreads") {
      if (value) throw new Error("Thread visibility flags cannot have a value");
      property = "showThreads";
      parsed = name === "threads";
    } else throw new Error(`Unknown hex nut token "${token}"`);
    if (property in props)
      throw new Error(`Duplicate hex nut property "${property}"`);
    props[property] = parsed;
  }
  return hexNutModelDefinitionSchema.parse(props);
}

// src/models/hexnut/register.ts
var model28 = defineModel({
  name: "hexnut",
  schema: hexNutModelDefinitionSchema,
  parse: parseHexNutModelParams
});
function register28(registry2) {
  registry2.register(model28);
}

// src/models/hollowpositioningarmtube/schema.ts
import { z as z32 } from "zod";
var length14 = z32.union([
  z32.number(),
  z32.string().regex(/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:mm|cm|m|in|inch|mil|ft|feet)?$/i).transform((value) => value.toLowerCase())
]).pipe(modelLengthSchema);
var positive5 = length14.refine((value) => value > 0, "Length must be positive");
var nonnegative4 = length14.refine(
  (value) => value >= 0,
  "Length cannot be negative"
);
var shape24 = {
  /** Diameter at the rib crests. All lengths normalize to millimeters. */
  outerDiameter: positive5.default(6),
  innerDiameter: positive5.default(4),
  startLength: nonnegative4.default(38),
  endLength: nonnegative4.default(112),
  /** Radius measured to the tube centerline. */
  bendRadius: positive5.default(60),
  /** Degrees, bending from +Z toward +X in the XZ plane. */
  bendAngle: z32.number().finite().min(0).max(180).default(90),
  ribPitch: positive5.default(2.25),
  /** Radial distance from crest to root; zero produces a smooth tube. */
  ribDepth: nonnegative4.default(0.25)
};
function validate23(props, context) {
  if (props.outerDiameter - 2 * props.ribDepth <= props.innerDiameter)
    context.addIssue({
      code: "custom",
      path: ["ribDepth"],
      message: "Rib roots must leave a positive wall outside the bore"
    });
  if (props.bendAngle > 0 && props.bendRadius <= props.outerDiameter / 2)
    context.addIssue({
      code: "custom",
      path: ["bendRadius"],
      message: "Bend radius must exceed half the outside diameter"
    });
  const totalLength = props.startLength + props.bendRadius * (props.bendAngle * Math.PI / 180) + props.endLength;
  if (!Number.isFinite(totalLength) || totalLength <= 0)
    context.addIssue({
      code: "custom",
      message: "Centerline length must be finite and positive"
    });
}
var hollowPositioningArmTubeModelPropsSchema = z32.object(shape24).strict().superRefine(validate23);
var hollowPositioningArmTubeModelDefinitionSchema = z32.object({ fn: z32.literal("hollowpositioningarmtube"), ...shape24 }).strict().superRefine(validate23);
function getHollowPositioningArmTubeDimensions(input) {
  const props = hollowPositioningArmTubeModelPropsSchema.parse(input);
  const bendLength = props.bendRadius * (props.bendAngle * Math.PI / 180);
  const rootDiameter = props.outerDiameter - 2 * props.ribDepth;
  return {
    bendLength,
    totalLength: props.startLength + bendLength + props.endLength,
    rootDiameter,
    minimumWallThickness: (rootDiameter - props.innerDiameter) / 2
  };
}
function getHollowPositioningArmTubeFrame(input, s) {
  const props = hollowPositioningArmTubeModelPropsSchema.parse(input);
  const { bendLength, totalLength } = getHollowPositioningArmTubeDimensions(props);
  if (!Number.isFinite(s) || s < 0 || s > totalLength)
    throw new Error("Centerline distance must be within [0,totalLength]");
  const alongBend = Math.min(bendLength, Math.max(0, s - props.startLength));
  const angle = alongBend / props.bendRadius;
  const sine = Math.sin(angle);
  const cosine = Math.cos(angle);
  const alongEnd = Math.max(0, s - props.startLength - bendLength);
  const position = [
    props.bendRadius * (1 - cosine) + alongEnd * sine,
    0,
    Math.min(s, props.startLength) + props.bendRadius * sine + alongEnd * cosine
  ];
  const tangent = [sine, 0, cosine];
  const normal = [cosine, 0, -sine];
  return { position, tangent, normal };
}

// src/models/hollowpositioningarmtube/parse-model-string.ts
var lengths14 = {
  od: "outerDiameter",
  id: "innerDiameter",
  start: "startLength",
  end: "endLength",
  radius: "bendRadius",
  pitch: "ribPitch",
  depth: "ribDepth"
};
function parseHollowPositioningArmTubeModelParams(raw) {
  const tokens = splitModelStringTokens(raw.string);
  if (raw.fn !== "hollowpositioningarmtube" || !/^hollowpositioningarmtube$/i.test(tokens[0]))
    throw new Error("Expected hollowpositioningarmtube without an inline value");
  const props = { fn: "hollowpositioningarmtube" };
  for (const token of tokens.slice(1)) {
    const match = token.match(/^([a-z]+)(.*)$/i);
    const name = match?.[1]?.toLowerCase();
    const value = match?.[2];
    if (!name || !value)
      throw new Error(`Invalid hollowpositioningarmtube token "${token}"`);
    let property;
    let parsed = value;
    if (name in lengths14) property = lengths14[name];
    else if (name === "angle") {
      property = "bendAngle";
      if (!/^[+]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(value))
        throw new Error(
          "Hollow positioning arm tube angle requires a unitless degree value"
        );
      parsed = Number(value);
    } else throw new Error(`Unknown hollowpositioningarmtube token "${token}"`);
    if (property in props)
      throw new Error(
        `Duplicate hollowpositioningarmtube property "${property}"`
      );
    props[property] = parsed;
  }
  return hollowPositioningArmTubeModelDefinitionSchema.parse(props);
}

// src/models/hollowpositioningarmtube/register.ts
var model29 = defineModel({
  name: "hollowpositioningarmtube",
  schema: hollowPositioningArmTubeModelDefinitionSchema,
  parse: parseHollowPositioningArmTubeModelParams
});
function register29(registry2) {
  registry2.register(model29);
}

// src/models/malefemalestandoff/schema.ts
import { z as z33 } from "zod";
var length15 = z33.union([
  z33.number(),
  z33.string().regex(/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:mm|cm|m|in|inch|mil|ft|feet)?$/i).transform((value) => value.toLowerCase())
]).pipe(modelLengthSchema);
var positiveLength10 = length15.refine(
  (value) => value > 0,
  "Length must be positive"
);
var nonnegativeLength4 = length15.refine(
  (value) => value >= 0,
  "Length cannot be negative"
);
var maleFemaleStandoffCoarsePitches = {
  M2: 0.4,
  "M2.5": 0.45,
  M3: 0.5,
  M4: 0.7,
  M5: 0.8,
  M6: 1,
  M8: 1.25,
  M10: 1.5,
  M12: 1.75
};
var maleFemaleStandoffMetricSizeSchema = z33.enum([
  "M2",
  "M2.5",
  "M3",
  "M4",
  "M5",
  "M6",
  "M8",
  "M10",
  "M12"
]);
var shape25 = {
  metricSize: maleFemaleStandoffMetricSizeSchema,
  acrossFlats: positiveLength10,
  /** Body height above its lower mounting plane Z=0, excluding the stud. */
  length: positiveLength10,
  studLength: positiveLength10,
  /** Blind female socket depth measured down from the upper mounting plane. */
  femaleDepth: positiveLength10,
  hex: z33.literal(true).default(true),
  threadPitch: positiveLength10.optional(),
  leftHand: z33.boolean().default(false),
  showThreads: z33.boolean().default(true),
  bodyChamfer: nonnegativeLength4.optional(),
  studChamfer: nonnegativeLength4.optional(),
  mouthChamfer: nonnegativeLength4.optional()
};
function resolve5(props) {
  const diameter = Number(props.metricSize.slice(1));
  const threadPitch = props.threadPitch ?? maleFemaleStandoffCoarsePitches[props.metricSize];
  const chamfer = Math.min(
    threadPitch / 4,
    (props.acrossFlats - diameter) / 8,
    props.length / 8,
    props.studLength / 8,
    props.femaleDepth / 8
  );
  return {
    ...props,
    threadPitch,
    bodyChamfer: props.bodyChamfer ?? chamfer,
    studChamfer: props.studChamfer ?? chamfer,
    mouthChamfer: props.mouthChamfer ?? chamfer
  };
}
function validate24(props, context) {
  const p = resolve5(props);
  const diameter = Number(p.metricSize.slice(1));
  const externalMinorDiameter = diameter - 17 * Math.sqrt(3) / 24 * p.threadPitch;
  const boreMinorDiameter = diameter - 5 * Math.sqrt(3) / 8 * p.threadPitch;
  const issue = (path, message) => context.addIssue({ code: "custom", path: [path], message });
  if (Math.min(externalMinorDiameter, boreMinorDiameter) <= 0)
    issue("threadPitch", "Pitch must leave positive thread root diameters");
  if (p.femaleDepth >= p.length)
    issue("femaleDepth", "The blind socket must leave a solid floor above Z=0");
  if (p.bodyChamfer < 0 || p.bodyChamfer >= p.length / 2)
    issue("bodyChamfer", "Body chamfers must be nonnegative and separate");
  if (p.studChamfer < 0 || p.studChamfer >= Math.min(externalMinorDiameter / 2, p.studLength / 2))
    issue(
      "studChamfer",
      "Stud chamfer must leave a flat tip and a threaded stud"
    );
  if ((diameter - externalMinorDiameter) / 2 + p.studChamfer >= p.studLength)
    issue("studLength", "The stud must extend beyond its conical tip");
  if (p.mouthChamfer < 0 || (diameter - boreMinorDiameter) / 2 + p.mouthChamfer >= p.femaleDepth)
    issue(
      "mouthChamfer",
      "Socket mouth chamfer must leave a straight blind bore"
    );
  if (diameter + 2 * p.mouthChamfer >= p.acrossFlats - 2 * p.bodyChamfer)
    issue(
      "acrossFlats",
      "Hex body and chamfers must leave material around the socket and stud"
    );
}
var maleFemaleStandoffModelPropsSchema = z33.object(shape25).strict().superRefine(validate24).transform(resolve5);
var maleFemaleStandoffModelDefinitionSchema = z33.object({ fn: z33.literal("malefemalestandoff"), ...shape25 }).strict().superRefine(validate24).transform(resolve5);
function getMaleFemaleStandoffDimensions(input) {
  const props = maleFemaleStandoffModelPropsSchema.parse(input);
  const diameter = Number(props.metricSize.slice(1));
  const externalMinorDiameter = diameter - 17 * Math.sqrt(3) / 24 * props.threadPitch;
  const boreMinorDiameter = diameter - 5 * Math.sqrt(3) / 8 * props.threadPitch;
  return {
    ...props,
    diameter,
    acrossCorners: 2 * props.acrossFlats / Math.sqrt(3),
    externalMinorDiameter,
    boreMinorDiameter,
    mouthDiameter: diameter + 2 * props.mouthChamfer,
    boreChamferDepth: (diameter - boreMinorDiameter) / 2 + props.mouthChamfer,
    studTipDiameter: externalMinorDiameter - 2 * props.studChamfer,
    studChamferDepth: (diameter - externalMinorDiameter) / 2 + props.studChamfer,
    bearingZ: 0,
    topZ: props.length,
    studTipZ: -props.studLength,
    boreFloorZ: props.length - props.femaleDepth,
    totalLength: props.length + props.studLength
  };
}

// src/models/malefemalestandoff/parse-model-string.ts
var lengths15 = {
  af: "acrossFlats",
  acrossflats: "acrossFlats",
  l: "length",
  length: "length",
  studl: "studLength",
  studlength: "studLength",
  femaledepth: "femaleDepth",
  threadpitch: "threadPitch",
  bodychamfer: "bodyChamfer",
  studchamfer: "studChamfer",
  mouthchamfer: "mouthChamfer"
};
var flags6 = {
  hex: ["hex", true],
  lefthanded: ["leftHand", true],
  righthanded: ["leftHand", false],
  threads: ["showThreads", true],
  nothreads: ["showThreads", false]
};
function parseMaleFemaleStandoffModelParams(raw) {
  const tokens = splitModelStringTokens(raw.string);
  if (raw.fn !== "malefemalestandoff" || tokens[0]?.toLowerCase() !== "malefemalestandoff")
    throw new Error("Expected malefemalestandoff without an inline argument");
  const props = { fn: "malefemalestandoff" };
  for (const token of tokens.slice(1)) {
    const lower = token.toLowerCase();
    let property;
    let value;
    if (Object.hasOwn(flags6, lower)) {
      const entry = flags6[lower];
      property = entry[0];
      value = entry[1];
    } else {
      const match = token.match(/^([a-z]+)(.*)$/i);
      if (!match)
        throw new Error(`Invalid male-female standoff token "${token}"`);
      const name = match[1].toLowerCase();
      if (name === "m") {
        if (!/^\d+(?:\.\d+)?$/.test(match[2]))
          throw new Error("Metric size must be a unitless nominal diameter");
        property = "metricSize";
        value = `M${match[2]}`;
      } else if (Object.hasOwn(lengths15, name)) {
        property = lengths15[name];
        value = match[2];
      } else throw new Error(`Unknown male-female standoff token "${token}"`);
    }
    if (Object.hasOwn(props, property))
      throw new Error(
        `Duplicate or conflicting male-female standoff property "${property}"`
      );
    props[property] = value;
  }
  return maleFemaleStandoffModelDefinitionSchema.parse(props);
}

// src/models/malefemalestandoff/register.ts
var model30 = defineModel({
  name: "malefemalestandoff",
  schema: maleFemaleStandoffModelDefinitionSchema,
  parse: parseMaleFemaleStandoffModelParams
});
function register30(registry2) {
  registry2.register(model30);
}

// src/models/nylonlocknut/schema.ts
import { z as z34 } from "zod";
var nylonLockNutDimensions = {
  M5: {
    diameter: 5,
    threadPitch: 0.8,
    acrossFlats: 8,
    height: 6.8,
    bodyHeight: 4.4,
    mouthDiameter: 5.75
  },
  M6: {
    diameter: 6,
    threadPitch: 1,
    acrossFlats: 10,
    height: 8,
    bodyHeight: 4.9,
    mouthDiameter: 6.75
  },
  M8: {
    diameter: 8,
    threadPitch: 1.25,
    acrossFlats: 13,
    height: 9.5,
    bodyHeight: 6.44,
    mouthDiameter: 8.75
  },
  M10: {
    diameter: 10,
    threadPitch: 1.5,
    acrossFlats: 16,
    height: 11.9,
    bodyHeight: 8.04,
    mouthDiameter: 10.8
  },
  M12: {
    diameter: 12,
    threadPitch: 1.75,
    acrossFlats: 18,
    height: 14.9,
    bodyHeight: 10.37,
    mouthDiameter: 13
  }
};
var nylonLockNutMetricSizeSchema = z34.enum([
  "M5",
  "M6",
  "M8",
  "M10",
  "M12"
]);
var length16 = z34.union([
  z34.number().finite(),
  z34.string().regex(/^[+]?(?:\d+(?:\.\d*)?|\.\d+)(?:mm|cm|m|in|inch|mil|ft|feet)?$/i).transform((value) => value.toLowerCase())
]).pipe(modelLengthSchema).refine(
  (value) => Number.isFinite(value) && value > 0,
  "Length must be finite and positive"
);
var shape26 = {
  iso7040: z34.literal(true).default(true),
  metricSize: nylonLockNutMetricSizeSchema,
  threadPitch: length16.optional(),
  rightHanded: z34.literal(true).default(true),
  threadClass: z34.literal("6H").default("6H"),
  showThreads: z34.boolean().default(true)
};
function validate25(props, context) {
  const expected = nylonLockNutDimensions[props.metricSize].threadPitch;
  if (props.threadPitch !== void 0 && Math.abs(props.threadPitch - expected) > 1e-9)
    context.addIssue({
      code: "custom",
      path: ["threadPitch"],
      message: "ISO 7040 nuts require the selected coarse pitch"
    });
}
function normalize6(props) {
  return {
    ...props,
    threadPitch: nylonLockNutDimensions[props.metricSize].threadPitch
  };
}
var nylonLockNutModelPropsSchema = z34.object(shape26).strict().superRefine(validate25).transform(normalize6);
var nylonLockNutModelDefinitionSchema = z34.object({ fn: z34.literal("nylonlocknut"), ...shape26 }).strict().superRefine(validate25).transform(normalize6);
function getNylonLockNutDimensions(input) {
  const props = nylonLockNutModelPropsSchema.parse(input);
  const d = nylonLockNutDimensions[props.metricSize];
  const acrossCorners = 2 * d.acrossFlats / Math.sqrt(3);
  const boreMinorDiameter = d.diameter - 5 * Math.sqrt(3) * d.threadPitch / 8;
  return {
    ...d,
    acrossCorners,
    boreMinorDiameter,
    faceDiameter: d.acrossFlats,
    outerChamferAngle: 30,
    outerChamferDepth: (acrossCorners - d.acrossFlats) / (2 * Math.sqrt(3)),
    boreChamferAngle: 90,
    boreChamferDepth: (d.mouthDiameter - boreMinorDiameter) / 2,
    threadExitDiameter: d.diameter,
    threadExitChamferDepth: (d.diameter - boreMinorDiameter) / 2,
    collarDiameter: d.acrossFlats,
    collarTopChamfer: d.threadPitch / 4,
    pocketDiameter: d.acrossFlats - 2 * d.threadPitch,
    insertBoreDiameter: d.diameter - d.threadPitch / 4,
    insertBoreChamfer: d.threadPitch / 8,
    insertBottomZ: d.bodyHeight,
    insertTopZ: d.height - d.threadPitch / 4,
    bearingZ: 0,
    topZ: d.height,
    threadDepth: d.bodyHeight
  };
}

// src/models/nylonlocknut/parse-model-string.ts
function parseNylonLockNutModelParams(raw) {
  const tokens = splitModelStringTokens(raw.string);
  if (raw.fn !== "nylonlocknut" || tokens[0]?.toLowerCase() !== "nylonlocknut")
    throw new Error("Expected nylonlocknut without an inline argument");
  const props = { fn: "nylonlocknut" };
  for (const token of tokens.slice(1)) {
    let property;
    let parsed;
    const lower = token.toLowerCase();
    if (/^m\d+(?:\.\d+)?$/i.test(token)) {
      property = "metricSize";
      parsed = `M${token.slice(1)}`;
    } else if (/^threadpitch/i.test(token)) {
      property = "threadPitch";
      parsed = token.slice("threadpitch".length);
    } else if (lower === "iso7040") {
      property = "iso7040";
      parsed = true;
    } else if (/^threadclass\([^()]+\)$/i.test(token)) {
      property = "threadClass";
      parsed = token.slice(token.indexOf("(") + 1, -1).toUpperCase();
    } else if (lower === "righthanded") {
      property = "rightHanded";
      parsed = true;
    } else if (lower === "threads" || lower === "nothreads") {
      property = "showThreads";
      parsed = lower === "threads";
    } else throw new Error(`Unknown nylonlocknut token "${token}"`);
    if (property in props)
      throw new Error(`Duplicate nylonlocknut property "${property}"`);
    props[property] = parsed;
  }
  return nylonLockNutModelDefinitionSchema.parse(props);
}

// src/models/nylonlocknut/register.ts
var model31 = defineModel({
  name: "nylonlocknut",
  schema: nylonLockNutModelDefinitionSchema,
  parse: parseNylonLockNutModelParams
});
function register31(registry2) {
  registry2.register(model31);
}

// src/models/panscrew/schema.ts
import { z as z35 } from "zod";
var positiveModelLengthSchema4 = z35.union([
  z35.number(),
  z35.string().regex(/^(?:\d+(?:\.\d+)?|\.\d+)(?:mm|cm|m|in|inch)?$/i).transform((value) => value.toLowerCase())
]).pipe(modelLengthSchema).refine((value) => value > 0, "Length must be positive");
var panScrewDimensions = {
  M3: {
    diameter: 3,
    threadPitch: 0.5,
    headDiameter: 5.6,
    headHeight: 2.4,
    crownRadius: 5,
    underHeadRadius: 0.1,
    recessNumber: 1,
    recessReferenceDiameter: 3,
    recessPenetration: 1.4,
    maximumThreadLength: 25,
    tipChamferAngle: 45,
    threadFlankAngle: 60,
    tipChamfer: 0.25,
    threadRootDiameter: 2.3865653389860224,
    threadPitchDiameter: 2.6752404735808355,
    recessB: 0.97,
    recessE: 0.435,
    recessG: 1.27,
    recessF: 0.535,
    recessRadius: 0.5,
    recessT1: 0.34,
    recessAlpha: 138,
    recessBeta: 7,
    recessOuterWingAngle: 26.5,
    recessInnerWingAngle: 28,
    recessReferencePlaneHeight: 2.169696007084728
  },
  M4: {
    diameter: 4,
    threadPitch: 0.7,
    headDiameter: 8,
    headHeight: 3.1,
    crownRadius: 6.5,
    underHeadRadius: 0.2,
    recessNumber: 2,
    recessReferenceDiameter: 4.4,
    recessPenetration: 1.9,
    maximumThreadLength: 38,
    tipChamferAngle: 45,
    threadFlankAngle: 60,
    tipChamfer: 0.35,
    threadRootDiameter: 3.141191474580432,
    threadPitchDiameter: 3.5453366630131695,
    recessB: 1.47,
    recessE: 0.815,
    recessG: 2.29,
    recessF: 0.7,
    recessRadius: 0.6,
    recessT1: 0.61,
    recessAlpha: 140,
    recessBeta: 5.75,
    recessOuterWingAngle: 26.5,
    recessInnerWingAngle: 28,
    recessReferencePlaneHeight: 2.7163714733492106
  },
  M5: {
    diameter: 5,
    threadPitch: 0.8,
    headDiameter: 9.5,
    headHeight: 3.7,
    crownRadius: 8,
    underHeadRadius: 0.2,
    recessNumber: 2,
    recessReferenceDiameter: 4.9,
    recessPenetration: 2.4,
    maximumThreadLength: 38,
    tipChamferAngle: 45,
    threadFlankAngle: 60,
    tipChamfer: 0.4,
    threadRootDiameter: 4.018504542377636,
    threadPitchDiameter: 4.480384757729337,
    recessB: 1.47,
    recessE: 0.815,
    recessG: 2.29,
    recessF: 0.7,
    recessRadius: 0.6,
    recessT1: 0.61,
    recessAlpha: 140,
    recessBeta: 5.75,
    recessOuterWingAngle: 26.5,
    recessInnerWingAngle: 28,
    recessReferencePlaneHeight: 3.315608971054121
  },
  M6: {
    diameter: 6,
    threadPitch: 1,
    headDiameter: 12,
    headHeight: 4.6,
    crownRadius: 10,
    underHeadRadius: 0.25,
    recessNumber: 3,
    recessReferenceDiameter: 6.9,
    recessPenetration: 3.1,
    maximumThreadLength: 38,
    tipChamferAngle: 45,
    threadFlankAngle: 60,
    tipChamfer: 0.5,
    threadRootDiameter: 4.773130677972045,
    threadPitchDiameter: 5.350480947161671,
    recessB: 2.41,
    recessE: 2.005,
    recessG: 3.81,
    recessF: 0.825,
    recessRadius: 0.8,
    recessT1: 1.01,
    recessAlpha: 146,
    recessBeta: 5.75,
    recessOuterWingAngle: 26.5,
    recessInnerWingAngle: 28,
    recessReferencePlaneHeight: 3.986026848459362
  }
};
var panScrewMetricSizeSchema = z35.enum(["M3", "M4", "M5", "M6"]);
var panScrewModelPropsShape = {
  iso7045: z35.literal(true).default(true),
  metricSize: panScrewMetricSizeSchema,
  length: positiveModelLengthSchema4,
  fullThread: z35.literal(true).default(true),
  phillips: z35.literal(true).default(true),
  leftHanded: z35.boolean().default(false),
  threadClass: z35.literal("6g").default("6g"),
  male: z35.literal(true).default(true),
  showThreads: z35.boolean().default(true),
  iso4757: z35.literal(true).default(true),
  recessType: z35.literal("H").default("H"),
  diameter: positiveModelLengthSchema4.optional(),
  threadPitch: positiveModelLengthSchema4.optional(),
  headDiameter: positiveModelLengthSchema4.optional(),
  headHeight: positiveModelLengthSchema4.optional(),
  crownRadius: positiveModelLengthSchema4.optional(),
  underHeadRadius: positiveModelLengthSchema4.optional(),
  recessNumber: z35.number().finite().positive().optional(),
  recessReferenceDiameter: positiveModelLengthSchema4.optional(),
  recessPenetration: positiveModelLengthSchema4.optional(),
  maximumThreadLength: positiveModelLengthSchema4.optional(),
  tipChamferAngle: z35.number().finite().positive().optional(),
  threadFlankAngle: z35.number().finite().positive().optional(),
  tipChamfer: positiveModelLengthSchema4.optional(),
  threadRootDiameter: positiveModelLengthSchema4.optional(),
  threadPitchDiameter: positiveModelLengthSchema4.optional(),
  recessB: positiveModelLengthSchema4.optional(),
  recessE: positiveModelLengthSchema4.optional(),
  recessG: positiveModelLengthSchema4.optional(),
  recessF: positiveModelLengthSchema4.optional(),
  recessRadius: positiveModelLengthSchema4.optional(),
  recessT1: positiveModelLengthSchema4.optional(),
  recessAlpha: z35.number().finite().positive().optional(),
  recessBeta: z35.number().finite().positive().optional(),
  recessOuterWingAngle: z35.number().finite().positive().optional(),
  recessInnerWingAngle: z35.number().finite().positive().optional(),
  recessReferencePlaneHeight: positiveModelLengthSchema4.optional()
};
var validatePanScrew = (props, context) => {
  const dimensions5 = panScrewDimensions[props.metricSize];
  for (const key of Object.keys(dimensions5)) {
    if (props[key] !== void 0 && Math.abs(props[key] - dimensions5[key]) > 1e-9) {
      context.addIssue({
        code: "custom",
        path: [key],
        message: `Dimension ${key} contradicts ISO 7045:2011 ${props.metricSize}`
      });
    }
  }
  if (props.length <= dimensions5.underHeadRadius + dimensions5.tipChamfer) {
    context.addIssue({
      code: "custom",
      path: ["length"],
      message: "Length must separate the under-head fillet and fixed tip chamfer"
    });
  }
  if (props.length > dimensions5.maximumThreadLength + 1e-9) {
    context.addIssue({
      code: "custom",
      path: ["length"],
      message: "This contract supports full-thread screws only; length exceeds the pinned thread-length range"
    });
  }
};
var panScrewModelPropsSchema = z35.object(panScrewModelPropsShape).strict().superRefine(validatePanScrew).transform((props) => ({ ...props, ...panScrewDimensions[props.metricSize] }));
var panScrewModelDefinitionSchema = z35.object({
  fn: z35.literal("panscrew"),
  ...panScrewModelPropsShape
}).strict().superRefine(validatePanScrew).transform((props) => ({ ...props, ...panScrewDimensions[props.metricSize] }));

// src/models/panscrew/parse-model-string.ts
var aliases8 = {
  m: "metricSize",
  metricsize: "metricSize",
  l: "length",
  length: "length",
  threadclass: "threadClass",
  diameter: "diameter",
  threadpitch: "threadPitch",
  headdiameter: "headDiameter",
  headheight: "headHeight",
  crownradius: "crownRadius",
  underheadradius: "underHeadRadius",
  recessnumber: "recessNumber",
  recessreferencediameter: "recessReferenceDiameter",
  recesspenetration: "recessPenetration",
  maximumthreadlength: "maximumThreadLength",
  tipchamferangle: "tipChamferAngle",
  threadflankangle: "threadFlankAngle",
  tipchamfer: "tipChamfer",
  threadrootdiameter: "threadRootDiameter",
  threadpitchdiameter: "threadPitchDiameter",
  recessb: "recessB",
  recesse: "recessE",
  recessg: "recessG",
  recessf: "recessF",
  recessradius: "recessRadius",
  recesst1: "recessT1",
  recessalpha: "recessAlpha",
  recessbeta: "recessBeta",
  recessouterwingangle: "recessOuterWingAngle",
  recessinnerwingangle: "recessInnerWingAngle",
  recessreferenceplaneheight: "recessReferencePlaneHeight",
  d: "diameter",
  headh: "headHeight",
  headd: "headDiameter"
};
var selectors3 = /* @__PURE__ */ new Set(["threadClass"]);
var booleanFlags3 = {
  phillips: { property: "phillips", value: true },
  fullthread: { property: "fullThread", value: true },
  male: { property: "male", value: true },
  lefthanded: { property: "leftHanded", value: true },
  righthanded: { property: "leftHanded", value: false }
};
var parsePanScrewModelParams = (raw) => {
  if (raw.fn !== "panscrew")
    throw new Error(`Expected panscrew params, got "${raw.fn}"`);
  const [root, ...tokens] = splitModelStringTokens(raw.string);
  if (root?.toLowerCase() !== "panscrew")
    throw new Error("The panscrew function does not accept an inline value");
  const props = {};
  for (const token of tokens) {
    const flag = token.toLowerCase();
    if (flag === "iso7045" || flag === "iso4757") {
      if (flag in props)
        throw new Error(`Property ${flag} is set more than once`);
      props[flag] = true;
      continue;
    }
    const match = token.match(/^(recesst1)(.*)$/i) ?? token.match(/^([a-z]+)(.*)$/i);
    const key = match?.[1]?.toLowerCase();
    const value = match?.[2];
    let property;
    let parsed;
    if (key && Object.hasOwn(booleanFlags3, key)) {
      if (value !== "") throw new Error(`Flag "${key}" does not accept a value`);
      property = booleanFlags3[key].property;
      parsed = booleanFlags3[key].value;
    } else if (key === "threads" || key === "nothreads") {
      if (value !== "")
        throw new Error(`Token "${key}" does not accept a value`);
      property = "showThreads";
      parsed = key === "threads";
    } else {
      property = key && Object.hasOwn(aliases8, key) ? aliases8[key] : "";
      if (!property || !value)
        throw new Error(`Unknown or missing panscrew token "${token}"`);
      if (selectors3.has(property)) {
        const selector = value.match(/^\(([^()]+)\)$/)?.[1];
        if (!selector)
          throw new Error(`Token "${key}" requires a parenthesized selector`);
        parsed = selector.toLowerCase();
      } else if (property === "metricSize") {
        const size = key === "m" ? value : value.match(/^\((m\d+)\)$/i)?.[1]?.slice(1);
        if (!size || !/^\d+$/.test(size)) throw new Error("Invalid metric size");
        parsed = `M${size}`;
      } else {
        if (!/^(?:\d+(?:\.\d+)?|\.\d+)(?:mm|cm|m|in|inch)?$/i.test(value)) {
          throw new Error(`Invalid dimension token "${token}"`);
        }
        parsed = [
          "recessNumber",
          "tipChamferAngle",
          "threadFlankAngle",
          "recessAlpha",
          "recessBeta",
          "recessOuterWingAngle",
          "recessInnerWingAngle"
        ].includes(property) ? Number(value) : value;
      }
    }
    if (property in props)
      throw new Error(`Property "${property}" is set more than once`);
    props[property] = parsed;
  }
  return panScrewModelDefinitionSchema.parse({ fn: "panscrew", ...props });
};

// src/models/panscrew/register.ts
var model32 = defineModel({
  name: "panscrew",
  schema: panScrewModelDefinitionSchema,
  parse: parsePanScrewModelParams
});
function register32(registry2) {
  registry2.register(model32);
}

// src/models/perforatedangle/schema.ts
import { z as z36 } from "zod";
var shape27 = {
  width: positiveGearLengthSchema,
  height: positiveGearLengthSchema,
  thickness: positiveGearLengthSchema,
  length: positiveGearLengthSchema,
  innerRadius: nonnegativeGearLengthSchema,
  holeCount: z36.number().finite().int().min(1).max(256),
  holeDiameter: positiveGearLengthSchema,
  pitch: positiveGearLengthSchema,
  endOffset: positiveGearLengthSchema,
  legOffset: positiveGearLengthSchema
};
function validate26(p, context) {
  const issue = (message, path) => context.addIssue({ code: "custom", message, path: [path] });
  const largestDimension = Math.max(
    ...Object.values(p).filter(
      (value) => typeof value === "number"
    )
  );
  if (!Number.isFinite((4 * largestDimension) ** 3)) {
    issue(
      "Dimensions must permit finite derived coordinates and volume",
      "width"
    );
    return;
  }
  if (p.innerRadius + p.thickness >= Math.min(p.width, p.height))
    issue("The bend must leave a straight portion on both legs", "innerRadius");
  if (p.legOffset - p.holeDiameter / 2 <= p.innerRadius + p.thickness)
    issue("Leg holes must lie wholly beyond the bend tangents", "legOffset");
  if (p.legOffset + p.holeDiameter / 2 >= Math.min(p.width, p.height))
    issue("Leg holes must leave material at both free edges", "legOffset");
  if (p.pitch <= p.holeDiameter && p.holeCount > 1)
    issue("Hole pitch must leave material between consecutive holes", "pitch");
  if (p.endOffset <= p.holeDiameter / 2)
    issue(
      "The first hole must leave material at the first cut end",
      "endOffset"
    );
  if (p.endOffset + (p.holeCount - 1) * p.pitch + p.holeDiameter / 2 >= p.length)
    issue("The last hole must leave material at the far cut end", "length");
}
var perforatedAngleModelPropsSchema = z36.object(shape27).strict().superRefine(validate26);
var perforatedAngleModelDefinitionSchema = z36.object({ fn: z36.literal("perforatedangle"), ...shape27 }).strict().superRefine(validate26);
function getPerforatedAngleDimensions(input) {
  const p = perforatedAngleModelPropsSchema.parse(input);
  return {
    ...p,
    size: [p.width, p.height, p.length],
    bottomZ: 0,
    topZ: p.length,
    holeCenters: Array.from({ length: p.holeCount }, (_, i) => {
      const z59 = p.endOffset + i * p.pitch;
      return {
        horizontal: [
          p.legOffset - p.width / 2,
          p.thickness / 2 - p.height / 2,
          z59
        ],
        vertical: [
          p.thickness / 2 - p.width / 2,
          p.legOffset - p.height / 2,
          z59
        ]
      };
    })
  };
}

// src/models/perforatedangle/parse-model-string.ts
var aliases9 = {
  w: "width",
  h: "height",
  t: "thickness",
  l: "length",
  innerr: "innerRadius",
  holes: "holeCount",
  hole: "holeDiameter",
  pitch: "pitch",
  end: "endOffset",
  legoffset: "legOffset",
  width: "width",
  height: "height",
  thickness: "thickness",
  length: "length",
  innerradius: "innerRadius",
  holecount: "holeCount",
  holediameter: "holeDiameter",
  endoffset: "endOffset"
};
function parsePerforatedAngleModelParams(raw) {
  const [name, ...tokens] = splitModelStringTokens(raw.string);
  if (raw.fn !== "perforatedangle" || name?.toLowerCase() !== "perforatedangle")
    throw new Error("Expected perforatedangle without inline values");
  const props = { fn: "perforatedangle" };
  for (const token of tokens) {
    const [key, value] = parseGearToken(token);
    if (!Object.hasOwn(aliases9, key) || !value)
      throw new Error(`Unknown or malformed perforatedangle token "${token}"`);
    const property = aliases9[key];
    if (Object.hasOwn(props, property))
      throw new Error(`Repeated perforatedangle property "${property}"`);
    props[property] = ["holeCount"].includes(property) ? parseGearInteger(value, property) : value;
  }
  return perforatedAngleModelDefinitionSchema.parse(props);
}

// src/models/perforatedangle/register.ts
var model33 = defineModel({
  name: "perforatedangle",
  schema: perforatedAngleModelDefinitionSchema,
  parse: parsePerforatedAngleModelParams
});
function register33(registry2) {
  registry2.register(model33);
}

// src/models/perforatedsheet/schema.ts
import { z as z37 } from "zod";
var length17 = z37.union([
  z37.number(),
  z37.string().regex(/^[+]?(?:\d+(?:\.\d*)?|\.\d+)(?:mm|cm|m|in|inch|mil|ft|feet)?$/i).transform((value) => value.toLowerCase())
]).pipe(modelLengthSchema);
var positiveLength11 = length17.refine(
  (value) => value > 0,
  "Length must be positive"
);
var nonnegativeLength5 = length17.refine(
  (value) => value >= 0,
  "Length cannot be negative"
);
var shape28 = {
  length: positiveLength11,
  width: positiveLength11,
  thickness: positiveLength11,
  holeDiameter: positiveLength11,
  pitchX: positiveLength11,
  pitchY: positiveLength11,
  edgeX: positiveLength11,
  edgeY: positiveLength11,
  stagger: nonnegativeLength5.default(0)
};
function validate27(p, context) {
  if (p.holeDiameter >= Math.min(p.pitchX, p.pitchY))
    context.addIssue({
      code: "custom",
      message: "Invalid perforatedsheet dimensions: constraint 1"
    });
  if (2 * p.edgeX > p.length || 2 * p.edgeY > p.width)
    context.addIssue({
      code: "custom",
      message: "Invalid perforatedsheet dimensions: constraint 2"
    });
  if (Math.min(p.edgeX, p.edgeY) <= p.holeDiameter / 2)
    context.addIssue({
      code: "custom",
      message: "Invalid perforatedsheet dimensions: constraint 3"
    });
  if (p.stagger >= p.pitchX)
    context.addIssue({
      code: "custom",
      message: "Invalid perforatedsheet dimensions: constraint 4"
    });
  if (Math.floor((p.length - 2 * p.edgeX) / p.pitchX + 1) * Math.floor((p.width - 2 * p.edgeY) / p.pitchY + 1) > 2500)
    context.addIssue({
      code: "custom",
      message: "Invalid perforatedsheet dimensions: constraint 5"
    });
}
var perforatedSheetModelPropsSchema = z37.object(shape28).strict().superRefine(validate27);
var perforatedSheetModelDefinitionSchema = z37.object({ fn: z37.literal("perforatedsheet"), ...shape28 }).strict().superRefine(validate27);
function getPerforatedSheetDimensions(input) {
  const p = perforatedSheetModelPropsSchema.parse(input);
  return {
    ...p,
    size: [p.length, p.width, p.thickness],
    bottomZ: 0,
    topZ: p.thickness
  };
}

// src/models/perforatedsheet/parse-model-string.ts
var aliases10 = {
  l: "length",
  w: "width",
  t: "thickness",
  hole: "holeDiameter",
  pitchx: "pitchX",
  pitchy: "pitchY",
  edgex: "edgeX",
  edgey: "edgeY",
  stagger: "stagger",
  length: "length",
  width: "width",
  thickness: "thickness",
  holediameter: "holeDiameter"
};
function parsePerforatedSheetModelParams(raw) {
  const [name, ...tokens] = splitModelStringTokens(raw.string);
  if (raw.fn !== "perforatedsheet" || name?.toLowerCase() !== "perforatedsheet")
    throw new Error("Expected perforatedsheet without inline values");
  const props = { fn: "perforatedsheet" };
  for (const token of tokens) {
    const match = token.match(/^([a-z]+)(.*)$/i);
    const key = match?.[1]?.toLowerCase();
    const value = match?.[2];
    if (!key || !Object.hasOwn(aliases10, key) || !value)
      throw new Error(`Unknown or malformed perforatedsheet token "${token}"`);
    const property = aliases10[key];
    if (Object.hasOwn(props, property))
      throw new Error(`Duplicate perforatedsheet property "${property}"`);
    props[property] = value;
  }
  return perforatedSheetModelDefinitionSchema.parse(props);
}

// src/models/perforatedsheet/register.ts
var model34 = defineModel({
  name: "perforatedsheet",
  schema: perforatedSheetModelDefinitionSchema,
  parse: parsePerforatedSheetModelParams
});
function register34(registry2) {
  registry2.register(model34);
}

// src/models/plainbushing/schema.ts
import { z as z38 } from "zod";
var length18 = z38.union([
  z38.number(),
  z38.string().regex(/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:mm|cm|m|in|inch|mil|ft|feet)?$/i).transform((value) => value.toLowerCase())
]).pipe(modelLengthSchema);
var positiveLength12 = length18.refine((value) => value > 0);
var shape29 = {
  innerDiameter: positiveLength12,
  outerDiameter: positiveLength12,
  /** Overall end-plane distance, including the chamfers. */
  length: positiveLength12,
  plainClosed: z38.literal(true).default(true),
  /** Equal axial/radial setbacks of all four 45-degree bore/outside rim chamfers. */
  edgeChamfer: length18.refine((value) => value >= 0).default(0)
};
function validate28(props, context) {
  if (props.outerDiameter <= props.innerDiameter)
    context.addIssue({
      code: "custom",
      path: ["outerDiameter"],
      message: "Outside diameter must exceed the bore diameter"
    });
  else if (props.edgeChamfer >= (props.outerDiameter - props.innerDiameter) / 4)
    context.addIssue({
      code: "custom",
      path: ["edgeChamfer"],
      message: "Inner and outer rim chamfers must leave an annular end face"
    });
  if (props.edgeChamfer >= props.length / 2)
    context.addIssue({
      code: "custom",
      path: ["edgeChamfer"],
      message: "The two end chamfers must leave positive straight bore length"
    });
}
var plainBushingModelPropsSchema = z38.object(shape29).strict().superRefine(validate28);
var plainBushingModelDefinitionSchema = z38.object({ fn: z38.literal("plainbushing"), ...shape29 }).strict().superRefine(validate28);
function getPlainBushingDimensions(input) {
  const props = plainBushingModelPropsSchema.parse(input);
  return {
    innerDiameter: props.innerDiameter,
    outerDiameter: props.outerDiameter,
    length: props.length,
    wallThickness: (props.outerDiameter - props.innerDiameter) / 2,
    endInnerDiameter: props.innerDiameter + 2 * props.edgeChamfer,
    endOuterDiameter: props.outerDiameter - 2 * props.edgeChamfer,
    straightLength: props.length - 2 * props.edgeChamfer
  };
}

// src/models/plainbushing/parse-model-string.ts
var lengths16 = {
  id: "innerDiameter",
  innerdiameter: "innerDiameter",
  od: "outerDiameter",
  outerdiameter: "outerDiameter",
  l: "length",
  length: "length",
  edgechamfer: "edgeChamfer"
};
function parsePlainBushingModelParams(raw) {
  const tokens = splitModelStringTokens(raw.string);
  if (raw.fn !== "plainbushing" || tokens[0]?.toLowerCase() !== "plainbushing")
    throw new Error("Expected plainbushing without an inline value");
  const props = { fn: "plainbushing" };
  for (const token of tokens.slice(1)) {
    const match = token.match(/^([a-z]+)(.*)$/i);
    if (!match) throw new Error(`Invalid plain bushing token "${token}"`);
    const name = match[1].toLowerCase();
    const value = match[2];
    let property;
    let parsed;
    if (Object.hasOwn(lengths16, name)) {
      property = lengths16[name];
      parsed = value;
    } else if (name === "plainclosed") {
      property = "plainClosed";
      if (value !== "") throw new Error("plainclosed is a value-free flag");
      parsed = true;
    } else throw new Error(`Unknown plain bushing token "${token}"`);
    if (Object.hasOwn(props, property))
      throw new Error(
        `Plain bushing property "${property}" is set more than once`
      );
    props[property] = parsed;
  }
  return plainBushingModelDefinitionSchema.parse(props);
}

// src/models/plainbushing/register.ts
var model35 = defineModel({
  name: "plainbushing",
  schema: plainBushingModelDefinitionSchema,
  parse: parsePlainBushingModelParams
});
function register35(registry2) {
  registry2.register(model35);
}

// src/models/pushfitplug/schema.ts
import { z as z39 } from "zod";
var length19 = z39.union([
  z39.number(),
  z39.string().regex(/^[+]?(?:\d+(?:\.\d*)?|\.\d+)(?:mm|cm|m|in|inch|mil|ft|feet)?$/i).transform((value) => value.toLowerCase())
]).pipe(modelLengthSchema);
var positiveLength13 = length19.refine(
  (value) => value > 0,
  "Length must be positive"
);
var shape30 = {
  tubeDiameter: positiveLength13,
  length: positiveLength13,
  headDiameter: positiveLength13,
  headThickness: positiveLength13
};
function validate29(p, context) {
  if (p.headDiameter <= p.tubeDiameter)
    context.addIssue({
      code: "custom",
      message: "Invalid pushfitplug dimensions: constraint 1"
    });
  if (p.headThickness >= p.length)
    context.addIssue({
      code: "custom",
      message: "Invalid pushfitplug dimensions: constraint 2"
    });
}
var pushFitPlugModelPropsSchema = z39.object(shape30).strict().superRefine(validate29);
var pushFitPlugModelDefinitionSchema = z39.object({ fn: z39.literal("pushfitplug"), ...shape30 }).strict().superRefine(validate29);
function getPushFitPlugDimensions(input) {
  const p = pushFitPlugModelPropsSchema.parse(input);
  return {
    ...p,
    size: [p.headDiameter, p.headDiameter, p.length],
    bottomZ: 0,
    topZ: p.length
  };
}

// src/models/pushfitplug/parse-model-string.ts
var aliases11 = {
  tubeod: "tubeDiameter",
  l: "length",
  headod: "headDiameter",
  headt: "headThickness",
  tubediameter: "tubeDiameter",
  length: "length",
  headdiameter: "headDiameter",
  headthickness: "headThickness"
};
function parsePushFitPlugModelParams(raw) {
  const [name, ...tokens] = splitModelStringTokens(raw.string);
  if (raw.fn !== "pushfitplug" || name?.toLowerCase() !== "pushfitplug")
    throw new Error("Expected pushfitplug without inline values");
  const props = { fn: "pushfitplug" };
  for (const token of tokens) {
    const match = token.match(/^([a-z]+)(.*)$/i);
    const key = match?.[1]?.toLowerCase();
    const value = match?.[2];
    if (!key || !Object.hasOwn(aliases11, key) || !value)
      throw new Error(`Unknown or malformed pushfitplug token "${token}"`);
    const property = aliases11[key];
    if (Object.hasOwn(props, property))
      throw new Error(`Duplicate pushfitplug property "${property}"`);
    props[property] = value;
  }
  return pushFitPlugModelDefinitionSchema.parse(props);
}

// src/models/pushfitplug/register.ts
var model36 = defineModel({
  name: "pushfitplug",
  schema: pushFitPlugModelDefinitionSchema,
  parse: parsePushFitPlugModelParams
});
function register36(registry2) {
  registry2.register(model36);
}

// src/models/rectangularbar/schema.ts
import { z as z40 } from "zod";
var length20 = z40.union([
  z40.number(),
  z40.string().regex(/^[+]?(?:\d+(?:\.\d*)?|\.\d+)(?:mm|cm|m|in|inch|mil|ft|feet)?$/i).transform((value) => value.toLowerCase())
]).pipe(modelLengthSchema);
var positiveLength14 = length20.refine(
  (value) => value > 0,
  "Length must be positive"
);
var nonnegativeLength6 = length20.refine(
  (value) => value >= 0,
  "Length cannot be negative"
);
var shape31 = {
  width: positiveLength14,
  height: positiveLength14,
  length: positiveLength14,
  cornerRadius: nonnegativeLength6.default(0)
};
function validate30(p, context) {
  if (p.cornerRadius * 2 >= Math.min(p.width, p.height))
    context.addIssue({
      code: "custom",
      message: "Invalid rectangularbar dimensions: constraint 1"
    });
}
var rectangularBarModelPropsSchema = z40.object(shape31).strict().superRefine(validate30);
var rectangularBarModelDefinitionSchema = z40.object({ fn: z40.literal("rectangularbar"), ...shape31 }).strict().superRefine(validate30);
function getRectangularBarDimensions(input) {
  const p = rectangularBarModelPropsSchema.parse(input);
  return {
    ...p,
    size: [p.width, p.height, p.length],
    bottomZ: 0,
    topZ: p.length
  };
}

// src/models/rectangularbar/parse-model-string.ts
var aliases12 = {
  w: "width",
  h: "height",
  l: "length",
  cornerr: "cornerRadius",
  width: "width",
  height: "height",
  length: "length",
  cornerradius: "cornerRadius"
};
function parseRectangularBarModelParams(raw) {
  const [name, ...tokens] = splitModelStringTokens(raw.string);
  if (raw.fn !== "rectangularbar" || name?.toLowerCase() !== "rectangularbar")
    throw new Error("Expected rectangularbar without inline values");
  const props = { fn: "rectangularbar" };
  for (const token of tokens) {
    const match = token.match(/^([a-z]+)(.*)$/i);
    const key = match?.[1]?.toLowerCase();
    const value = match?.[2];
    if (!key || !Object.hasOwn(aliases12, key) || !value)
      throw new Error(`Unknown or malformed rectangularbar token "${token}"`);
    const property = aliases12[key];
    if (Object.hasOwn(props, property))
      throw new Error(`Duplicate rectangularbar property "${property}"`);
    props[property] = value;
  }
  return rectangularBarModelDefinitionSchema.parse(props);
}

// src/models/rectangularbar/register.ts
var model37 = defineModel({
  name: "rectangularbar",
  schema: rectangularBarModelDefinitionSchema,
  parse: parseRectangularBarModelParams
});
function register37(registry2) {
  registry2.register(model37);
}

// src/models/rectangulargasket/schema.ts
import { z as z41 } from "zod";
var length21 = z41.union([
  z41.number(),
  z41.string().regex(
    /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:mm|cm|m|in|inch|mil|ft|feet)?$/i,
    "Expected a complete numeric length with an optional unit"
  ).transform((value) => value.toLowerCase())
]).pipe(modelLengthSchema);
var positiveLength15 = length21.refine(
  (value) => value > 0,
  "Length must be positive"
);
var nonnegativeLength7 = length21.refine(
  (value) => value >= 0,
  "Length cannot be negative"
);
var shape32 = {
  width: positiveLength15,
  height: positiveLength15,
  border: positiveLength15,
  thickness: positiveLength15,
  cornerRadius: nonnegativeLength7.default(0),
  flatFrame: z41.literal(true).default(true)
};
function validate31(p, context) {
  const issue = (message, path) => context.addIssue({ code: "custom", message, path: [path] });
  if (2 * p.border >= Math.min(p.width, p.height))
    issue(
      "The border must leave a positive-width and positive-height opening",
      "border"
    );
  if (2 * p.cornerRadius >= Math.min(p.width, p.height))
    issue(
      "Outside corner radius must be smaller than half the short side",
      "cornerRadius"
    );
  if (!Number.isFinite(
    8 * Math.max(p.width, p.height, p.border, p.thickness, p.cornerRadius) ** 3
  ))
    issue("Dimensions exceed finite derived geometry limits", "width");
}
var rectangularGasketModelPropsSchema = z41.object(shape32).strict().superRefine(validate31);
var rectangularGasketModelDefinitionSchema = z41.object({ fn: z41.literal("rectangulargasket"), ...shape32 }).strict().superRefine(validate31);
function getRectangularGasketDimensions(input) {
  const p = rectangularGasketModelPropsSchema.parse(input);
  return {
    ...p,
    size: [p.width, p.height, p.thickness],
    bottomZ: 0,
    topZ: p.thickness,
    innerWidth: p.width - 2 * p.border,
    innerHeight: p.height - 2 * p.border,
    innerCornerRadius: Math.max(0, p.cornerRadius - p.border),
    nominalVolume: (p.width * p.height - (4 - Math.PI) * p.cornerRadius ** 2 - ((p.width - 2 * p.border) * (p.height - 2 * p.border) - (4 - Math.PI) * Math.max(0, p.cornerRadius - p.border) ** 2)) * p.thickness
  };
}

// src/models/rectangulargasket/parse-model-string.ts
var lengths17 = {
  w: "width",
  h: "height",
  border: "border",
  t: "thickness",
  cornerr: "cornerRadius",
  width: "width",
  height: "height",
  thickness: "thickness",
  cornerradius: "cornerRadius"
};
var flags7 = { flatframe: "flatFrame" };
var integers2 = {};
var tuples2 = {};
function parseRectangularGasketModelParams(raw) {
  const [name, ...tokens] = splitModelStringTokens(raw.string);
  if (raw.fn !== "rectangulargasket" || name?.toLowerCase() !== "rectangulargasket")
    throw new Error("Expected rectangulargasket without inline values");
  const props = { fn: "rectangulargasket" };
  const assign = (property, value) => {
    if (Object.hasOwn(props, property))
      throw new Error(`Duplicate rectangulargasket property "${property}"`);
    props[property] = value;
  };
  for (const token of tokens) {
    const match = token.match(/^([a-z]+)(.*)$/i);
    if (!match) throw new Error(`Malformed rectangulargasket token "${token}"`);
    const key = match[1].toLowerCase(), value = match[2];
    if (Object.hasOwn(lengths17, key) && value) assign(lengths17[key], value);
    else if (Object.hasOwn(flags7, key) && !value) assign(flags7[key], true);
    else if (Object.hasOwn(integers2, key) && /^\d+$/.test(value))
      assign(integers2[key], Number(value));
    else if (Object.hasOwn(tuples2, key)) {
      const pair = value.match(/^\(([^(),]+),([^(),]+)\)$/);
      if (!pair)
        throw new Error(`Token "${key}" requires two parenthesized lengths`);
      assign(tuples2[key][0], pair[1].trim());
      assign(tuples2[key][1], pair[2].trim());
    } else
      throw new Error(`Unknown or malformed rectangulargasket token "${token}"`);
  }
  return rectangularGasketModelDefinitionSchema.parse(props);
}

// src/models/rectangulargasket/register.ts
var model38 = defineModel({
  name: "rectangulargasket",
  schema: rectangularGasketModelDefinitionSchema,
  parse: parseRectangularGasketModelParams
});
function register38(registry2) {
  registry2.register(model38);
}

// src/models/rectangulartube/schema.ts
import { z as z42 } from "zod";
var length22 = z42.union([
  z42.number(),
  z42.string().regex(/^[+]?(?:\d+(?:\.\d*)?|\.\d+)(?:mm|cm|m|in|inch|mil|ft|feet)?$/i).transform((value) => value.toLowerCase())
]).pipe(modelLengthSchema);
var positiveLength16 = length22.refine(
  (value) => value > 0,
  "Length must be positive"
);
var nonnegativeLength8 = length22.refine(
  (value) => value >= 0,
  "Length cannot be negative"
);
var shape33 = {
  width: positiveLength16,
  height: positiveLength16,
  wallThickness: positiveLength16,
  length: positiveLength16,
  outerRadius: nonnegativeLength8.default(0),
  innerRadius: nonnegativeLength8.default(0)
};
function validate32(p, context) {
  if (2 * p.wallThickness >= Math.min(p.width, p.height))
    context.addIssue({
      code: "custom",
      message: "Invalid rectangulartube dimensions: constraint 1"
    });
  if (2 * p.outerRadius >= Math.min(p.width, p.height))
    context.addIssue({
      code: "custom",
      message: "Invalid rectangulartube dimensions: constraint 2"
    });
  if (2 * p.innerRadius >= Math.min(p.width, p.height) - 2 * p.wallThickness)
    context.addIssue({
      code: "custom",
      message: "Invalid rectangulartube dimensions: constraint 3"
    });
  if (p.wallThickness <= (1 - Math.SQRT1_2) * (p.outerRadius - p.innerRadius))
    context.addIssue({
      code: "custom",
      message: "Invalid rectangulartube dimensions: constraint 4"
    });
}
var rectangularTubeModelPropsSchema = z42.object(shape33).strict().superRefine(validate32);
var rectangularTubeModelDefinitionSchema = z42.object({ fn: z42.literal("rectangulartube"), ...shape33 }).strict().superRefine(validate32);
function getRectangularTubeDimensions(input) {
  const p = rectangularTubeModelPropsSchema.parse(input);
  return {
    ...p,
    size: [p.width, p.height, p.length],
    bottomZ: 0,
    topZ: p.length
  };
}

// src/models/rectangulartube/parse-model-string.ts
var aliases13 = {
  w: "width",
  h: "height",
  wall: "wallThickness",
  l: "length",
  outerr: "outerRadius",
  innerr: "innerRadius",
  width: "width",
  height: "height",
  wallthickness: "wallThickness",
  length: "length",
  outerradius: "outerRadius",
  innerradius: "innerRadius"
};
function parseRectangularTubeModelParams(raw) {
  const [name, ...tokens] = splitModelStringTokens(raw.string);
  if (raw.fn !== "rectangulartube" || name?.toLowerCase() !== "rectangulartube")
    throw new Error("Expected rectangulartube without inline values");
  const props = { fn: "rectangulartube" };
  for (const token of tokens) {
    const match = token.match(/^([a-z]+)(.*)$/i);
    const key = match?.[1]?.toLowerCase();
    const value = match?.[2];
    if (!key || !Object.hasOwn(aliases13, key) || !value)
      throw new Error(`Unknown or malformed rectangulartube token "${token}"`);
    const property = aliases13[key];
    if (Object.hasOwn(props, property))
      throw new Error(`Duplicate rectangulartube property "${property}"`);
    props[property] = value;
  }
  return rectangularTubeModelDefinitionSchema.parse(props);
}

// src/models/rectangulartube/register.ts
var model39 = defineModel({
  name: "rectangulartube",
  schema: rectangularTubeModelDefinitionSchema,
  parse: parseRectangularTubeModelParams
});
function register39(registry2) {
  registry2.register(model39);
}

// src/models/rigidcoupler/schema.ts
import { z as z43 } from "zod";
var length23 = z43.union([
  z43.number().finite(),
  z43.string().regex(
    /^[+]?(?:\d+(?:\.\d*)?|\.\d+)(?:mm|cm|m|in|inch|mil|ft|feet)?$/i,
    "Expected a complete length with a supported unit"
  ).transform((value) => value.toLowerCase())
]).pipe(modelLengthSchema);
var positive6 = length23.refine((value) => value > 0, "Length must be positive");
var nonnegative5 = length23.refine(
  (value) => value >= 0,
  "Length cannot be negative"
);
var shape34 = {
  boreDiameter: positive6,
  outerDiameter: positive6,
  boreBDiameter: positive6.optional(),
  length: positive6,
  screwCount: z43.literal(4).default(4),
  screwEndOffset: positive6.optional(),
  screwAngle: z43.number().finite().default(0),
  setScrew: z43.literal(true).default(true),
  metricSize: metricBoltSizeSchema,
  threadPitch: positive6.optional(),
  leftHanded: z43.boolean().default(false),
  threadClass: z43.literal("6H").default("6H"),
  chamfer: nonnegative5.default(0)
};
function resolve6(props) {
  const threadPitch = props.threadPitch ?? hexSocketBoltDimensions[props.metricSize].threadPitch;
  return {
    ...props,
    threadPitch,
    boreBDiameter: props.boreBDiameter ?? props.boreDiameter,
    screwEndOffset: props.screwEndOffset ?? props.length / 4,
    screwAngle: (props.screwAngle % 360 + 360) % 360
  };
}
function validate33(props, context) {
  const p = resolve6(props);
  const issue = (message) => context.addIssue({ code: "custom", message });
  const diameter = hexSocketBoltDimensions[p.metricSize].diameter;
  if (!Number.isFinite(p.outerDiameter ** 2))
    issue("Derived dimensions must be finite");
  const wall = (p.outerDiameter - p.boreDiameter) / 2;
  if (wall <= 0) issue("Outer diameter must exceed the bore diameter");
  if (p.threadPitch >= diameter)
    issue("Thread pitch must be smaller than its nominal diameter");
  const minimumWall = (p.outerDiameter - Math.max(p.boreDiameter, p.boreBDiameter)) / 2;
  if (minimumWall <= 0)
    issue("Both bores must be smaller than the outer diameter");
  if (Math.SQRT2 * diameter >= Math.min(p.boreDiameter, p.boreBDiameter))
    issue(
      "Both bores must separate the perpendicular screw holes with material"
    );
  if (p.chamfer >= minimumWall / 2 || p.chamfer >= p.length / 2)
    issue("Chamfer must leave material between the bore and exterior");
  if (p.screwEndOffset - diameter / 2 <= p.chamfer)
    issue("Screw holes must clear the end chamfers");
  if (p.length - 2 * p.screwEndOffset <= diameter)
    issue("Each end must have a separate, nonintersecting screw-hole plane");
}
var rigidCouplerModelPropsSchema = z43.object(shape34).strict().superRefine(validate33).transform(resolve6);
var rigidCouplerModelDefinitionSchema = z43.object({ fn: z43.literal("rigidcoupler"), ...shape34 }).strict().superRefine(validate33).transform((props) => ({ fn: props.fn, ...resolve6(props) }));
function getRigidCouplerDimensions(input) {
  const p = rigidCouplerModelPropsSchema.parse(input);
  const threadDiameter = hexSocketBoltDimensions[p.metricSize].diameter;
  const radius = p.outerDiameter / 2;
  const screwHoles = [
    { bore: p.boreDiameter, z: p.screwEndOffset, angle: p.screwAngle },
    { bore: p.boreDiameter, z: p.screwEndOffset, angle: p.screwAngle + 90 },
    {
      bore: p.boreBDiameter,
      z: p.length - p.screwEndOffset,
      angle: p.screwAngle
    },
    {
      bore: p.boreBDiameter,
      z: p.length - p.screwEndOffset,
      angle: p.screwAngle + 90
    }
  ].map((hole) => {
    const angle = hole.angle * Math.PI / 180;
    return {
      start: [
        radius * Math.cos(angle),
        radius * Math.sin(angle),
        hole.z
      ],
      direction: [-Math.cos(angle), -Math.sin(angle), 0],
      diameter: threadDiameter,
      depth: radius - Math.sqrt((hole.bore / 2) ** 2 - (threadDiameter / 2) ** 2),
      threadPitch: p.threadPitch,
      leftHanded: p.leftHanded,
      threadGender: "female",
      threadClass: p.threadClass
    };
  });
  return {
    threadDiameter,
    boreADepth: p.length / 2,
    boreBDepth: p.length / 2,
    screwHoles
  };
}

// src/models/rigidcoupler/parse-model-string.ts
var tokenProperties2 = {
  bore: "boreDiameter",
  od: "outerDiameter",
  m: "metricSize",
  threadpitch: "threadPitch",
  threadclass: "threadClass",
  chamfer: "chamfer",
  boreb: "boreBDiameter",
  l: "length",
  length: "length",
  screwcount: "screwCount",
  screwendoffset: "screwEndOffset",
  screwangle: "screwAngle"
};
function parseRigidCouplerModelParams(raw) {
  const tokens = splitModelStringTokens(raw.string);
  if (raw.fn !== "rigidcoupler" || tokens[0]?.toLowerCase() !== "rigidcoupler")
    throw new Error("Expected an unadorned rigidcoupler function");
  const props = {};
  for (const token of tokens.slice(1)) {
    const match = token.match(/^([a-z]+)(.*)$/i);
    const name = match?.[1]?.toLowerCase() ?? "";
    const value = match?.[2] ?? "";
    if (["setscrew", "lefthanded", "righthanded"].includes(name)) {
      if (value) throw new Error(`Flag "${name}" does not take a value`);
      const property2 = name === "setscrew" ? "setScrew" : "leftHanded";
      if (property2 in props)
        throw new Error(
          `Duplicate or conflicting rigidcoupler flag "${property2}"`
        );
      props[property2] = name !== "righthanded";
      continue;
    }
    const property = tokenProperties2[name];
    if (!property) throw new Error(`Unknown rigidcoupler token "${token}"`);
    if (property in props)
      throw new Error(`Duplicate rigidcoupler property "${property}"`);
    if (!value) throw new Error(`Token "${name}" requires a value`);
    if (property === "threadClass") {
      const argument = value.match(/^\(([^()]+)\)$/);
      if (!argument)
        throw new Error(`Token "${name}" requires one parenthesized argument`);
      props[property] = argument[1].toUpperCase();
    } else if (property === "metricSize") {
      if (!/^\d+(?:\.\d+)?$/.test(value))
        throw new Error("m requires a unitless metric designation");
      props[property] = `M${value}`;
    } else if (property === "screwCount") {
      if (!/^\d+$/.test(value))
        throw new Error("screwcount requires a unitless integer");
      props[property] = Number(value);
    } else if (property === "screwAngle") {
      if (!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:deg)?$/i.test(value))
        throw new Error("screwangle requires an angle in degrees");
      props[property] = Number(value.replace(/deg$/i, ""));
    } else {
      props[property] = value;
    }
  }
  return rigidCouplerModelDefinitionSchema.parse({
    fn: "rigidcoupler",
    ...props
  });
}

// src/models/rigidcoupler/register.ts
var model40 = defineModel({
  name: "rigidcoupler",
  schema: rigidCouplerModelDefinitionSchema,
  parse: parseRigidCouplerModelParams
});
function register40(registry2) {
  registry2.register(model40);
}

// src/models/setscrew/schema.ts
import { z as z44 } from "zod";
var positiveLength17 = z44.union([
  z44.number(),
  z44.string().regex(/^(?:\d+(?:\.\d+)?|\.\d+)(?:mm|cm|m|in|inch)?$/i).transform((value) => value.toLowerCase())
]).pipe(modelLengthSchema).refine((value) => value > 0, "Length must be positive");
var setscrewDimensions = {
  M3: {
    diameter: 3,
    threadPitch: 0.5,
    socketAcrossFlats: 1.5,
    socketDepth: 2,
    cupDiameter: 1.4,
    cupDepth: 0.40414518843273806,
    pointTaperLength: 0.8,
    mouthChamfer: 0.25,
    threadRootDiameter: 2.3865653389860224,
    threadPitchDiameter: 2.6752404735808355
  },
  M4: {
    diameter: 4,
    threadPitch: 0.7,
    socketAcrossFlats: 2,
    socketDepth: 2.5,
    cupDiameter: 2,
    cupDepth: 0.5773502691896258,
    pointTaperLength: 1,
    mouthChamfer: 0.35,
    threadRootDiameter: 3.141191474580432,
    threadPitchDiameter: 3.5453366630131695
  },
  M5: {
    diameter: 5,
    threadPitch: 0.8,
    socketAcrossFlats: 2.5,
    socketDepth: 3,
    cupDiameter: 2.5,
    cupDepth: 0.7216878364870323,
    pointTaperLength: 1.25,
    mouthChamfer: 0.4,
    threadRootDiameter: 4.018504542377636,
    threadPitchDiameter: 4.480384757729337
  },
  M6: {
    diameter: 6,
    threadPitch: 1,
    socketAcrossFlats: 3,
    socketDepth: 3.5,
    cupDiameter: 3,
    cupDepth: 0.8660254037844387,
    pointTaperLength: 1.5,
    mouthChamfer: 0.5,
    threadRootDiameter: 4.773130677972045,
    threadPitchDiameter: 5.350480947161671
  }
};
var setscrewMetricSizeSchema = z44.enum(["M3", "M4", "M5", "M6"]);
var shape35 = {
  iso4029: z44.literal(true).default(true),
  metricSize: setscrewMetricSizeSchema,
  length: positiveLength17,
  hexSocket: z44.literal(true).default(true),
  cupPoint: z44.literal(true).default(true),
  leftHand: z44.boolean().default(false),
  showThreads: z44.boolean().default(true),
  diameter: positiveLength17.optional(),
  threadPitch: positiveLength17.optional(),
  socketAcrossFlats: positiveLength17.optional(),
  socketDepth: positiveLength17.optional(),
  cupDiameter: positiveLength17.optional(),
  cupDepth: positiveLength17.optional(),
  pointTaperLength: positiveLength17.optional(),
  mouthChamfer: positiveLength17.optional(),
  threadRootDiameter: positiveLength17.optional(),
  threadPitchDiameter: positiveLength17.optional()
};
var validate34 = (props, context) => {
  const dimensions5 = setscrewDimensions[props.metricSize];
  for (const key of Object.keys(dimensions5)) {
    if (props[key] !== void 0 && Math.abs(props[key] - dimensions5[key]) > 1e-9)
      context.addIssue({
        code: "custom",
        path: [key],
        message: `Dimension ${key} contradicts ISO 4029:2003 ${props.metricSize}`
      });
  }
  if (props.length <= dimensions5.socketDepth + dimensions5.cupDepth + dimensions5.pointTaperLength)
    context.addIssue({
      code: "custom",
      path: ["length"],
      message: "Length must leave material between fixed end features"
    });
};
var setscrewModelPropsSchema = z44.object(shape35).strict().superRefine(validate34).transform((props) => ({ ...props, ...setscrewDimensions[props.metricSize] }));
var setscrewModelDefinitionSchema = z44.object({ fn: z44.literal("setscrew"), ...shape35 }).strict().superRefine(validate34).transform((props) => ({ ...props, ...setscrewDimensions[props.metricSize] }));

// src/models/setscrew/parse-model-string.ts
var aliases14 = {
  m: "metricSize",
  metricsize: "metricSize",
  l: "length",
  length: "length",
  d: "diameter",
  af: "socketAcrossFlats",
  diameter: "diameter",
  threadpitch: "threadPitch",
  socketacrossflats: "socketAcrossFlats",
  socketdepth: "socketDepth",
  cupdiameter: "cupDiameter",
  cupdepth: "cupDepth",
  pointtaperlength: "pointTaperLength",
  mouthchamfer: "mouthChamfer",
  threadrootdiameter: "threadRootDiameter",
  threadpitchdiameter: "threadPitchDiameter"
};
var flags8 = {
  hexsocket: "hexSocket",
  cuppoint: "cupPoint",
  lefthanded: "leftHand",
  righthanded: "leftHand",
  threads: "showThreads",
  nothreads: "showThreads"
};
function parseSetScrewModelParams(raw) {
  if (raw.fn !== "setscrew") throw new Error("Expected setscrew params");
  const [root, ...tokens] = splitModelStringTokens(raw.string);
  if (root?.toLowerCase() !== "setscrew")
    throw new Error("The setscrew function does not accept an inline value");
  const props = {};
  for (const token of tokens) {
    if (token.toLowerCase() === "iso4029") {
      if ("iso4029" in props)
        throw new Error("Property iso4029 is set more than once");
      props.iso4029 = true;
      continue;
    }
    const match = token.match(/^([a-z]+)(.*)$/i);
    const key = match?.[1]?.toLowerCase() ?? "";
    const value = match?.[2] ?? "";
    let property;
    let parsed;
    if (flags8[key]) {
      if (value) throw new Error(`Flag ${key} does not accept a value`);
      property = flags8[key];
      parsed = !["righthanded", "nothreads"].includes(key);
    } else {
      property = aliases14[key] ?? "";
      if (!property || !value)
        throw new Error(`Unknown or missing setscrew token ${token}`);
      if (property === "metricSize") {
        const size = key === "m" ? value : value.match(/^\((m\d+)\)$/i)?.[1]?.slice(1);
        if (!size || !/^\d+$/.test(size)) throw new Error("Invalid metric size");
        parsed = `M${size}`;
      } else {
        if (!/^(?:\d+(?:\.\d+)?|\.\d+)(?:mm|cm|m|in|inch)?$/i.test(value))
          throw new Error(`Invalid dimension token ${token}`);
        if (property.endsWith("Angle")) {
          if (!/^(?:\d+(?:\.\d+)?|\.\d+)$/.test(value))
            throw new Error("Angles require unitless degrees");
          parsed = Number(value);
        } else parsed = value;
      }
    }
    if (property in props)
      throw new Error(`Property ${property} is set more than once`);
    props[property] = parsed;
  }
  return setscrewModelDefinitionSchema.parse({ fn: "setscrew", ...props });
}

// src/models/setscrew/register.ts
var model41 = defineModel({
  name: "setscrew",
  schema: setscrewModelDefinitionSchema,
  parse: parseSetScrewModelParams
});
function register41(registry2) {
  registry2.register(model41);
}

// src/models/shaftcollar/schema.ts
import { z as z45 } from "zod";
var length24 = z45.union([
  z45.number().finite(),
  z45.string().regex(
    /^[+]?(?:\d+(?:\.\d*)?|\.\d+)(?:mm|cm|m|in|inch|mil|ft|feet)?$/i,
    "Expected a complete length with a supported unit"
  ).transform((value) => value.toLowerCase())
]).pipe(modelLengthSchema);
var positive7 = length24.refine((value) => value > 0, "Length must be positive");
var nonnegative6 = length24.refine(
  (value) => value >= 0,
  "Length cannot be negative"
);
var shape36 = {
  boreDiameter: positive7,
  outerDiameter: positive7,
  width: positive7,
  screwZ: positive7.optional(),
  screwAngle: z45.number().finite().default(0),
  setScrew: z45.literal(true).default(true),
  metricSize: metricBoltSizeSchema,
  threadPitch: positive7.optional(),
  leftHanded: z45.boolean().default(false),
  threadClass: z45.literal("6H").default("6H"),
  chamfer: nonnegative6.default(0)
};
function resolve7(props) {
  const threadPitch = props.threadPitch ?? hexSocketBoltDimensions[props.metricSize].threadPitch;
  return {
    ...props,
    threadPitch,
    screwZ: props.screwZ ?? props.width / 2,
    screwAngle: (props.screwAngle % 360 + 360) % 360
  };
}
function validate35(props, context) {
  const p = resolve7(props);
  const issue = (message) => context.addIssue({ code: "custom", message });
  const diameter = hexSocketBoltDimensions[p.metricSize].diameter;
  if (!Number.isFinite(p.outerDiameter ** 2))
    issue("Derived dimensions must be finite");
  const wall = (p.outerDiameter - p.boreDiameter) / 2;
  if (wall <= 0) issue("Outer diameter must exceed the bore diameter");
  if (p.threadPitch >= diameter)
    issue("Thread pitch must be smaller than its nominal diameter");
  if (diameter >= p.boreDiameter)
    issue("Thread diameter must be smaller than the shaft bore");
  if (p.chamfer >= wall / 2 || p.chamfer >= p.width / 2)
    issue("Chamfer must leave material between the bore and exterior");
  if (p.screwZ - diameter / 2 <= p.chamfer || p.screwZ + diameter / 2 >= p.width - p.chamfer)
    issue("Screw hole must clear both end faces and chamfers");
}
var shaftCollarModelPropsSchema = z45.object(shape36).strict().superRefine(validate35).transform(resolve7);
var shaftCollarModelDefinitionSchema = z45.object({ fn: z45.literal("shaftcollar"), ...shape36 }).strict().superRefine(validate35).transform((props) => ({ fn: props.fn, ...resolve7(props) }));
function getShaftCollarDimensions(input) {
  const p = shaftCollarModelPropsSchema.parse(input);
  const threadDiameter = hexSocketBoltDimensions[p.metricSize].diameter;
  const radius = p.outerDiameter / 2;
  const angle = p.screwAngle * Math.PI / 180;
  return {
    threadDiameter,
    wallThickness: (p.outerDiameter - p.boreDiameter) / 2,
    screwHole: {
      start: [
        radius * Math.cos(angle),
        radius * Math.sin(angle),
        p.screwZ
      ],
      direction: [-Math.cos(angle), -Math.sin(angle), 0],
      diameter: threadDiameter,
      depth: radius - Math.sqrt((p.boreDiameter / 2) ** 2 - (threadDiameter / 2) ** 2),
      threadPitch: p.threadPitch,
      leftHanded: p.leftHanded,
      threadGender: "female",
      threadClass: p.threadClass
    }
  };
}

// src/models/shaftcollar/parse-model-string.ts
var tokenProperties3 = {
  bore: "boreDiameter",
  od: "outerDiameter",
  m: "metricSize",
  threadpitch: "threadPitch",
  threadclass: "threadClass",
  chamfer: "chamfer",
  w: "width",
  width: "width",
  screwz: "screwZ",
  screwangle: "screwAngle"
};
function parseShaftCollarModelParams(raw) {
  const tokens = splitModelStringTokens(raw.string);
  if (raw.fn !== "shaftcollar" || tokens[0]?.toLowerCase() !== "shaftcollar")
    throw new Error("Expected an unadorned shaftcollar function");
  const props = {};
  for (const token of tokens.slice(1)) {
    const match = token.match(/^([a-z]+)(.*)$/i);
    const name = match?.[1]?.toLowerCase() ?? "";
    const value = match?.[2] ?? "";
    if (["setscrew", "lefthanded", "righthanded"].includes(name)) {
      if (value) throw new Error(`Flag "${name}" does not take a value`);
      const property2 = name === "setscrew" ? "setScrew" : "leftHanded";
      if (property2 in props)
        throw new Error(
          `Duplicate or conflicting shaftcollar flag "${property2}"`
        );
      props[property2] = name !== "righthanded";
      continue;
    }
    const property = tokenProperties3[name];
    if (!property) throw new Error(`Unknown shaftcollar token "${token}"`);
    if (property in props)
      throw new Error(`Duplicate shaftcollar property "${property}"`);
    if (!value) throw new Error(`Token "${name}" requires a value`);
    if (property === "threadClass") {
      const argument = value.match(/^\(([^()]+)\)$/);
      if (!argument)
        throw new Error(`Token "${name}" requires one parenthesized argument`);
      props[property] = argument[1].toUpperCase();
    } else if (property === "metricSize") {
      if (!/^\d+(?:\.\d+)?$/.test(value))
        throw new Error("m requires a unitless metric designation");
      props[property] = `M${value}`;
    } else if (property === "screwAngle") {
      if (!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:deg)?$/i.test(value))
        throw new Error("screwangle requires an angle in degrees");
      props[property] = Number(value.replace(/deg$/i, ""));
    } else {
      props[property] = value;
    }
  }
  return shaftCollarModelDefinitionSchema.parse({ fn: "shaftcollar", ...props });
}

// src/models/shaftcollar/register.ts
var model42 = defineModel({
  name: "shaftcollar",
  schema: shaftCollarModelDefinitionSchema,
  parse: parseShaftCollarModelParams
});
function register42(registry2) {
  registry2.register(model42);
}

// src/models/slottedchannel/schema.ts
import { z as z46 } from "zod";
var shape37 = {
  width: positiveGearLengthSchema,
  height: positiveGearLengthSchema,
  thickness: positiveGearLengthSchema,
  innerRadius: nonnegativeGearLengthSchema,
  length: positiveGearLengthSchema,
  slotCount: z46.number().finite().int().min(1).max(256),
  slotWidth: positiveGearLengthSchema,
  slotLength: positiveGearLengthSchema,
  pitch: positiveGearLengthSchema,
  endOffset: positiveGearLengthSchema
};
function validate36(p, context) {
  const issue = (message, path) => context.addIssue({ code: "custom", message, path: [path] });
  const largestDimension = Math.max(
    ...Object.values(p).filter(
      (value) => typeof value === "number"
    )
  );
  if (!Number.isFinite((4 * largestDimension) ** 3)) {
    issue(
      "Dimensions must permit finite derived coordinates and volume",
      "width"
    );
    return;
  }
  if (2 * (p.innerRadius + p.thickness) >= p.width)
    issue("The web must retain a straight portion between both bends", "width");
  if (p.innerRadius + p.thickness >= p.height)
    issue("Bends must leave a straight portion on both upright legs", "height");
  if (p.slotLength < p.slotWidth)
    issue("Overall slot length must be at least the slot width", "slotLength");
  if (p.slotWidth >= p.width - 2 * (p.innerRadius + p.thickness))
    issue("Slots must lie wholly within the straight web", "slotWidth");
  if (p.pitch <= p.slotLength && p.slotCount > 1)
    issue("Slot pitch must leave material between consecutive slots", "pitch");
  if (p.endOffset <= p.slotLength / 2)
    issue(
      "The first slot must leave material at the first cut end",
      "endOffset"
    );
  if (p.endOffset + (p.slotCount - 1) * p.pitch + p.slotLength / 2 >= p.length)
    issue("The last slot must leave material at the far cut end", "length");
}
var slottedChannelModelPropsSchema = z46.object(shape37).strict().superRefine(validate36);
var slottedChannelModelDefinitionSchema = z46.object({ fn: z46.literal("slottedchannel"), ...shape37 }).strict().superRefine(validate36);
function getSlottedChannelDimensions(input) {
  const p = slottedChannelModelPropsSchema.parse(input);
  return {
    ...p,
    size: [p.width, p.height, p.length],
    bottomZ: 0,
    topZ: p.length,
    slotCenters: Array.from(
      { length: p.slotCount },
      (_, i) => [0, p.thickness / 2 - p.height / 2, p.endOffset + i * p.pitch]
    )
  };
}

// src/models/slottedchannel/parse-model-string.ts
var aliases15 = {
  w: "width",
  h: "height",
  t: "thickness",
  innerr: "innerRadius",
  l: "length",
  slots: "slotCount",
  slotw: "slotWidth",
  slotl: "slotLength",
  pitch: "pitch",
  end: "endOffset",
  width: "width",
  height: "height",
  thickness: "thickness",
  innerradius: "innerRadius",
  length: "length",
  slotcount: "slotCount",
  slotwidth: "slotWidth",
  slotlength: "slotLength",
  endoffset: "endOffset"
};
function parseSlottedChannelModelParams(raw) {
  const [name, ...tokens] = splitModelStringTokens(raw.string);
  if (raw.fn !== "slottedchannel" || name?.toLowerCase() !== "slottedchannel")
    throw new Error("Expected slottedchannel without inline values");
  const props = { fn: "slottedchannel" };
  for (const token of tokens) {
    const [key, value] = parseGearToken(token);
    if (!Object.hasOwn(aliases15, key) || !value)
      throw new Error(`Unknown or malformed slottedchannel token "${token}"`);
    const property = aliases15[key];
    if (Object.hasOwn(props, property))
      throw new Error(`Repeated slottedchannel property "${property}"`);
    props[property] = ["slotCount"].includes(property) ? parseGearInteger(value, property) : value;
  }
  return slottedChannelModelDefinitionSchema.parse(props);
}

// src/models/slottedchannel/register.ts
var model43 = defineModel({
  name: "slottedchannel",
  schema: slottedChannelModelDefinitionSchema,
  parse: parseSlottedChannelModelParams
});
function register43(registry2) {
  registry2.register(model43);
}

// src/models/spacer/schema.ts
import { z as z47 } from "zod";
var length25 = z47.union([
  z47.number(),
  z47.string().regex(/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:mm|cm|m|in|inch|mil|ft|feet)?$/i).transform((value) => value.toLowerCase())
]).pipe(modelLengthSchema);
var positiveLength18 = length25.refine(
  (value) => value > 0,
  "Length must be positive"
);
var shape38 = {
  innerDiameter: positiveLength18,
  outerDiameter: positiveLength18,
  /** End-plane distance, including the rim chamfers. */
  length: positiveLength18,
  round: z47.literal(true).default(true),
  /** Equal axial/radial setbacks at all four 45-degree rims. */
  chamfer: length25.refine((value) => value >= 0, "Chamfer cannot be negative").default(0)
};
function validate37(props, context) {
  if (props.outerDiameter <= props.innerDiameter)
    context.addIssue({
      code: "custom",
      path: ["outerDiameter"],
      message: "Outside diameter must exceed the bore diameter"
    });
  else if (props.chamfer >= (props.outerDiameter - props.innerDiameter) / 4)
    context.addIssue({
      code: "custom",
      path: ["chamfer"],
      message: "Chamfers must leave an annular end face"
    });
  if (props.chamfer >= props.length / 2)
    context.addIssue({
      code: "custom",
      path: ["chamfer"],
      message: "Chamfers must leave positive straight bore length"
    });
}
var spacerModelPropsSchema = z47.object(shape38).strict().superRefine(validate37);
var spacerModelDefinitionSchema = z47.object({ fn: z47.literal("spacer"), ...shape38 }).strict().superRefine(validate37);
function getSpacerDimensions(input) {
  const props = spacerModelPropsSchema.parse(input);
  return {
    ...props,
    wallThickness: (props.outerDiameter - props.innerDiameter) / 2,
    endInnerDiameter: props.innerDiameter + 2 * props.chamfer,
    endOuterDiameter: props.outerDiameter - 2 * props.chamfer,
    straightLength: props.length - 2 * props.chamfer,
    bottomZ: 0,
    topZ: props.length
  };
}

// src/models/spacer/parse-model-string.ts
var aliases16 = {
  id: "innerDiameter",
  innerdiameter: "innerDiameter",
  od: "outerDiameter",
  outerdiameter: "outerDiameter",
  l: "length",
  length: "length",
  chamfer: "chamfer",
  edgechamfer: "chamfer"
};
function parseSpacerModelParams(raw) {
  const [root, ...tokens] = splitModelStringTokens(raw.string);
  if (raw.fn !== "spacer" || root?.toLowerCase() !== "spacer")
    throw new Error("Expected spacer without an inline value");
  const props = { fn: "spacer" };
  for (const token of tokens) {
    const match = token.match(/^([a-z]+)(.*)$/i);
    const key = match?.[1]?.toLowerCase();
    const value = match?.[2];
    let property;
    let parsed;
    if (key === "round" && value === "") {
      property = "round";
      parsed = true;
    } else if (key && Object.hasOwn(aliases16, key) && value) {
      property = aliases16[key];
      parsed = value;
    } else throw new Error(`Unknown or malformed spacer token "${token}"`);
    if (Object.hasOwn(props, property))
      throw new Error(`Duplicate spacer property "${property}"`);
    props[property] = parsed;
  }
  return spacerModelDefinitionSchema.parse(props);
}

// src/models/spacer/register.ts
var model44 = defineModel({
  name: "spacer",
  schema: spacerModelDefinitionSchema,
  parse: parseSpacerModelParams
});
function register44(registry2) {
  registry2.register(model44);
}

// src/models/splitgrommet/schema.ts
import { z as z48 } from "zod";
var length26 = z48.union([
  z48.number(),
  z48.string().regex(
    /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:mm|cm|m|in|inch|mil|ft|feet)?$/i,
    "Expected a complete numeric length with an optional unit"
  ).transform((value) => value.toLowerCase())
]).pipe(modelLengthSchema);
var positiveLength19 = length26.refine(
  (value) => value > 0,
  "Length must be positive"
);
var nonnegativeLength9 = length26.refine(
  (value) => value >= 0,
  "Length cannot be negative"
);
var shape39 = {
  panelHoleDiameter: positiveLength19,
  innerDiameter: positiveLength19,
  outerDiameter: positiveLength19,
  height: positiveLength19,
  grooveWidth: positiveLength19,
  grooveDepth: positiveLength19,
  splitWidth: positiveLength19
};
function validate38(p, context) {
  const issue = (message, path) => context.addIssue({ code: "custom", message, path: [path] });
  if (p.innerDiameter >= p.panelHoleDiameter || p.panelHoleDiameter >= p.outerDiameter)
    issue(
      "Diameters must satisfy bore < panel hole < outside diameter",
      "panelHoleDiameter"
    );
  if (p.grooveWidth >= p.height)
    issue("The groove must leave two positive-thickness flanges", "grooveWidth");
  if (Math.abs(p.outerDiameter - 2 * p.grooveDepth - p.panelHoleDiameter) > 1e-9 * p.outerDiameter)
    issue(
      "Panel hole diameter must equal OD minus twice the radial groove depth",
      "grooveDepth"
    );
  if (p.splitWidth >= p.innerDiameter)
    issue(
      "The slit must be narrower than the bore to retain the opposite wall",
      "splitWidth"
    );
  if (!Number.isFinite(
    8 * Math.max(
      p.panelHoleDiameter,
      p.innerDiameter,
      p.outerDiameter,
      p.height,
      p.grooveWidth,
      p.grooveDepth,
      p.splitWidth
    ) ** 3
  ))
    issue(
      "Dimensions exceed finite derived geometry limits",
      "panelHoleDiameter"
    );
}
var splitGrommetModelPropsSchema = z48.object(shape39).strict().superRefine(validate38);
var splitGrommetModelDefinitionSchema = z48.object({ fn: z48.literal("splitgrommet"), ...shape39 }).strict().superRefine(validate38);
function getSplitGrommetDimensions(input) {
  const p = splitGrommetModelPropsSchema.parse(input);
  return {
    ...p,
    size: [p.outerDiameter, p.outerDiameter, p.height],
    bottomZ: -p.height / 2,
    topZ: p.height / 2,
    grooveRootDiameter: p.outerDiameter - 2 * p.grooveDepth,
    flangeThickness: (p.height - p.grooveWidth) / 2,
    grooveStartZ: -p.grooveWidth / 2,
    grooveEndZ: p.grooveWidth / 2,
    slitMinY: -p.splitWidth / 2,
    slitMaxY: p.splitWidth / 2,
    minimumWallThickness: (p.panelHoleDiameter - p.innerDiameter) / 2
  };
}

// src/models/splitgrommet/parse-model-string.ts
var lengths18 = {
  panelhole: "panelHoleDiameter",
  id: "innerDiameter",
  od: "outerDiameter",
  h: "height",
  groovew: "grooveWidth",
  grooved: "grooveDepth",
  split: "splitWidth",
  panelholediameter: "panelHoleDiameter",
  innerdiameter: "innerDiameter",
  outerdiameter: "outerDiameter",
  height: "height",
  groovewidth: "grooveWidth",
  groovedepth: "grooveDepth",
  splitwidth: "splitWidth"
};
var flags9 = {};
var selectors4 = {};
var integers3 = {};
var tuples3 = {};
function parseSplitGrommetModelParams(raw) {
  const [name, ...tokens] = splitModelStringTokens(raw.string);
  if (raw.fn !== "splitgrommet" || name?.toLowerCase() !== "splitgrommet")
    throw new Error("Expected splitgrommet without inline values");
  const props = { fn: "splitgrommet" };
  const assign = (property, value) => {
    if (Object.hasOwn(props, property))
      throw new Error(`Duplicate splitgrommet property "${property}"`);
    props[property] = value;
  };
  for (const token of tokens) {
    const match = token.match(/^([a-z]+)(.*)$/i);
    if (!match) throw new Error(`Malformed splitgrommet token "${token}"`);
    const key = match[1].toLowerCase(), value = match[2];
    if (Object.hasOwn(lengths18, key) && value) assign(lengths18[key], value);
    else if (Object.hasOwn(flags9, key) && !value) assign(flags9[key], true);
    else if (Object.hasOwn(selectors4, key) && value.toLowerCase() === `(${selectors4[key].value})`)
      assign(selectors4[key].property, true);
    else if (Object.hasOwn(integers3, key) && /^\d+$/.test(value))
      assign(integers3[key], Number(value));
    else if (Object.hasOwn(tuples3, key)) {
      const pair = value.match(/^\(([^(),]+),([^(),]+)\)$/);
      if (!pair)
        throw new Error(`Token "${key}" requires two parenthesized lengths`);
      assign(tuples3[key][0], pair[1].trim());
      assign(tuples3[key][1], pair[2].trim());
    } else throw new Error(`Unknown or malformed splitgrommet token "${token}"`);
  }
  return splitGrommetModelDefinitionSchema.parse(props);
}

// src/models/splitgrommet/register.ts
var model45 = defineModel({
  name: "splitgrommet",
  schema: splitGrommetModelDefinitionSchema,
  parse: parseSplitGrommetModelParams
});
function register45(registry2) {
  registry2.register(model45);
}

// src/models/splitwasher/schema.ts
import { z as z49 } from "zod";
var length27 = z49.union([
  z49.number(),
  z49.string().regex(/^(?:\d+(?:\.\d*)?|\.\d+)(?:mm|cm|m|in|inch|mil|ft|feet)?$/i)
]).pipe(modelLengthSchema);
var positiveLength20 = length27.refine(
  (value) => value > 0,
  "Length must be positive"
);
var shape40 = {
  innerDiameter: positiveLength20,
  outerDiameter: positiveLength20,
  /** Axial thickness of the rectangular radial/vertical section. */
  thickness: positiveLength20,
  /** End-to-end axial displacement, independent of section thickness. */
  rise: length27.refine((value) => value >= 0, "Rise cannot be negative"),
  gapAngle: z49.number().finite().gt(0).lt(360),
  rectangular: z49.literal(true).default(true),
  leftHanded: z49.boolean().default(false)
};
function validate39(p, context) {
  if (p.innerDiameter >= p.outerDiameter)
    context.addIssue({
      code: "custom",
      path: ["outerDiameter"],
      message: "Outside diameter must exceed the bore"
    });
  if (!Number.isFinite(p.thickness + p.rise) || !Number.isFinite(p.outerDiameter ** 2 * p.thickness))
    context.addIssue({
      code: "custom",
      message: "The washer envelope and volume must remain finite"
    });
}
var splitWasherModelPropsSchema = z49.object(shape40).strict().superRefine(validate39);
var splitWasherModelDefinitionSchema = z49.object({ fn: z49.literal("splitwasher"), ...shape40 }).strict().superRefine(validate39);
function getSplitWasherDimensions(input) {
  const p = splitWasherModelPropsSchema.parse(input);
  return {
    radialWidth: (p.outerDiameter - p.innerDiameter) / 2,
    totalHeight: p.thickness + p.rise,
    sweepAngle: 360 - p.gapAngle,
    volume: Math.PI / 4 * (p.outerDiameter ** 2 - p.innerDiameter ** 2) * p.thickness * (360 - p.gapAngle) / 360
  };
}

// src/models/splitwasher/parse-model-string.ts
var lengths19 = {
  id: "innerDiameter",
  innerdiameter: "innerDiameter",
  od: "outerDiameter",
  outerdiameter: "outerDiameter",
  t: "thickness",
  thickness: "thickness",
  rise: "rise"
};
function parseSplitWasherModelParams(raw) {
  const tokens = splitModelStringTokens(raw.string);
  if (raw.fn !== "splitwasher" || tokens[0]?.toLowerCase() !== "splitwasher")
    throw new Error("Expected splitwasher without an inline value");
  const props = { fn: "splitwasher" };
  for (const token of tokens.slice(1)) {
    const flag = token.toLowerCase();
    let property, value;
    if (flag === "rectangular") {
      property = "rectangular";
      value = true;
    } else if (["righthanded", "lefthanded", "right", "left"].includes(flag)) {
      property = "leftHanded";
      value = flag === "lefthanded" || flag === "left";
    } else {
      const match = token.match(/^([a-z]+)(.*)$/i);
      const name = match?.[1]?.toLowerCase(), suffix = match?.[2];
      if (!name || !suffix)
        throw new Error(`Invalid split washer token "${token}"`);
      if (Object.hasOwn(lengths19, name)) {
        property = lengths19[name];
        value = suffix;
      } else if (name === "gapangle") {
        const angle = suffix.match(/^(\d+(?:\.\d*)?|\.\d+)(?:deg)?$/i);
        if (!angle) throw new Error("Gap angle requires a number in degrees");
        property = "gapAngle";
        value = Number(angle[1]);
      } else throw new Error(`Unknown split washer token "${token}"`);
    }
    if (Object.hasOwn(props, property))
      throw new Error(`Duplicate split washer property "${property}"`);
    props[property] = value;
  }
  return splitWasherModelDefinitionSchema.parse(props);
}

// src/models/splitwasher/register.ts
var model46 = defineModel({
  name: "splitwasher",
  schema: splitWasherModelDefinitionSchema,
  parse: parseSplitWasherModelParams
});
function register46(registry2) {
  registry2.register(model46);
}

// src/models/threadedrod/schema.ts
import { z as z50 } from "zod";
var length28 = z50.union([
  z50.number(),
  z50.string().regex(/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:mm|cm|m|in|inch|mil|ft|feet)?$/i).transform((value) => value.toLowerCase())
]).pipe(modelLengthSchema);
var positiveLength21 = length28.refine((value) => value > 0);
var nonnegativeLength10 = length28.refine((value) => value >= 0);
var threadedRodCoarsePitches = {
  M2: 0.4,
  "M2.5": 0.45,
  M3: 0.5,
  M4: 0.7,
  M5: 0.8,
  M6: 1,
  M8: 1.25,
  M10: 1.5,
  M12: 1.75,
  M16: 2,
  M20: 2.5
};
var threadedRodMetricSizeSchema = z50.enum([
  "M2",
  "M2.5",
  "M3",
  "M4",
  "M5",
  "M6",
  "M8",
  "M10",
  "M12",
  "M16",
  "M20"
]);
var shape41 = {
  metricSize: threadedRodMetricSizeSchema,
  /** Overall end-plane distance, including terminal chamfers. */
  length: positiveLength21,
  /** Equal axial and radial setbacks of the two 45-degree outer chamfers. */
  chamfer: nonnegativeLength10.default(0),
  threadPitch: positiveLength21.optional(),
  leftHand: z50.boolean().default(false)
};
function resolve8(props) {
  return {
    ...props,
    threadPitch: props.threadPitch ?? threadedRodCoarsePitches[props.metricSize]
  };
}
function validate40(props, context) {
  const diameter = Number(props.metricSize.slice(1));
  const pitch = resolve8(props).threadPitch;
  if (diameter - 1.226869 * pitch <= 0)
    context.addIssue({
      code: "custom",
      path: ["threadPitch"],
      message: "Thread pitch must leave a positive external-thread root diameter"
    });
  if (props.chamfer >= Math.min(diameter / 2, props.length / 2))
    context.addIssue({
      code: "custom",
      path: ["chamfer"],
      message: "Chamfer must leave flat end faces and separate end chamfers"
    });
}
var threadedRodModelPropsSchema = z50.object(shape41).strict().superRefine(validate40).transform(resolve8);
var threadedRodModelDefinitionSchema = z50.object({ fn: z50.literal("threadedrod"), ...shape41 }).strict().superRefine(validate40).transform((model55) => ({ fn: model55.fn, ...resolve8(model55) }));
function getThreadedRodDimensions(input) {
  const props = threadedRodModelPropsSchema.parse(input);
  const diameter = Number(props.metricSize.slice(1));
  return {
    diameter,
    length: props.length,
    threadPitch: props.threadPitch,
    pitchDiameter: diameter - 0.649519 * props.threadPitch,
    minorDiameter: diameter - 1.226869 * props.threadPitch,
    endDiameter: diameter - 2 * props.chamfer
  };
}

// src/models/threadedrod/parse-model-string.ts
var lengths20 = {
  l: "length",
  length: "length",
  chamfer: "chamfer",
  threadpitch: "threadPitch"
};
function parseThreadedRodModelParams(raw) {
  const tokens = splitModelStringTokens(raw.string);
  if (raw.fn !== "threadedrod" || tokens[0]?.toLowerCase() !== "threadedrod")
    throw new Error("Expected threadedrod without an inline value");
  const props = { fn: "threadedrod" };
  const seen = /* @__PURE__ */ new Set();
  for (const token of tokens.slice(1)) {
    const flag = token.toLowerCase();
    if (flag === "lefthanded" || flag === "righthanded") {
      if (seen.has("leftHand"))
        throw new Error("Duplicate or conflicting threaded rod handedness");
      seen.add("leftHand");
      props.leftHand = flag === "lefthanded";
      continue;
    }
    const match = token.match(/^([a-z]+)(.*)$/i);
    if (!match) throw new Error(`Invalid threaded rod token "${token}"`);
    const name = match[1].toLowerCase();
    const value = match[2];
    let property;
    let parsed;
    if (name === "m") {
      property = "metricSize";
      if (!/^\d+(?:\.\d+)?$/.test(value))
        throw new Error("Metric size must be a unitless diameter");
      parsed = `M${value}`;
    } else if (Object.hasOwn(lengths20, name)) {
      property = lengths20[name];
      parsed = value;
    } else throw new Error(`Unknown threaded rod token "${token}"`);
    if (seen.has(property))
      throw new Error(
        `Threaded rod property "${property}" is set more than once`
      );
    seen.add(property);
    props[property] = parsed;
  }
  return threadedRodModelDefinitionSchema.parse(props);
}
function normalizeThreadedRodModelString(value) {
  if (value.toLowerCase() === "threadedrod") return "threadedrod";
  parseThreadedRodModelParams(parseModelStringParams(value));
  return splitModelStringTokens(value).flatMap((token, index) => {
    if (index === 0) return [token.toLowerCase()];
    const lower = token.toLowerCase();
    if (lower === "righthanded") return [];
    return [lower === "lefthanded" ? lower : token];
  }).join("_");
}

// src/models/threadedrod/register.ts
var model47 = defineModel({
  name: "threadedrod",
  schema: threadedRodModelDefinitionSchema,
  parse: parseThreadedRodModelParams,
  normalizeString: normalizeThreadedRodModelString
});
function register47(registry2) {
  registry2.register(model47);
}

// src/models/torsionspring/schema.ts
import { z as z51 } from "zod";
var length29 = z51.union([
  z51.number(),
  z51.string().regex(/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:mm|cm|m|in|inch|mil|ft|feet)?$/i).transform((value) => value.toLowerCase())
]).pipe(modelLengthSchema);
var positive8 = length29.refine((value) => value > 0, "Length must be positive");
var shape42 = {
  outerDiameter: positive8.default(8),
  wireDiameter: positive8.default(0.8),
  /** Fractional turns set the relative leg direction. */
  turns: z51.number().finite().min(1).max(128).default(3.25),
  /** Axial centerline advance per turn; deliberately open coils. */
  pitch: positive8.optional(),
  startLegLength: positive8.default(10),
  endLegLength: positive8.default(14),
  leftHand: z51.boolean().default(false)
};
function normalize7(p) {
  return { ...p, pitch: p.pitch ?? p.wireDiameter * 1.25 };
}
function validate41(p, context) {
  if (p.outerDiameter < 3 * p.wireDiameter)
    context.addIssue({
      code: "custom",
      path: ["outerDiameter"],
      message: "Outer diameter must be at least three wire diameters"
    });
  const pitch = p.pitch ?? p.wireDiameter * 1.25;
  if (pitch < 1.1 * p.wireDiameter)
    context.addIssue({
      code: "custom",
      path: ["pitch"],
      message: "Open coils require pitch at least 1.1 times wire diameter"
    });
  if (!Number.isFinite(
    Math.hypot(Math.PI * (p.outerDiameter - p.wireDiameter), pitch) * p.turns + p.startLegLength + p.endLegLength
  ))
    context.addIssue({
      code: "custom",
      message: "Spring dimensions must remain finite"
    });
}
var torsionSpringModelPropsSchema = z51.object(shape42).strict().superRefine(validate41).transform(normalize7);
var torsionSpringModelDefinitionSchema = z51.object({ fn: z51.literal("torsionspring"), ...shape42 }).strict().superRefine(validate41).transform((p) => ({ ...normalize7(p), fn: p.fn }));
function getTorsionSpringDimensions(input) {
  const p = torsionSpringModelPropsSchema.parse(input);
  const meanRadius = (p.outerDiameter - p.wireDiameter) / 2;
  const lengthPerTurn = Math.hypot(2 * Math.PI * meanRadius, p.pitch);
  const coilLength = lengthPerTurn * p.turns;
  return {
    meanRadius,
    insideDiameter: p.outerDiameter - 2 * p.wireDiameter,
    axialAdvance: p.pitch * p.turns,
    lengthPerTurn,
    coilLength,
    centerlineLength: p.startLegLength + coilLength + p.endLegLength,
    endPhaseDegrees: (p.leftHand ? -1 : 1) * 360 * (p.turns % 1),
    pitch: p.pitch
  };
}
function getTorsionSpringFrame(input, distance) {
  const p = torsionSpringModelPropsSchema.parse(input), d = getTorsionSpringDimensions(p);
  if (!Number.isFinite(distance) || distance < 0 || distance > d.centerlineLength)
    throw new Error("Distance must be within the wire centerline");
  const coilDistance = Math.max(
    0,
    Math.min(d.coilLength, distance - p.startLegLength)
  );
  const turn = coilDistance / d.lengthPerTurn;
  const hand = p.leftHand ? -1 : 1, angle = hand * 2 * Math.PI * (turn % 1);
  const c = Math.cos(angle), s = Math.sin(angle);
  const tangent = [
    -hand * 2 * Math.PI * d.meanRadius * s / d.lengthPerTurn,
    hand * 2 * Math.PI * d.meanRadius * c / d.lengthPerTurn,
    p.pitch / d.lengthPerTurn
  ];
  const normal = [c, s, 0];
  const binormal = [
    -tangent[2] * s,
    tangent[2] * c,
    tangent[0] * s - tangent[1] * c
  ];
  const extension = distance - p.startLegLength - coilDistance;
  const position = [
    d.meanRadius * c + extension * tangent[0],
    d.meanRadius * s + extension * tangent[1],
    turn * p.pitch + extension * tangent[2]
  ];
  return { position, tangent, normal, binormal };
}

// src/models/torsionspring/parse-model-string.ts
var lengths21 = {
  od: "outerDiameter",
  wire: "wireDiameter",
  pitch: "pitch",
  start: "startLegLength",
  end: "endLegLength"
};
function parseTorsionSpringModelParams(raw) {
  const tokens = splitModelStringTokens(raw.string);
  if (raw.fn !== "torsionspring" || tokens[0]?.toLowerCase() !== "torsionspring")
    throw new Error("Expected torsionspring without an inline value");
  const props = { fn: "torsionspring" };
  for (const token of tokens.slice(1)) {
    const flag = token.toLowerCase();
    if (flag === "left" || flag === "right") {
      if ("leftHand" in props)
        throw new Error("Duplicate or conflicting spring handedness");
      props.leftHand = flag === "left";
      continue;
    }
    const match = token.match(/^([a-z]+)(.*)$/i);
    const name = match?.[1]?.toLowerCase(), value = match?.[2];
    if (!name || !value)
      throw new Error(`Invalid torsion spring token "${token}"`);
    let property, parsed = value;
    if (name in lengths21) property = lengths21[name];
    else if (name === "turns") {
      property = "turns";
      if (!/^[+]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(value))
        throw new Error("Turns requires a unitless number");
      parsed = Number(value);
    } else throw new Error(`Unknown torsion spring token "${token}"`);
    if (property in props)
      throw new Error(`Duplicate torsion spring property "${property}"`);
    props[property] = parsed;
  }
  return torsionSpringModelDefinitionSchema.parse(props);
}

// src/models/torsionspring/register.ts
var model48 = defineModel({
  name: "torsionspring",
  schema: torsionSpringModelDefinitionSchema,
  parse: parseTorsionSpringModelParams
});
function register48(registry2) {
  registry2.register(model48);
}

// src/models/tslotcoverstrip/schema.ts
import { z as z52 } from "zod";
var length30 = z52.union([
  z52.number(),
  z52.string().regex(/^[+]?(?:\d+(?:\.\d*)?|\.\d+)(?:mm|cm|m|in|inch|mil|ft|feet)?$/i).transform((value) => value.toLowerCase())
]).pipe(modelLengthSchema);
var positiveLength22 = length30.refine(
  (value) => value > 0,
  "Length must be positive"
);
var nonnegativeLength11 = length30.refine(
  (value) => value >= 0,
  "Length cannot be negative"
);
var shape43 = {
  length: positiveLength22,
  width: positiveLength22,
  thickness: positiveLength22,
  stemWidth: positiveLength22,
  stemHeight: positiveLength22,
  barbWidth: positiveLength22,
  barbHeight: positiveLength22.default(0.5),
  tee: z52.literal(true).default(true)
};
function validate42(p, context) {
  const span = Math.max(p.width, p.length, p.thickness + p.stemHeight);
  if (!Number.isFinite(span ** 3))
    context.addIssue({
      code: "custom",
      message: "Dimensions must have a finite bounding volume"
    });
  if (p.stemWidth >= p.barbWidth)
    context.addIssue({
      code: "custom",
      path: ["barbWidth"],
      message: "Retention bead must be wider than the stem"
    });
  if (p.barbWidth >= p.width)
    context.addIssue({
      code: "custom",
      path: ["width"],
      message: "Cover plate must extend beyond the retention bead"
    });
  if (p.barbHeight >= p.stemHeight)
    context.addIssue({
      code: "custom",
      path: ["barbHeight"],
      message: "Retention bead height must leave a positive narrow stem section"
    });
}
var tSlotCoverStripModelPropsSchema = z52.object(shape43).strict().superRefine(validate42);
var tSlotCoverStripModelDefinitionSchema = z52.object({ fn: z52.literal("tslotcoverstrip"), ...shape43 }).strict().superRefine(validate42);
function getTSlotCoverStripDimensions(input) {
  const p = tSlotCoverStripModelPropsSchema.parse(input);
  return {
    ...p,
    size: [p.width, p.thickness + p.stemHeight, p.length],
    min: [-p.width / 2, -p.stemHeight, 0],
    max: [p.width / 2, p.thickness, p.length],
    bottomZ: 0,
    topZ: p.length,
    attachmentY: 0,
    insertedDepth: p.stemHeight,
    beadTopY: -p.stemHeight + p.barbHeight
  };
}

// src/models/tslotcoverstrip/parse-model-string.ts
var aliases17 = {
  l: "length",
  length: "length",
  w: "width",
  width: "width",
  t: "thickness",
  thickness: "thickness",
  stemw: "stemWidth",
  stemwidth: "stemWidth",
  stemh: "stemHeight",
  stemheight: "stemHeight",
  barbw: "barbWidth",
  barbwidth: "barbWidth",
  barbh: "barbHeight",
  barbheight: "barbHeight"
};
var flags10 = {
  tee: "tee"
};
function parseTSlotCoverStripModelParams(raw) {
  const [name, ...tokens] = splitModelStringTokens(raw.string);
  if (raw.fn !== "tslotcoverstrip" || name?.toLowerCase() !== "tslotcoverstrip")
    throw new Error("Expected tslotcoverstrip without inline values");
  const props = { fn: "tslotcoverstrip" };
  const assign = (property, value) => {
    if (Object.hasOwn(props, property))
      throw new Error(`Duplicate tslotcoverstrip property "${property}"`);
    props[property] = value;
  };
  for (const token of tokens) {
    const match = token.match(/^([a-z]+)(.*)$/i);
    const key = match?.[1]?.toLowerCase();
    const value = match?.[2];
    if (!key || value === void 0)
      throw new Error(`Malformed tslotcoverstrip token "${token}"`);
    if (Object.hasOwn(flags10, key)) {
      if (value !== "")
        throw new Error(`tslotcoverstrip flag "${key}" takes no value`);
      assign(flags10[key], true);
    } else if (Object.hasOwn(aliases17, key) && value) {
      const property = aliases17[key];
      assign(property, property === "pinCount" ? Number(value) : value);
    } else
      throw new Error(`Unknown or malformed tslotcoverstrip token "${token}"`);
  }
  return tSlotCoverStripModelDefinitionSchema.parse(props);
}

// src/models/tslotcoverstrip/register.ts
var model49 = defineModel({
  name: "tslotcoverstrip",
  schema: tSlotCoverStripModelDefinitionSchema,
  parse: parseTSlotCoverStripModelParams
});
function register49(registry2) {
  registry2.register(model49);
}

// src/models/tslotextrusion/schema.ts
import { z as z53 } from "zod";
var shape44 = {
  width: positiveGearLengthSchema.default(20),
  height: positiveGearLengthSchema.default(20),
  length: positiveGearLengthSchema.default(100),
  fourTSolid: z53.literal(true).default(true),
  slotWidth: positiveGearLengthSchema.default(6),
  pocketWidth: positiveGearLengthSchema.default(10),
  pocketDepth: positiveGearLengthSchema.default(2),
  /** Depth of the narrow slot opening before the wider pocket begins. */
  lipThickness: positiveGearLengthSchema.default(2),
  boreDiameter: nonnegativeGearLengthSchema.default(0),
  cornerRadius: nonnegativeGearLengthSchema.default(0)
};
function validate43(props, context) {
  const issue = (message, path) => context.addIssue({ code: "custom", message, path: [path] });
  const halfSize = Math.min(props.width, props.height) / 2;
  const depth = props.lipThickness + props.pocketDepth;
  if (!Number.isFinite(depth)) {
    issue("Total groove depth must be finite", "pocketDepth");
    return;
  }
  if (props.pocketWidth <= props.slotWidth)
    issue("A T pocket must be wider than its slot opening", "pocketWidth");
  if (props.cornerRadius >= halfSize)
    issue("Corner radius must be smaller than half the section", "cornerRadius");
  if (props.pocketWidth / 2 + props.cornerRadius >= halfSize)
    issue(
      "Grooves must leave material before the rounded corners",
      "pocketWidth"
    );
  if (depth + props.pocketWidth / 2 >= halfSize)
    issue(
      "Adjacent perpendicular T pockets must remain separate",
      "pocketDepth"
    );
  if (props.boreDiameter / 2 + depth >= halfSize)
    issue(
      "The axial bore must remain separate from every T pocket",
      "boreDiameter"
    );
}
var tSlotExtrusionModelPropsSchema = z53.object(shape44).strict().superRefine(validate43);
var tSlotExtrusionModelDefinitionSchema = z53.object({ fn: z53.literal("tslotextrusion"), ...shape44 }).strict().superRefine(validate43);
function getTSlotExtrusionDimensions(input = {}) {
  const props = tSlotExtrusionModelPropsSchema.parse(input);
  return {
    grooveDepth: props.lipThickness + props.pocketDepth,
    boreDepth: props.length,
    boreAxis: "z",
    grooveFaces: ["+x", "-x", "+y", "-y"],
    minBoreWallThickness: (Math.min(props.width, props.height) - props.boreDiameter) / 2 - props.lipThickness - props.pocketDepth
  };
}

// src/models/tslotextrusion/parse-model-string.ts
var lengths22 = {
  w: "width",
  width: "width",
  h: "height",
  height: "height",
  l: "length",
  length: "length",
  slot: "slotWidth",
  slotwidth: "slotWidth",
  pocket: "pocketWidth",
  pocketwidth: "pocketWidth",
  pocketd: "pocketDepth",
  pocketdepth: "pocketDepth",
  lip: "lipThickness",
  lipthickness: "lipThickness",
  bore: "boreDiameter",
  borediameter: "boreDiameter",
  corner: "cornerRadius",
  cornerradius: "cornerRadius"
};
function parseTSlotExtrusionModelParams(raw) {
  const tokens = splitModelStringTokens(raw.string);
  if (raw.fn !== "tslotextrusion" || tokens[0]?.toLowerCase() !== raw.fn)
    throw new Error("Expected tslotextrusion without an inline value");
  const props = { fn: "tslotextrusion" };
  for (const token of tokens.slice(1)) {
    const [name, value] = parseGearToken(token);
    let property;
    let parsed = value;
    if (name in lengths22) property = lengths22[name];
    else if (name === "fourtsolid") {
      property = "fourTSolid";
      if (value !== "") throw new Error("fourtsolid is a value-free flag");
      parsed = true;
    } else throw new Error(`Unknown T-slot extrusion token "${token}"`);
    if (property in props)
      throw new Error(`T-slot extrusion property "${property}" is repeated`);
    props[property] = parsed;
  }
  return tSlotExtrusionModelDefinitionSchema.parse(props);
}

// src/models/tslotextrusion/register.ts
var model50 = defineModel({
  name: "tslotextrusion",
  schema: tSlotExtrusionModelDefinitionSchema,
  parse: parseTSlotExtrusionModelParams
});
function register50(registry2) {
  registry2.register(model50);
}

// src/models/tslotgusset/schema.ts
import { z as z54 } from "zod";
var shape45 = {
  width: positiveGearLengthSchema.default(40),
  height: positiveGearLengthSchema.default(40),
  thickness: positiveGearLengthSchema.default(4),
  rightTriangle: z54.literal(true).default(true),
  slotCount: z54.literal(2).default(2),
  /** Capsule width and overall length, including both semicircular ends. */
  slot: z54.tuple([positiveGearLengthSchema, positiveGearLengthSchema]).default([5, 12]),
  /** Distance along X for the first slot, along Y for the second. */
  centers: z54.tuple([positiveGearLengthSchema, positiveGearLengthSchema]).default([12, 28]),
  /** Ligament between each slot and its parallel outer plate edge. */
  edgeMargin: positiveGearLengthSchema.default(1)
};
function validate44(props, context) {
  const issue = (message, path) => context.addIssue({ code: "custom", message, path: [path] });
  const [width, length32] = props.slot;
  if (length32 < width) {
    issue("Slot length must be at least its width", "slot");
    return;
  }
  const radius = width / 2;
  const halfStraight = (length32 - width) / 2;
  const inset = props.edgeMargin + radius;
  const [x, y] = props.centers;
  if (!Number.isFinite(inset)) {
    issue("Derived slot centers must be finite", "edgeMargin");
    return;
  }
  if (x <= length32 / 2 || y <= length32 / 2)
    issue("Slots must leave material at the right-angle corner", "centers");
  const normalRatio = Math.min(props.width, props.height) / Math.max(props.width, props.height);
  const capSupport = radius / Math.min(props.width, props.height) * Math.hypot(1, normalRatio);
  const firstSupport = x / props.width + inset / props.height + halfStraight / props.width + capSupport;
  const secondSupport = inset / props.width + y / props.height + halfStraight / props.height + capSupport;
  if (!Number.isFinite(firstSupport) || !Number.isFinite(secondSupport) || firstSupport >= 1 || secondSupport >= 1)
    issue(
      "Both complete slots must remain inside the triangular plate",
      "centers"
    );
  const dx = Math.max(x - halfStraight - inset, inset - x - halfStraight, 0);
  const dy = Math.max(y - halfStraight - inset, inset - y - halfStraight, 0);
  if (Math.hypot(dx, dy) <= width)
    issue("The two slots must retain a positive separating ligament", "centers");
}
var tSlotGussetModelPropsSchema = z54.object(shape45).strict().superRefine(validate44);
var tSlotGussetModelDefinitionSchema = z54.object({ fn: z54.literal("tslotgusset"), ...shape45 }).strict().superRefine(validate44);
function getTSlotGussetMountingSlots(input = {}) {
  const props = tSlotGussetModelPropsSchema.parse(input);
  const [width, length32] = props.slot;
  const inset = props.edgeMargin + width / 2;
  return [
    {
      center: { x: props.centers[0], y: inset, z: 0 },
      orientation: 0,
      width,
      length: length32,
      depth: props.thickness,
      direction: { x: 0, y: 0, z: 1 }
    },
    {
      center: { x: inset, y: props.centers[1], z: 0 },
      orientation: 90,
      width,
      length: length32,
      depth: props.thickness,
      direction: { x: 0, y: 0, z: 1 }
    }
  ];
}

// src/models/tslotgusset/parse-model-string.ts
var lengths23 = {
  w: "width",
  width: "width",
  h: "height",
  height: "height",
  t: "thickness",
  thickness: "thickness",
  edgemargin: "edgeMargin"
};
function parseTSlotGussetModelParams(raw) {
  const tokens = splitModelStringTokens(raw.string);
  if (raw.fn !== "tslotgusset" || tokens[0]?.toLowerCase() !== raw.fn)
    throw new Error("Expected tslotgusset without an inline value");
  const props = { fn: "tslotgusset" };
  for (const token of tokens.slice(1)) {
    const [name, value] = parseGearToken(token);
    let property;
    let parsed = value;
    if (name in lengths23) property = lengths23[name];
    else if (name === "slots" || name === "slotcount") {
      property = "slotCount";
      parsed = parseGearInteger(value, "slotCount");
    } else if (name === "righttriangle") {
      property = "rightTriangle";
      if (value !== "") throw new Error("righttriangle is a value-free flag");
      parsed = true;
    } else if (name === "slot" || name === "centers") {
      property = name;
      const match = value.match(/^\(([^(),]+),([^(),]+)\)$/);
      if (!match) throw new Error(`${name} requires two parenthesized lengths`);
      parsed = [match[1].trim(), match[2].trim()];
    } else throw new Error(`Unknown T-slot gusset token "${token}"`);
    if (property in props)
      throw new Error(`T-slot gusset property "${property}" is repeated`);
    props[property] = parsed;
  }
  return tSlotGussetModelDefinitionSchema.parse(props);
}

// src/models/tslotgusset/register.ts
var model51 = defineModel({
  name: "tslotgusset",
  schema: tSlotGussetModelDefinitionSchema,
  parse: parseTSlotGussetModelParams
});
function register51(registry2) {
  registry2.register(model51);
}

// src/models/tslotinsidecorner/schema.ts
import { z as z55 } from "zod";
var shape46 = {
  width: positiveGearLengthSchema.default(20),
  /** Equal leg extents from the virtual intersection of the inside flats. */
  legLength: positiveGearLengthSchema.default(40),
  thickness: positiveGearLengthSchema.default(4),
  angle: z55.literal(90).default(90),
  holeCount: z55.literal(2).default(2),
  holeDiameter: positiveGearLengthSchema.default(5),
  /** One hole per leg, measured from the virtual inside corner. */
  holeOffset: positiveGearLengthSchema.default(20),
  bendRadius: nonnegativeGearLengthSchema.default(0)
};
function validate45(props, context) {
  const issue = (message, path) => context.addIssue({ code: "custom", message, path: [path] });
  if (!Number.isFinite(props.bendRadius + props.thickness)) {
    issue("Outside bend radius must be finite", "bendRadius");
    return;
  }
  if (props.thickness >= props.legLength)
    issue("Thickness must be smaller than the leg length", "thickness");
  if (props.bendRadius >= props.legLength)
    issue("Bend radius must leave a straight portion of each leg", "bendRadius");
  const radius = props.holeDiameter / 2;
  if (props.holeDiameter >= props.width)
    issue("Holes must leave material at both width edges", "holeDiameter");
  if (props.holeOffset - radius <= props.bendRadius)
    issue("Holes must lie wholly beyond the bend tangent", "holeOffset");
  if (props.holeOffset + radius >= props.legLength)
    issue("Holes must leave material at the free leg ends", "holeOffset");
}
var tSlotInsideCornerModelPropsSchema = z55.object(shape46).strict().superRefine(validate45);
var tSlotInsideCornerModelDefinitionSchema = z55.object({ fn: z55.literal("tslotinsidecorner"), ...shape46 }).strict().superRefine(validate45);
function getTSlotInsideCornerMountingHoles(input = {}) {
  const props = tSlotInsideCornerModelPropsSchema.parse(input);
  return [
    {
      center: { x: props.holeOffset, y: 0, z: 0 },
      direction: { x: 0, y: 0, z: -1 },
      diameter: props.holeDiameter,
      depth: props.thickness
    },
    {
      center: { x: 0, y: 0, z: props.holeOffset },
      direction: { x: -1, y: 0, z: 0 },
      diameter: props.holeDiameter,
      depth: props.thickness
    }
  ];
}

// src/models/tslotinsidecorner/parse-model-string.ts
var lengths24 = {
  w: "width",
  width: "width",
  leg: "legLength",
  leglength: "legLength",
  t: "thickness",
  thickness: "thickness",
  hole: "holeDiameter",
  holediameter: "holeDiameter",
  offset: "holeOffset",
  holeoffset: "holeOffset",
  bendr: "bendRadius",
  bendradius: "bendRadius"
};
function parseTSlotInsideCornerModelParams(raw) {
  const tokens = splitModelStringTokens(raw.string);
  if (raw.fn !== "tslotinsidecorner" || tokens[0]?.toLowerCase() !== raw.fn)
    throw new Error("Expected tslotinsidecorner without an inline value");
  const props = { fn: "tslotinsidecorner" };
  for (const token of tokens.slice(1)) {
    const [name, value] = parseGearToken(token);
    let property;
    let parsed = value;
    if (name in lengths24) property = lengths24[name];
    else if (name === "holes" || name === "holecount") {
      property = "holeCount";
      parsed = parseGearInteger(value, "holeCount");
    } else if (name === "angle") {
      property = "angle";
      parsed = parseGearAngle(value, "angle");
    } else throw new Error(`Unknown T-slot inside corner token "${token}"`);
    if (property in props)
      throw new Error(`T-slot inside corner property "${property}" is repeated`);
    props[property] = parsed;
  }
  return tSlotInsideCornerModelDefinitionSchema.parse(props);
}

// src/models/tslotinsidecorner/register.ts
var model52 = defineModel({
  name: "tslotinsidecorner",
  schema: tSlotInsideCornerModelDefinitionSchema,
  parse: parseTSlotInsideCornerModelParams
});
function register52(registry2) {
  registry2.register(model52);
}

// src/models/ufl/schema.ts
import { z as z56 } from "zod";
var length31 = z56.union([
  z56.number().finite(),
  z56.string().regex(/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:mm|cm|m|in|inch|mil|ft|feet)?$/i)
]).pipe(modelLengthSchema);
var positiveLength23 = length31.refine(
  (value) => value > 0,
  "Length must be positive"
);
var shape47 = {
  groundPitch: positiveLength23.default(3),
  groundPadWidth: positiveLength23.default(2.2),
  groundPadHeight: positiveLength23.default(1.1),
  signalPadWidth: positiveLength23.default(1.5),
  signalPadHeight: positiveLength23.default(1.1),
  signalPadX: length31.refine((value) => value < 0, "Signal pad must lie on the -X side").default(-1.25)
};
var uflModelPropsSchema = z56.object(shape47).strict();
var uflModelDefinitionSchema = z56.object({ fn: z56.literal("ufl"), ...shape47 }).strict();
function getUflDimensions(input = {}) {
  const p = uflModelPropsSchema.parse(input);
  const minX = Math.min(
    -p.groundPadWidth / 2,
    p.signalPadX - p.signalPadWidth / 2
  );
  const maxX = Math.max(
    p.groundPadWidth / 2,
    p.signalPadX + p.signalPadWidth / 2
  );
  const bodyCenterX = -(minX + maxX) / 2;
  const groundDepth = Math.min(p.groundPadHeight, 0.3);
  const signalDepth = Math.min(p.signalPadWidth, 0.3);
  return {
    ...p,
    bodyCenterX,
    baseWidth: 2.6,
    baseLength: 2.6,
    baseHeight: 0.35,
    height: 1.25,
    shellOuterDiameter: 2,
    // The catalog calls out the envelope; internal contacts are simplified
    // visual geometry rather than additional mating-tolerance promises.
    shellInnerDiameter: 1.5,
    dielectricHeight: 0.85,
    centerPinDiameter: 0.5,
    centerPinHeight: 1.15,
    terminalThickness: 0.1,
    groundTerminalWidth: Math.min(p.groundPadWidth, 1.8),
    groundTerminalDepth: groundDepth,
    groundTerminalX: bodyCenterX,
    groundTerminalY: (p.groundPitch - groundDepth) / 2,
    signalTerminalWidth: signalDepth,
    signalTerminalHeight: Math.min(p.signalPadHeight, 0.6),
    signalTerminalX: p.signalPadX - signalDepth / 2 + bodyCenterX,
    rearTabX: 1.4 + bodyCenterX,
    rearTabWidth: 0.3,
    rearTabHeight: 0.6,
    bottomZ: 0,
    topZ: 1.25
  };
}

// src/models/ufl/parse-model-string.ts
var aliases18 = {
  p: "groundPitch",
  pw: "groundPadWidth",
  ph: "groundPadHeight",
  signalw: "signalPadWidth",
  signalh: "signalPadHeight",
  signalx: "signalPadX"
};
function parseUflModelParams(raw) {
  const [name, ...tokens] = splitModelStringTokens(raw.string);
  if (raw.fn !== "ufl" || !/^ufl(?:3)?$/i.test(name ?? ""))
    throw new Error("Expected a three-terminal ufl receptacle");
  const props = { fn: "ufl" };
  for (const token of tokens) {
    const match = token.match(/^([a-z]+)(.*)$/i);
    const key = match?.[1]?.toLowerCase();
    const value = match?.[2];
    if (!key || !Object.hasOwn(aliases18, key) || !value)
      throw new Error(`Unknown or malformed ufl token "${token}"`);
    const property = aliases18[key];
    if (Object.hasOwn(props, property))
      throw new Error(`Duplicate ufl property "${property}"`);
    props[property] = value;
  }
  return uflModelDefinitionSchema.parse(props);
}

// src/models/ufl/register.ts
var model53 = defineModel({
  name: "ufl",
  schema: uflModelDefinitionSchema,
  parse: parseUflModelParams
});
function register53(registry2) {
  registry2.register(model53);
}

// src/models/zeebar/schema.ts
import { z as z57 } from "zod";
var shape48 = {
  height: positiveGearLengthSchema,
  upperWidth: positiveGearLengthSchema,
  lowerWidth: positiveGearLengthSchema,
  thickness: positiveGearLengthSchema,
  bendRadius: nonnegativeGearLengthSchema,
  length: positiveGearLengthSchema
};
function validate46(p, context) {
  const issue = (message, path) => context.addIssue({ code: "custom", message, path: [path] });
  const largestDimension = Math.max(
    ...Object.values(p).filter(
      (value) => typeof value === "number"
    )
  );
  if (!Number.isFinite((4 * largestDimension) ** 3)) {
    issue(
      "Dimensions must permit finite derived coordinates and volume",
      "height"
    );
    return;
  }
  if (p.bendRadius + p.thickness >= Math.min(p.upperWidth, p.lowerWidth))
    issue(
      "Both flanges must retain straight portions beyond their bends",
      "bendRadius"
    );
  if (2 * (p.bendRadius + p.thickness) >= p.height)
    issue("Height must leave a straight web between both bends", "height");
  if (!Number.isFinite(p.upperWidth + p.lowerWidth - p.thickness))
    issue("The combined section width must be finite", "upperWidth");
}
var zeeBarModelPropsSchema = z57.object(shape48).strict().superRefine(validate46);
var zeeBarModelDefinitionSchema = z57.object({ fn: z57.literal("zeebar"), ...shape48 }).strict().superRefine(validate46);
function getZeeBarDimensions(input) {
  const p = zeeBarModelPropsSchema.parse(input);
  return {
    ...p,
    size: [p.upperWidth + p.lowerWidth - p.thickness, p.height, p.length],
    bottomZ: 0,
    topZ: p.length
  };
}

// src/models/zeebar/parse-model-string.ts
var aliases19 = {
  h: "height",
  upperw: "upperWidth",
  lowerw: "lowerWidth",
  t: "thickness",
  bendr: "bendRadius",
  l: "length",
  height: "height",
  upperwidth: "upperWidth",
  lowerwidth: "lowerWidth",
  thickness: "thickness",
  bendradius: "bendRadius",
  length: "length"
};
function parseZeeBarModelParams(raw) {
  const [name, ...tokens] = splitModelStringTokens(raw.string);
  if (raw.fn !== "zeebar" || name?.toLowerCase() !== "zeebar")
    throw new Error("Expected zeebar without inline values");
  const props = { fn: "zeebar" };
  for (const token of tokens) {
    const [key, value] = parseGearToken(token);
    if (!Object.hasOwn(aliases19, key) || !value)
      throw new Error(`Unknown or malformed zeebar token "${token}"`);
    const property = aliases19[key];
    if (Object.hasOwn(props, property))
      throw new Error(`Repeated zeebar property "${property}"`);
    props[property] = value;
  }
  return zeeBarModelDefinitionSchema.parse(props);
}

// src/models/zeebar/register.ts
var model54 = defineModel({
  name: "zeebar",
  schema: zeeBarModelDefinitionSchema,
  parse: parseZeeBarModelParams
});
function register54(registry2) {
  registry2.register(model54);
}

// src/nema-motor-reference-points.ts
function getNemaMotorReferencePoints(input) {
  const p = nemaMotorModelPropsSchema.parse(input);
  const radians = p.wireSideAngle * Math.PI / 180;
  const x = Math.cos(radians), y = Math.sin(radians);
  let radius = Math.min(
    p.bodyWidth / 2 / Math.max(Math.abs(x), Math.abs(y)),
    (p.bodyWidth - p.faceCornerChamfer) / (Math.abs(x) + Math.abs(y))
  );
  if (p.nemaSize !== 34 || p.stepped) {
    const profile = p.nemaSize === 34 ? {
      width: p.bodyWidth,
      chamfer: p.bodyCornerChamfer,
      stepped: p.stepped,
      recessRadius: p.bodyCornerRecessRadius,
      filletRadius: p.bodyCornerFilletRadius
    } : {
      width: p.bodyWidth,
      chamfer: p.rearCornerChamfer,
      stepped: p.rearStepped,
      recessRadius: p.rearCornerRecessRadius,
      filletRadius: p.rearCornerFilletRadius
    };
    let low = 0, high = p.bodyWidth;
    for (let i = 0; i < 50; i++) {
      const mid = (low + high) / 2;
      if (isInsideNemaFace(mid * x, mid * y, profile)) low = mid;
      else high = mid;
    }
    radius = low;
  }
  const flatRadians = p.shaftFlatAngle * Math.PI / 180;
  return {
    frontface: {
      position: { x: 0, y: 0, z: 0 },
      direction: { x: 0, y: 0, z: 1 }
    },
    backface: {
      position: { x: 0, y: 0, z: -p.bodyLength },
      direction: { x: 0, y: 0, z: -1 }
    },
    shafttip: {
      position: { x: 0, y: 0, z: p.shaftLength },
      direction: { x: 0, y: 0, z: 1 }
    },
    wireside: {
      position: {
        x: radius * x,
        y: radius * y,
        z: p.nemaSize === 34 ? -p.bodyLength + p.rearCapLength + 3 : -p.bodyLength + p.rearCapLength / 2
      },
      direction: { x, y, z: 0 }
    },
    shaftflat: p.dShaft ? {
      position: {
        x: (p.shaftDiameter / 2 - p.shaftFlatDepth) * Math.cos(flatRadians),
        y: (p.shaftDiameter / 2 - p.shaftFlatDepth) * Math.sin(flatRadians),
        z: p.shaftLength - p.shaftFlatLength / 2
      },
      direction: {
        x: Math.cos(flatRadians),
        y: Math.sin(flatRadians),
        z: 0
      }
    } : void 0
  };
}

// src/generated/models.ts
var builtinModels = [
  model,
  model2,
  model3,
  model4,
  model5,
  model6,
  model7,
  model8,
  model9,
  model10,
  model11,
  model12,
  model13,
  model14,
  model15,
  model16,
  model17,
  model18,
  model19,
  model20,
  model21,
  model22,
  model23,
  model24,
  model25,
  model26,
  model27,
  model28,
  model29,
  model30,
  model31,
  model32,
  model33,
  model34,
  model35,
  model36,
  model37,
  model38,
  model39,
  model40,
  model41,
  model42,
  model43,
  model44,
  model45,
  model46,
  model47,
  model48,
  model49,
  model50,
  model51,
  model52,
  model53,
  model54
];
var modelDefinitionSchema = z58.union([
  model.schema,
  model3.schema,
  model4.schema,
  model5.schema,
  model6.schema,
  model2.schema,
  model7.schema,
  model8.schema,
  model9.schema,
  model10.schema,
  model11.schema,
  model12.schema,
  model13.schema,
  model14.schema,
  model15.schema,
  model16.schema,
  model17.schema,
  model18.schema,
  model19.schema,
  model20.schema,
  model21.schema,
  model22.schema,
  model23.schema,
  model24.schema,
  model25.schema,
  model26.schema,
  model27.schema,
  model28.schema,
  model29.schema,
  model30.schema,
  model31.schema,
  model32.schema,
  model33.schema,
  model34.schema,
  model35.schema,
  model36.schema,
  model37.schema,
  model38.schema,
  model39.schema,
  model40.schema,
  model41.schema,
  model42.schema,
  model43.schema,
  model44.schema,
  model45.schema,
  model46.schema,
  model47.schema,
  model48.schema,
  model49.schema,
  model50.schema,
  model51.schema,
  model52.schema,
  model53.schema,
  model54.schema
]);
function registerAllModels(registry2) {
  register(registry2);
  register2(registry2);
  register3(registry2);
  register4(registry2);
  register5(registry2);
  register6(registry2);
  register7(registry2);
  register8(registry2);
  register9(registry2);
  register10(registry2);
  register11(registry2);
  register12(registry2);
  register13(registry2);
  register14(registry2);
  register15(registry2);
  register16(registry2);
  register17(registry2);
  register18(registry2);
  register19(registry2);
  register20(registry2);
  register21(registry2);
  register22(registry2);
  register23(registry2);
  register24(registry2);
  register25(registry2);
  register26(registry2);
  register27(registry2);
  register28(registry2);
  register29(registry2);
  register30(registry2);
  register31(registry2);
  register32(registry2);
  register33(registry2);
  register34(registry2);
  register35(registry2);
  register36(registry2);
  register37(registry2);
  register38(registry2);
  register39(registry2);
  register40(registry2);
  register41(registry2);
  register42(registry2);
  register43(registry2);
  register44(registry2);
  register45(registry2);
  register46(registry2);
  register47(registry2);
  register48(registry2);
  register49(registry2);
  register50(registry2);
  register51(registry2);
  register52(registry2);
  register53(registry2);
  register54(registry2);
}

// src/modelprinter.ts
var registry = new ModelRegistry();
registerAllModels(registry);
var modelParamsToJson = (params) => (
  // Only the generated built-ins populate this private registry. Their
  // schemas also define the generated ModelDefinition union.
  registry.parse(params)
);
var string = (value) => {
  const params = registry.normalize(parseModelStringParams(value));
  return {
    params: () => params,
    json: () => modelParamsToJson(params)
  };
};
var parseModelString = (value) => string(value).json();
var modelprinter = {
  string,
  getModelNames: () => registry.getModelNames()
};
var mp = modelprinter;
export {
  ModelRegistry,
  adhesiveMountElectricalComponentHeatsinkModelDefinitionSchema,
  adhesiveMountElectricalComponentHeatsinkModelPropsSchema,
  angleBarModelDefinitionSchema,
  angleBarModelPropsSchema,
  ballBearingCodeSchema,
  ballBearingDefaults,
  ballBearingModelDefinitionSchema,
  ballBearingModelPropsSchema,
  ballBearingStandardSizes,
  ballTransferUnitDefaults,
  ballTransferUnitModelDefinitionSchema,
  ballTransferUnitModelPropsSchema,
  builtinModels,
  buttonScrewDimensions,
  buttonScrewMetricSizeSchema,
  buttonScrewModelDefinitionSchema,
  buttonScrewModelPropsSchema,
  cableGrommetModelDefinitionSchema,
  cableGrommetModelPropsSchema,
  channelBarModelDefinitionSchema,
  channelBarModelPropsSchema,
  clampingShaftCollarModelDefinitionSchema,
  clampingShaftCollarModelPropsSchema,
  compressionSpringModelDefinitionSchema,
  compressionSpringModelPropsSchema,
  defineModel,
  dowelPinEndLeadLengths,
  dowelPinModelDefinitionSchema,
  dowelPinModelPropsSchema,
  dowelPinNominalLengths,
  femaleStandoffMetricDimensions,
  femaleStandoffModelDefinitionSchema,
  femaleStandoffModelPropsSchema,
  flangeNutDimensions,
  flangeNutMetricSizeSchema,
  flangeNutModelDefinitionSchema,
  flangeNutModelPropsSchema,
  flangeboltDimensions,
  flangeboltMetricSizeSchema,
  flangeboltModelDefinitionSchema,
  flangeboltModelPropsSchema,
  flangedBushingModelDefinitionSchema,
  flangedBushingModelPropsSchema,
  flatCableClipModelDefinitionSchema,
  flatCableClipModelPropsSchema,
  flatGasketModelDefinitionSchema,
  flatGasketModelPropsSchema,
  flatHeadScrewDimensions,
  flatHeadScrewMetricSizeSchema,
  flatHeadScrewModelDefinitionSchema,
  flatHeadScrewModelPropsSchema,
  flexScreenAspectRatioSchema,
  flexScreenModelDefinitionSchema,
  flexScreenModelPropsSchema,
  getAdhesiveMountElectricalComponentHeatsinkDimensions,
  getAngleBarDimensions,
  getBallBearingDimensions,
  getBallTransferUnitDimensions,
  getButtonScrewDimensions,
  getCableGrommetDimensions,
  getChannelBarDimensions,
  getClampingShaftCollarDimensions,
  getCompressionSpringCenterlinePoint,
  getCompressionSpringDimensions,
  getDowelPinDimensions,
  getFemaleStandoffDimensions,
  getFlangeNutDimensions,
  getFlangedBushingDimensions,
  getFlatCableClipDimensions,
  getFlatGasketDimensions,
  getHatSectionDimensions,
  getHelicalGearDimensions,
  getHexNutDimensions,
  getHollowPositioningArmTubeDimensions,
  getHollowPositioningArmTubeFrame,
  getJstMotorConnector,
  getMaleFemaleStandoffDimensions,
  getNemaMotorReferencePoints,
  getNylonLockNutDimensions,
  getPerforatedAngleDimensions,
  getPerforatedSheetDimensions,
  getPlainBushingDimensions,
  getPushFitPlugDimensions,
  getRectangularBarDimensions,
  getRectangularGasketDimensions,
  getRectangularTubeDimensions,
  getRigidCouplerDimensions,
  getShaftCollarDimensions,
  getSlottedChannelDimensions,
  getSpacerDimensions,
  getSplitGrommetDimensions,
  getSplitWasherDimensions,
  getSpurGearDimensions,
  getTSlotCoverStripDimensions,
  getTSlotExtrusionDimensions,
  getTSlotGussetMountingSlots,
  getTSlotInsideCornerMountingHoles,
  getThreadedRodDimensions,
  getTorsionSpringDimensions,
  getTorsionSpringFrame,
  getUflDimensions,
  getWormGearDimensions,
  getZeeBarDimensions,
  hatSectionModelDefinitionSchema,
  hatSectionModelPropsSchema,
  heatSetInsertCoarsePitches,
  heatSetInsertMetricSizeSchema,
  heatSetInsertModelDefinitionSchema,
  heatSetInsertModelPropsSchema,
  helicalGearModelDefinitionSchema,
  helicalGearModelPropsSchema,
  hexBoltDimensions,
  hexBoltMetricSizeSchema,
  hexBoltModelDefinitionSchema,
  hexBoltModelPropsSchema,
  hexNutDimensions,
  hexNutDinDimensions,
  hexNutImperialDimensions,
  hexNutImperialSizeSchema,
  hexNutMetricSizeSchema,
  hexNutModelDefinitionSchema,
  hexNutModelPropsSchema,
  hexSocketBoltDimensions,
  hexSocketBoltModelDefinitionSchema,
  hexSocketBoltModelPropsSchema,
  hollowPositioningArmTubeModelDefinitionSchema,
  hollowPositioningArmTubeModelPropsSchema,
  jstMotorWireConnectionSchema,
  maleFemaleStandoffCoarsePitches,
  maleFemaleStandoffMetricSizeSchema,
  maleFemaleStandoffModelDefinitionSchema,
  maleFemaleStandoffModelPropsSchema,
  metricBoltSizeSchema,
  modelDefinitionSchema,
  modelLengthSchema,
  modelprinter,
  mp,
  nemaMotorDimensions,
  nemaMotorModelDefinitionSchema,
  nemaMotorModelPropsSchema,
  nemaSizeSchema,
  nonnegativeModelLengthSchema,
  normalizeBallBearingModelString,
  nylonLockNutDimensions,
  nylonLockNutMetricSizeSchema,
  nylonLockNutModelDefinitionSchema,
  nylonLockNutModelPropsSchema,
  panScrewDimensions,
  panScrewMetricSizeSchema,
  panScrewModelDefinitionSchema,
  panScrewModelPropsSchema,
  parseCableGrommetModelParams,
  parseFemaleStandoffModelParams,
  parseModelString,
  parseModelStringParams,
  perforatedAngleModelDefinitionSchema,
  perforatedAngleModelPropsSchema,
  perforatedSheetModelDefinitionSchema,
  perforatedSheetModelPropsSchema,
  plainBushingModelDefinitionSchema,
  plainBushingModelPropsSchema,
  positiveModelLengthSchema,
  pushFitPlugModelDefinitionSchema,
  pushFitPlugModelPropsSchema,
  rectangularBarModelDefinitionSchema,
  rectangularBarModelPropsSchema,
  rectangularGasketModelDefinitionSchema,
  rectangularGasketModelPropsSchema,
  rectangularTubeModelDefinitionSchema,
  rectangularTubeModelPropsSchema,
  registerAllModels,
  rigidCouplerModelDefinitionSchema,
  rigidCouplerModelPropsSchema,
  setscrewDimensions,
  setscrewMetricSizeSchema,
  setscrewModelDefinitionSchema,
  setscrewModelPropsSchema,
  shaftCollarModelDefinitionSchema,
  shaftCollarModelPropsSchema,
  sheetMetalHoleSchema,
  sheetMetalModelDefinitionSchema,
  sheetMetalModelPropsSchema,
  slottedChannelModelDefinitionSchema,
  slottedChannelModelPropsSchema,
  spacerModelDefinitionSchema,
  spacerModelPropsSchema,
  splitGrommetModelDefinitionSchema,
  splitGrommetModelPropsSchema,
  splitWasherModelDefinitionSchema,
  splitWasherModelPropsSchema,
  spurGearModelDefinitionSchema,
  spurGearModelPropsSchema,
  string,
  tSlotCoverStripModelDefinitionSchema,
  tSlotCoverStripModelPropsSchema,
  tSlotExtrusionModelDefinitionSchema,
  tSlotExtrusionModelPropsSchema,
  tSlotGussetModelDefinitionSchema,
  tSlotGussetModelPropsSchema,
  tSlotInsideCornerModelDefinitionSchema,
  tSlotInsideCornerModelPropsSchema,
  threadedRodCoarsePitches,
  threadedRodMetricSizeSchema,
  threadedRodModelDefinitionSchema,
  threadedRodModelPropsSchema,
  torsionSpringModelDefinitionSchema,
  torsionSpringModelPropsSchema,
  uflModelDefinitionSchema,
  uflModelPropsSchema,
  wormGearModelDefinitionSchema,
  wormGearModelPropsSchema,
  zeeBarModelDefinitionSchema,
  zeeBarModelPropsSchema
};
//# sourceMappingURL=index.js.map