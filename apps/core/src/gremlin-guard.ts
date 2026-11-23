/**
 * ShellGremlin Gremlin Guard
 * Phase 3 — Initial security policy evaluator.
 *
 * This module classifies requests.
 * It does not authorize execution or perform actions.
 *
 * Trusted callers must establish workspace permissions.
 */

export const ACTION_POLICY = Object.freeze({
  "workspace.read": "read",
  "diagnostics.read": "read",
  "settings.update": "modify",
  "scripts.execute": "critical",
  "files.delete": "critical",
  "git.push": "critical",
  "credentials.modify": "critical",
} as const);

export type GuardActionId = keyof typeof ACTION_POLICY;

export type GuardDecision =
  | "allow"
  | "approval-required"
  | "critical-approval-required"
  | "deny";

export interface GuardRequest {
  readonly actionId: string;
  readonly workspaceId: string;
  readonly targets?: readonly string[];
  readonly normalizedArguments?: Readonly<Record<string, unknown>>;
  readonly requestId?: string;
  readonly expiresAt?: number;
}

export interface GuardContext {
  readonly authorizedWorkspaces: readonly string[];
  readonly safeMode: boolean;
}

export interface TrustedGuardPrincipal {
  readonly principalId: string;
}

export interface TrustedWorkspacePermission {
  readonly workspaceId: string;
  readonly allowedActions: readonly GuardActionId[];
}

export interface TrustedGuardContext {
  readonly principal: TrustedGuardPrincipal;
  readonly workspacePermissions: readonly TrustedWorkspacePermission[];
  readonly safeMode: boolean;
}

export interface GuardResult {
  readonly decision: GuardDecision;
  readonly reason: string;
}

function result(
  decision: GuardDecision,
  reason: string,
): GuardResult {
  return Object.freeze({ decision, reason });
}

function isPlainRecord(value: unknown): value is Record<string, unknown> {
  if (value === null || typeof value !== "object" || Array.isArray(value)) {
    return false;
  }

  const prototype = Object.getPrototypeOf(value);
  return prototype === Object.prototype || prototype === null;
}

function isCanonicalId(value: unknown): value is string {
  return (
    typeof value === "string" &&
    value.length >= 1 &&
    value.length <= 128 &&
    value === value.trim() &&
    /^[A-Za-z0-9][A-Za-z0-9._-]*$/.test(value)
  );
}

function isSafeRequestId(value: unknown): value is string {
  return (
    typeof value === "string" &&
    value.length >= 1 &&
    value.length <= 128 &&
    value === value.trim() &&
    /^[A-Za-z0-9][A-Za-z0-9_-]*$/.test(value)
  );
}

function validateNormalizedArguments(
  value: unknown,
  seen = new Set<object>(),
): value is Readonly<Record<string, unknown>> {
  if (!isPlainRecord(value)) {
    return false;
  }

  if (seen.has(value)) {
    return false;
  }
  seen.add(value);

  for (const key of Reflect.ownKeys(value)) {
    if (
      typeof key !== "string" ||
      key.length === 0 ||
      key === "__proto__" ||
      key === "constructor" ||
      key === "prototype"
    ) {
      return false;
    }

    const child = value[key];
    if (child === null || typeof child !== "object") {
      continue;
    }
    if (Array.isArray(child)) {
      for (const item of child) {
        if (
          item !== null &&
          typeof item === "object" &&
          !validateNormalizedArguments(item, seen)
        ) {
          return false;
        }
      }
      continue;
    }
    if (!validateNormalizedArguments(child, seen)) {
      return false;
    }
  }

  return true;
}

function validateRequest(
  request: GuardRequest,
  nowMs: number,
): GuardResult | undefined {
  if (!isPlainRecord(request)) {
    return result("deny", "Invalid action request.");
  }
  if (
    !isCanonicalId(request.actionId) ||
    !isCanonicalId(request.workspaceId)
  ) {
    return result("deny", "Invalid action request.");
  }

  if (request.targets !== undefined) {
    if (
      !Array.isArray(request.targets) ||
      request.targets.length > 256 ||
      request.targets.some((target) => !isCanonicalId(target))
    ) {
      return result("deny", "Invalid action targets.");
    }
  }

  if (
    request.normalizedArguments !== undefined &&
    !validateNormalizedArguments(request.normalizedArguments)
  ) {
    return result("deny", "Invalid normalized arguments.");
  }

  if (
    request.requestId !== undefined &&
    !isSafeRequestId(request.requestId)
  ) {
    return result("deny", "Invalid request identifier.");
  }

  if (request.expiresAt !== undefined) {
    if (
      typeof request.expiresAt !== "number" ||
      !Number.isSafeInteger(request.expiresAt) ||
      request.expiresAt <= nowMs
    ) {
      return result("deny", "Action authorization is expired or invalid.");
    }
  }

  return undefined;
}

export function createTrustedGuardContext(
  principal: TrustedGuardPrincipal,
  workspacePermissions: readonly TrustedWorkspacePermission[],
  safeMode: boolean,
): TrustedGuardContext {
  if (
    !isPlainRecord(principal) ||
    !isCanonicalId(principal.principalId) ||
    typeof safeMode !== "boolean"
  ) {
    throw new TypeError("Invalid trusted Guard principal.");
  }
  if (!Array.isArray(workspacePermissions) || workspacePermissions.length === 0) {
    throw new TypeError("Invalid trusted workspace permissions.");
  }

  const workspaceIds = new Set<string>();
  const permissions = workspacePermissions.map((permission) => {
    if (
      !isPlainRecord(permission) ||
      !isCanonicalId(permission.workspaceId) ||
      !Array.isArray(permission.allowedActions)
    ) {
      throw new TypeError("Invalid trusted workspace permission.");
    }
    if (workspaceIds.has(permission.workspaceId)) {
      throw new TypeError("Duplicate trusted workspace permission.");
    }
    workspaceIds.add(permission.workspaceId);

    const actionIds = new Set<GuardActionId>();
    for (const actionId of permission.allowedActions) {
      if (
        typeof actionId !== "string" ||
        !Object.hasOwn(ACTION_POLICY, actionId)
      ) {
        throw new TypeError("Invalid trusted action permission.");
      }
      if (actionIds.has(actionId as GuardActionId)) {
        throw new TypeError("Duplicate trusted action permission.");
      }
      actionIds.add(actionId as GuardActionId);
    }

    return Object.freeze({
      workspaceId: permission.workspaceId,
      allowedActions: Object.freeze([...actionIds]),
    });
  });

  return Object.freeze({
    principal: Object.freeze({
      principalId: principal.principalId,
    }),
    workspacePermissions: Object.freeze(permissions),
    safeMode,
  });
}

export function evaluateTrustedGuardAction(
  request: GuardRequest,
  context: TrustedGuardContext,
  nowMs = Date.now(),
): GuardResult {
  const invalidRequest = validateRequest(request, nowMs);
  if (invalidRequest) {
    return invalidRequest;
  }

  if (
    !isPlainRecord(context) ||
    !isPlainRecord(context.principal) ||
    !isCanonicalId(context.principal.principalId) ||
    !Array.isArray(context.workspacePermissions) ||
    typeof context.safeMode !== "boolean"
  ) {
    return result("deny", "Invalid security context.");
  }

  const risk = Object.hasOwn(ACTION_POLICY, request.actionId)
    ? ACTION_POLICY[request.actionId as GuardActionId]
    : undefined;
  if (!risk) {
    return result("deny", "Unknown action.");
  }

  const permission = context.workspacePermissions.find(
    (entry) => entry.workspaceId === request.workspaceId,
  );
  if (
    !permission ||
    !permission.allowedActions.includes(request.actionId as GuardActionId)
  ) {
    return result("deny", "Workspace access denied.");
  }

  if (risk === "read") {
    return result("allow", "Authorized read-only operation.");
  }
  if (context.safeMode) {
    return result("deny", "Safe Mode blocks modifying operations.");
  }
  if (risk === "modify") {
    return result("approval-required", "Explicit approval required.");
  }
  return result(
    "critical-approval-required",
    "Critical operation requires separate authorization.",
  );
}

export function evaluateGuardAction(
  request: GuardRequest,
  context: GuardContext,
  nowMs = Date.now(),
): GuardResult {
  const invalidRequest = validateRequest(request, nowMs);
  if (invalidRequest) {
    return invalidRequest;
  }
  if (
    !isPlainRecord(context) ||
    !Array.isArray(context.authorizedWorkspaces) ||
    typeof context.safeMode !== "boolean" ||
    context.authorizedWorkspaces.length === 0
  ) {
    return result("deny", "Invalid security context.");
  }

  const workspaceIds = new Set<string>();
  for (const workspaceId of context.authorizedWorkspaces) {
    if (!isCanonicalId(workspaceId) || workspaceIds.has(workspaceId)) {
      return result("deny", "Invalid security context.");
    }
    workspaceIds.add(workspaceId);
  }

  const risk = Object.hasOwn(
    ACTION_POLICY,
    request.actionId,
  )
    ? ACTION_POLICY[request.actionId as GuardActionId]
    : undefined;

  if (!risk) {
    return result("deny", "Unknown action.");
  }

  if (
    !context.authorizedWorkspaces.includes(
      request.workspaceId,
    )
  ) {
    return result("deny", "Workspace access denied.");
  }

  if (risk === "read") {
    return result(
      "allow",
      "Authorized read-only operation.",
    );
  }

  if (context.safeMode) {
    return result(
      "deny",
      "Safe Mode blocks modifying operations.",
    );
  }

  if (risk === "modify") {
    return result(
      "approval-required",
      "Explicit approval required.",
    );
  }

  return result(
    "critical-approval-required",
    "Critical operation requires separate authorization.",
  );
}
