import { sections } from "./sections.ts";

export function selectDashboardSections(
  columns: number,
  rows: number,
) {

    const getSection = (id: string) => {
      const section = sections.find((item) => item.id === id);

      if (!section) {
        throw new Error(`Missing dashboard section: ${id}`);
      }

      return section;
    };

    // Select the appropriate layout.
    const displaySections =
      columns >= 75 && rows >= 42
        ? sections
        : columns >= 58 && rows >= 35
          ? [
              { ...getSection("header"), top: 1 },
              { ...getSection("status"), top: 19 },
              { ...getSection("footer"), top: 29 },
            ]
          : [
              {
                id: "header",
                top: 1,
                content: "👾 SHELLGREMLIN",
              },
              {
                id: "status",
                top: 4,
                content: rows >= 14
                  ? [
                      "SYSTEM STATUS",
                      "--------------------------",
                      "🟢 Terminal UI: READY",
                      "⚪ Gateway: PENDING",
                      "⚪ AI Agent: PENDING",
                      "⚪ GremlinGuard: PENDING",
                      "⚪ Memory: PENDING",
                      "⚪ MCP: PENDING",
                    ].join("\n")
                  : "🟢 UI READY | ⚪ CORE PENDING",
              },
              {
                id: "footer",
                top: rows >= 14 ? 13 : 6,
                content: "Press Q to quit.",
              },
            ];

    return displaySections;
}
