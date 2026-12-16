#!/usr/bin/env node
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const __dirname = dirname(fileURLToPath(import.meta.url));
export const DATASET_PATH = join(
  __dirname,
  "..",
  "data",
  "video-model-pricing-2026-10-28.json",
);
export const DATASET = JSON.parse(readFileSync(DATASET_PATH, "utf8"));

export function computeClipCost(model, { res, sec, silent = false } = {}) {
  const resolution = res || model.defaultRes;
  if (!model.resolutions.includes(resolution)) {
    throw new Error(
      `Unsupported resolution "${resolution}" for ${model.name}. Supported: ${model.resolutions.join(", ")}`,
    );
  }
  const duration = Number(sec ?? model.durations[0]);
  if (!Number.isInteger(duration) || duration <= 0) {
    throw new Error(`Invalid duration "${sec}"`);
  }
  if (model.durationRange) {
    const [minS, maxS] = model.durationRange;
    if (duration < minS || duration > maxS) {
      throw new Error(
        `Duration ${duration}s out of range for ${model.name} (${minS}–${maxS}s)`,
      );
    }
  } else if (!model.durations.includes(duration)) {
    throw new Error(
      `Unsupported duration ${duration}s for ${model.name}. Supported: ${model.durations.join(", ")}s`,
    );
  }

  let credits = 0;
  if (model.billingType === "fixed_h3") {
    credits = model.rates[resolution][String(duration)];
  } else if (model.billingType === "fixed_clip") {
    credits = model.rates[resolution];
  } else if (model.billingType === "per_second") {
    credits = model.rates[resolution] * duration;
  } else if (model.billingType === "per_second_audio_optional") {
    const perSec = silent
      ? Math.ceil((model.rates[resolution] * 2) / 3)
      : model.rates[resolution];
    credits = perSec * duration;
  } else {
    throw new Error(`Unknown billingType: ${model.billingType}`);
  }

  const usd = Number((credits * DATASET.baselineUsdPerCredit).toFixed(2));
  const clipsPerTenUsd = Math.floor(DATASET.baselinePack.credits / credits);
  return {
    modelId: model.id,
    modelName: model.name,
    resolution,
    durationSec: duration,
    silent: model.billingType === "per_second_audio_optional" ? Boolean(silent) : null,
    credits,
    usd,
    clipsPerTenUsd,
  };
}

export function findModel(query) {
  const norm = String(query || "").trim().toLowerCase();
  return DATASET.models.find(
    (m) => m.id === norm || m.name.toLowerCase() === norm,
  );
}

export function compareModels({ sec = 5, res = "720p", silent = false } = {}) {
  const rows = [];
  for (const model of DATASET.models) {
    try {
      rows.push(computeClipCost(model, { sec, res, silent }));
    } catch {
      // Model does not support this exact resolution/duration pair.
    }
  }
  return rows.sort((a, b) => a.credits - b.credits);
}

function parseArgs(argv) {
  const out = {};
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === "--list" || a === "--silent" || a === "--json" || a === "--help" || a === "-h") {
      out[a.replace(/^--+/, "")] = true;
    } else if (a.startsWith("--") && argv[i + 1]) {
      out[a.slice(2)] = argv[++i];
    }
  }
  return out;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const args = parseArgs(process.argv.slice(2));
  if (args.help || args.h) {
    console.log(`Usage:
  node scripts/calc-clip-cost.mjs --list
  node scripts/calc-clip-cost.mjs --model happywan --res 720p --sec 10
  node scripts/calc-clip-cost.mjs --model kling-3-0 --res 720p --sec 5 --silent
  node scripts/calc-clip-cost.mjs --compare 5 --res 720p`);
    process.exit(0);
  }
  if (args.list) {
    const rows = DATASET.models.map((m) => {
      const sample = computeClipCost(m, { res: m.defaultRes, sec: m.durations[0] });
      return {
        id: m.id,
        model: m.name,
        billing: m.billingType,
        sample: `${sample.durationSec}s ${sample.resolution}`,
        credits: sample.credits,
        usd: `$${sample.usd.toFixed(2)}`,
        clipsPer10Usd: sample.clipsPerTenUsd,
        maxRefs: m.maxRefs,
      };
    });
    if (args.json) console.log(JSON.stringify(rows, null, 2));
    else console.table(rows);
    process.exit(0);
  }
  if (args.compare) {
    const rows = compareModels({
      sec: Number(args.compare),
      res: args.res || "720p",
      silent: Boolean(args.silent),
    });
    if (args.json) console.log(JSON.stringify(rows, null, 2));
    else console.table(rows);
    process.exit(0);
  }
  if (args.model) {
    const model = findModel(args.model);
    if (!model) {
      console.error(
        `Unknown model "${args.model}". Available IDs: ${DATASET.models.map((m) => m.id).join(", ")}`,
      );
      process.exit(1);
    }
    const result = computeClipCost(model, {
      res: args.res,
      sec: args.sec ? Number(args.sec) : undefined,
      silent: Boolean(args.silent),
    });
    console.log(JSON.stringify(result, null, 2));
    process.exit(0);
  }
  console.log("Run with --list, --model <id>, or --compare <sec> --res <res>. Use --help for examples.");
}
