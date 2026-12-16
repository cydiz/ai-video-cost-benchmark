import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import {
  DATASET,
  computeClipCost,
  findModel,
  compareModels,
} from "./calc-clip-cost.mjs";

const __dirname = dirname(fileURLToPath(import.meta.url));

test("dataset contains all 15 verified models with valid pricing version", () => {
  assert.equal(DATASET.pricingVersion, "2026-10-28");
  assert.equal(DATASET.models.length, 15);
  assert.equal(DATASET.baselineUsdPerCredit, 0.01);
});

test("verified sample per-clip credit calculations match production quotes", () => {
  assert.equal(computeClipCost(findModel("minimax-h3"), { res: "SD", sec: 5 }).credits, 10);
  assert.equal(computeClipCost(findModel("minimax-h3"), { res: "SD", sec: 15 }).credits, 30);

  assert.equal(computeClipCost(findModel("happywan"), { res: "480p", sec: 5 }).credits, 70);
  assert.equal(computeClipCost(findModel("happywan"), { res: "720p", sec: 5 }).credits, 130);
  assert.equal(computeClipCost(findModel("happywan"), { res: "1080p", sec: 5 }).credits, 260);
  assert.equal(computeClipCost(findModel("happywan"), { res: "720p", sec: 45 }).credits, 1170);

  const wan27 = computeClipCost(findModel("wan-2-7"), { res: "720p", sec: 5 });
  assert.equal(wan27.credits, 110);
  assert.equal(wan27.usd, 1.1);
  assert.equal(wan27.clipsPerTenUsd, 9);

  assert.equal(computeClipCost(findModel("kling-4-0"), { res: "720p", sec: 5 }).credits, 140);
  assert.equal(computeClipCost(findModel("kling-3-0"), { res: "720p", sec: 5, silent: false }).credits, 160);
  assert.equal(computeClipCost(findModel("kling-3-0"), { res: "720p", sec: 5, silent: true }).credits, 110);

  assert.equal(computeClipCost(findModel("veo-3-1-lite"), { res: "720p", sec: 8 }).credits, 96);
  assert.equal(computeClipCost(findModel("veo-3-1-fast"), { res: "720p", sec: 8 }).credits, 192);
  assert.equal(computeClipCost(findModel("veo-3-1"), { res: "720p", sec: 8 }).credits, 416);
});

test("compareModels sorts 5s 720p models from lowest to highest credit cost", () => {
  const ranked = compareModels({ sec: 5, res: "720p" });
  assert.ok(ranked.length >= 5);
  assert.equal(ranked[0].modelId, "wan-2-7");
  for (let i = 1; i < ranked.length; i++) {
    assert.ok(ranked[i].credits >= ranked[i - 1].credits);
  }
});

test("CSV file exists and has one header plus all 15 model rows", () => {
  const csvPath = join(__dirname, "..", "data", "video-model-pricing-2026-10-28.csv");
  const lines = readFileSync(csvPath, "utf8").trim().split("\n");
  assert.equal(lines.length, 16);
});
