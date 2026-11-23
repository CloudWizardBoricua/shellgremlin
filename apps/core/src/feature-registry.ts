/**
 * ShellGremlin Core Feature Registry
 *
 * Phase 3 foundation.
 *
 * Reads planned feature definitions without activating them.
 * No network, filesystem, AI, or execution permissions.
 */

export interface FeatureStatus {
  readonly decision: number;
  readonly id: string;
  readonly title: string;
  readonly state: "approved-plan";
  readonly implemented: boolean;
  readonly verified: boolean;
  readonly enabled: false;
}

export interface FeatureRegistry {
  list(): readonly FeatureStatus[];
  get(id: string): FeatureStatus | undefined;
}

function asRecord(value: unknown): Record<string, unknown> {
  if (
    value === null ||
    typeof value !== "object" ||
    Array.isArray(value)
  ) {
    throw new TypeError("Expected an object.");
  }

  return value as Record<string, unknown>;
}

export function createFeatureRegistry(
  manifest: unknown,
): FeatureRegistry {
  const root = asRecord(manifest);
  const roadmap = root.roadmap;

  if (!Array.isArray(roadmap) || roadmap.length !== 34) {
    throw new Error("Expected exactly 34 roadmap features.");
  }

  const ids = new Set<string>();
  const decisions = new Set<number>();

  const features: readonly FeatureStatus[] = Object.freeze(
    roadmap.map((entry: unknown): FeatureStatus => {
      const feature = asRecord(entry);

      const {
        decision,
        id,
        title,
        state,
        implemented,
        verified,
      } = feature;

      if (
        typeof decision !== "number" ||
        !Number.isSafeInteger(decision) ||
        decision < 1 ||
        decision > 34
      ) {
        throw new Error("Invalid roadmap decision number.");
      }

      if (
        typeof id !== "string" ||
        !/^[a-z][a-z0-9-]*$/.test(id)
      ) {
        throw new Error("Invalid feature identifier.");
      }

      if (
        typeof title !== "string" ||
        title.trim().length === 0
      ) {
        throw new Error("Invalid feature title.");
      }

      if (state !== "approved-plan") {
        throw new Error("Unexpected feature planning state.");
      }

      if (
        typeof implemented !== "boolean" ||
        typeof verified !== "boolean"
      ) {
        throw new Error("Invalid implementation status.");
      }

      if (ids.has(id) || decisions.has(decision)) {
        throw new Error("Duplicate roadmap feature.");
      }

      ids.add(id);
      decisions.add(decision);

      return Object.freeze({
        decision,
        id,
        title,
        state: "approved-plan" as const,
        implemented,
        verified,

        // Fail closed. The registry cannot activate features.
        enabled: false as const,
      });
    }),
  );

  // Verify that every expected decision is represented.
  for (let decision = 1; decision <= 34; decision++) {
    if (!decisions.has(decision)) {
      throw new Error(`Missing roadmap decision ${decision}.`);
    }
  }

  const byId = new Map(
    features.map((feature) => [feature.id, feature]),
  );

  return Object.freeze({
    list(): readonly FeatureStatus[] {
      return features;
    },

    get(id: string): FeatureStatus | undefined {
      return byId.get(id);
    },
  });
}
