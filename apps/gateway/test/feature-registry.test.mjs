import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

import {
  createFeatureRegistry,
} from "../../core/src/feature-registry.ts";

const manifestUrl = new URL(
  "../../../shellgremlin-blueprint-v2/manifest.json",
  import.meta.url,
);

function loadManifest() {
  return JSON.parse(readFileSync(manifestUrl, "utf8"));
}

test("registry loads all 34 approved features", () => {
  const registry = createFeatureRegistry(loadManifest());

  assert.equal(registry.list().length, 34);
});

test("all features remain disabled", () => {
  const registry = createFeatureRegistry(loadManifest());

  for (const feature of registry.list()) {
    assert.equal(feature.enabled, false);
  }
});

test("registry supports feature lookup", () => {
  const registry = createFeatureRegistry(loadManifest());

  const onboarding = registry.get("onboarding");

  assert.equal(onboarding?.decision, 2);
  assert.equal(onboarding?.implemented, false);
});

test("deferred features are not registered", () => {
  const registry = createFeatureRegistry(loadManifest());

  assert.equal(registry.list().length, 34);
  assert.equal(registry.get("unified-approval-queue"), undefined);
});

test("registry rejects duplicate feature IDs", () => {
  const manifest = loadManifest();

  manifest.roadmap[1].id = manifest.roadmap[0].id;

  assert.throws(() => createFeatureRegistry(manifest));
});

test("registry rejects invalid roadmap decisions", () => {
  const manifest = loadManifest();

  manifest.roadmap[0].decision = 35;

  assert.throws(() => createFeatureRegistry(manifest));
});

test("feature status cannot enable execution", () => {
  const manifest = loadManifest();

  manifest.roadmap[0].implemented = true;
  manifest.roadmap[0].verified = true;

  const registry = createFeatureRegistry(manifest);

  assert.equal(registry.list()[0].enabled, false);
  assert.equal(Object.isFrozen(registry.list()[0]), true);
});
