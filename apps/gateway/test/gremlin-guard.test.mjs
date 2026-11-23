import test from "node:test";
import assert from "node:assert/strict";

import {
  evaluateGuardAction,
  evaluateTrustedGuardAction,
  createTrustedGuardContext,
} from "../../core/src/gremlin-guard.ts";

const authorized = {
  authorizedWorkspaces: ["project-alpha"],
  safeMode: false,
};

test("authorized read-only operation is allowed", () => {
  const result = evaluateGuardAction(
    {
      actionId: "workspace.read",
      workspaceId: "project-alpha",
    },
    authorized,
  );

  assert.equal(result.decision, "allow");
});

test("unauthorized workspace is denied", () => {
  const result = evaluateGuardAction(
    {
      actionId: "workspace.read",
      workspaceId: "project-beta",
    },
    authorized,
  );

  assert.equal(result.decision, "deny");
});

test("unknown actions fail closed", () => {
  const result = evaluateGuardAction(
    {
      actionId: "unknown.execute",
      workspaceId: "project-alpha",
    },
    authorized,
  );

  assert.equal(result.decision, "deny");
});

test("modifications require approval", () => {
  const result = evaluateGuardAction(
    {
      actionId: "settings.update",
      workspaceId: "project-alpha",
    },
    authorized,
  );

  assert.equal(
    result.decision,
    "approval-required",
  );
});

test("critical operations require separate approval", () => {
  const result = evaluateGuardAction(
    {
      actionId: "git.push",
      workspaceId: "project-alpha",
    },
    authorized,
  );

  assert.equal(
    result.decision,
    "critical-approval-required",
  );
});

test("Safe Mode blocks modifications", () => {
  const result = evaluateGuardAction(
    {
      actionId: "settings.update",
      workspaceId: "project-alpha",
    },
    {
      ...authorized,
      safeMode: true,
    },
  );

  assert.equal(result.decision, "deny");
});

test("Safe Mode preserves authorized read access", () => {
  const result = evaluateGuardAction(
    {
      actionId: "diagnostics.read",
      workspaceId: "project-alpha",
    },
    {
      ...authorized,
      safeMode: true,
    },
  );

  assert.equal(result.decision, "allow");
});

test("invalid security context fails closed", () => {
  const result = evaluateGuardAction(
    {
      actionId: "workspace.read",
      workspaceId: "project-alpha",
    },
    {
      authorizedWorkspaces: [],
      safeMode: false,
    },
  );

  assert.equal(result.decision, "deny");
});

test("Guard results are immutable", () => {
  const result = evaluateGuardAction(
    {
      actionId: "workspace.read",
      workspaceId: "project-alpha",
    },
    authorized,
  );

  assert.equal(Object.isFrozen(result), true);
});

test("malformed action IDs fail closed", () => {
  for (const actionId of ["", " workspace.read", "workspace.read\n", "../read"]) {
    const result = evaluateGuardAction(
      { actionId, workspaceId: "project-alpha" },
      authorized,
    );
    assert.equal(result.decision, "deny");
  }
});

test("malformed workspace IDs fail closed", () => {
  for (const workspaceId of ["", " project-alpha", "project-alpha\n", "../alpha"]) {
    const result = evaluateGuardAction(
      { actionId: "workspace.read", workspaceId },
      authorized,
    );
    assert.equal(result.decision, "deny");
  }
});

test("invalid target lists fail closed", () => {
  const result = evaluateGuardAction(
    {
      actionId: "files.delete",
      workspaceId: "project-alpha",
      targets: ["", "../../secret"],
    },
    authorized,
  );
  assert.equal(result.decision, "deny");
});

test("unsafe normalized argument keys fail closed", () => {
  const result = evaluateGuardAction(
    {
      actionId: "settings.update",
      workspaceId: "project-alpha",
      normalizedArguments: JSON.parse(
        '{"__proto__":{"polluted":true}}',
      ),
    },
    authorized,
  );
  assert.equal(result.decision, "deny");
});

test("expired action authorization fails closed", () => {
  const result = evaluateGuardAction(
    {
      actionId: "settings.update",
      workspaceId: "project-alpha",
      requestId: "approval-123",
      expiresAt: 100,
    },
    authorized,
    101,
  );
  assert.equal(result.decision, "deny");
  assert.equal(result.reason.includes("expired"), true);
});

test("malformed authorization context fails closed", () => {
  for (const context of [
    { authorizedWorkspaces: ["project-alpha", ""], safeMode: false },
    { authorizedWorkspaces: ["project-alpha", "project-alpha"], safeMode: false },
    { authorizedWorkspaces: ["project-alpha"], safeMode: "false" },
  ]) {
    const result = evaluateGuardAction(
      { actionId: "workspace.read", workspaceId: "project-alpha" },
      context,
    );
    assert.equal(result.decision, "deny");
  }
});

test("trusted principal context requires exact action permission", () => {
  const trusted = createTrustedGuardContext(
    { principalId: "principal-123" },
    [
      {
        workspaceId: "project-alpha",
        allowedActions: ["workspace.read", "settings.update"],
      },
    ],
    false,
  );

  assert.equal(
    evaluateTrustedGuardAction(
      { actionId: "workspace.read", workspaceId: "project-alpha" },
      trusted,
    ).decision,
    "allow",
  );
  assert.equal(
    evaluateTrustedGuardAction(
      { actionId: "diagnostics.read", workspaceId: "project-alpha" },
      trusted,
    ).decision,
    "deny",
  );
  assert.equal(
    evaluateTrustedGuardAction(
      { actionId: "settings.update", workspaceId: "project-alpha" },
      trusted,
    ).decision,
    "approval-required",
  );
  assert.equal(Object.isFrozen(trusted), true);
  assert.equal(Object.isFrozen(trusted.workspacePermissions), true);
});

test("trusted Safe Mode blocks modify and critical actions", () => {
  const trusted = createTrustedGuardContext(
    { principalId: "principal-123" },
    [
      {
        workspaceId: "project-alpha",
        allowedActions: [
          "workspace.read",
          "settings.update",
          "git.push",
        ],
      },
    ],
    true,
  );

  assert.equal(
    evaluateTrustedGuardAction(
      { actionId: "workspace.read", workspaceId: "project-alpha" },
      trusted,
    ).decision,
    "allow",
  );
  assert.equal(
    evaluateTrustedGuardAction(
      { actionId: "settings.update", workspaceId: "project-alpha" },
      trusted,
    ).decision,
    "deny",
  );
  assert.equal(
    evaluateTrustedGuardAction(
      { actionId: "git.push", workspaceId: "project-alpha" },
      trusted,
    ).decision,
    "deny",
  );
});

test("trusted context rejects unknown action permissions", () => {
  assert.throws(() =>
    createTrustedGuardContext(
      { principalId: "principal-123" },
      [
        {
          workspaceId: "project-alpha",
          allowedActions: ["unknown.execute"],
        },
      ],
      false,
    ),
  );
});
