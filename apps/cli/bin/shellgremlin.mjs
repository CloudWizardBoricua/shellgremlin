#!/usr/bin/env node

const command = process.argv[2];

if (command === "tui" && process.argv.length === 3) {
  try {
    const { startShellGremlin } =
      await import("../src/index.ts");

    await startShellGremlin();
  } catch (error) {
    console.error("ShellGremlin startup failed:", error);
    process.exitCode = 1;
  }
} else if (
  command === "--help" ||
  command === "-h" ||
  command === undefined
) {
  console.log("ShellGremlin CLI");
  console.log("");
  console.log("Usage:");
  console.log("  shellgremlin tui    Launch terminal dashboard");
  console.log("  shellgremlin --help Show available commands");
} else {
  console.error(`Unknown command: ${command}`);
  process.exitCode = 1;
}
