/**
 * Connects Q-to-quit with terminal and gateway cleanup.
 * Repeated Q presses share the same shutdown operation.
 */
export function createQuitHandler(
  renderer: { destroy(): void },
  session: { close(): Promise<void> },
) {
  let shutdown: Promise<void> | undefined;

  return (key: { name: string }): Promise<void> | undefined => {
    if (key.name.toLowerCase() !== "q") {
      return undefined;
    }

    shutdown ??= Promise.resolve().then(async () => {
      try {
        renderer.destroy();
      } finally {
        await session.close();
      }
    });

    return shutdown;
  };
}
