export const sections = [
    {
      id: "title",
      top: 1,
      content: String.raw`   _____ __         ____ ______                     ___
  / ___// /_  ___  / / // ____/_______  ____ ___  / (_)___
  \__ \/ __ \/ _ \/ / // / __/ ___/ _ \/ __ '__ \/ / / __ \
 ___/ / / / /  __/ / // /_/ / /  /  __/ / / / / / / / / / /
/____/_/ /_/\___/_/_/ \____/_/   \___/_/ /_/ /_/_/_/ /_/`,
    },
    {
      id: "header",
      top: 8,
      content: String.raw`           /\__                       __/\
      ____/   _\_____________________/_   \____
     /   ___ /                         \ ___   \
    /___/   V    .-----------------.    V   \___\
    \           /  [==]     [==]   \           /
     \_________/       ___          \_________/
                 |    / ^ \     |
                 |   /V V V\    |
                  \  \_____/   /
                   \__________/
                ___/  |:::|  \___
               /___\__|:::|__/___\
                    /_/   \_\

             [ SHELLGREMLIN ]
          > ACCESS: LOCAL ONLY
          > MISCHIEF: ENABLED`,
    },
    {
      id: "status",
      top: 26,
      content: [
        "👾 SHELLGREMLIN SYSTEM STATUS",
        "----------------------------------------",
        "🟢 Terminal UI  : READY",
        "⚪ Gateway      : NOT IMPLEMENTED",
        "⚪ AI Agent     : NOT IMPLEMENTED",
        "⚪ GremlinGuard : NOT IMPLEMENTED",
        "⚪ Memory       : NOT IMPLEMENTED",
        "⚪ MCP Tools    : NOT CONNECTED",
      ].join("\n"),
    },
    {
      id: "footer",
      top: 36,
      content: [
        "⌨️ TERMINAL CONTROLS",
        "----------------------------------------",
        "Press Q to quit ShellGremlin.",
        "",
        "Your terminal. Your rules.",
      ].join("\n"),
    },
  ];
