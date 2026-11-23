import {
  createCliRenderer,
  TextRenderable,
} from "@opentui/core";
import { selectDashboardSections } from "./dashboard/layout.ts";
import { createLocalGatewaySession } from "./gateway/session.ts";
import { createQuitHandler } from "./lifecycle/quit.ts";

export function getGreeting(): string {
  return "ShellGremlin initialization successful.";
}

export async function startShellGremlin(): Promise<void> {
  const session = await createLocalGatewaySession();

  let renderer: Awaited<ReturnType<typeof createCliRenderer>>;

  try {
    renderer = await createCliRenderer({
      exitOnCtrlC: false,
    });
  } catch (error) {
    await session.close();
    throw error;
  }



  // Maintain UI elements across terminal resize events.
  const rendered = new Map<string, TextRenderable>();

  const renderDashboard = (): void => {
    const displaySections = selectDashboardSections(
      renderer.terminalWidth,
      renderer.terminalHeight,
    );

    const visibleIds = new Set(
      displaySections.map((section) => section.id),
    );

    // Hide elements not used by the current layout.
    for (const [id, element] of rendered) {
      element.visible = visibleIds.has(id);
    }

    // Update existing elements or create missing ones.
    for (const section of displaySections) {
      const content =
        section.id === "status"
          ? section.content
              .replace(
                "⚪ Gateway      : NOT IMPLEMENTED",
                "🟢 Gateway      : READY (IN-PROCESS)",
              )
              .replace(
                "⚪ Gateway: PENDING",
                "🟢 Gateway: READY (IN-PROCESS)",
              )
              .replace(
                "🟢 UI READY | ⚪ CORE PENDING",
                "🟢 UI/GW READY | ⚪ CORE PENDING",
              )
          : section.content;

      const existing = rendered.get(section.id);

      if (existing) {
        existing.content = content;
        existing.top = section.top;
        existing.visible = true;
        continue;
      }

      const element = new TextRenderable(renderer, {
        id: `shellgremlin-${section.id}`,
        content,
        fg:
          section.id === "title"
            ? "#60A5FA"
            : section.id === "header"
              ? "#22D3EE"
              : section.id === "status"
                ? "#E0F2FE"
                : "#60A5FA",
        position: "absolute",
        left: 2,
        top: section.top,
      });

      renderer.root.add(element);
      rendered.set(section.id, element);
    }
  };

  // React automatically when terminal dimensions change.
  renderer.on("resize", renderDashboard);

  // Render the initial dashboard.
  renderDashboard();

  const handleQuit = createQuitHandler(renderer, session);

  renderer.keyInput.on("keypress", (key) => {
    const shutdown = handleQuit(key);

    if (shutdown) {
      void shutdown.catch((error: unknown) => {
        console.error("ShellGremlin shutdown failed:", error);
        process.exitCode = 1;
      });
    }
  });

  renderer.start();
}
