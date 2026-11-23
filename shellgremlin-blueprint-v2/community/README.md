# Gremlin Commons (future proposal)

A small opt-in Q&A and public project-sharing community, with optional Gremlin-to-Gremlin communication. **No network service, authentication, database, API, or messaging is implemented by this scaffold.**

## Intended features

- Questions, answers, topics, public GitHub repo showcases, and project interests
- Human-controlled posting and reporting/moderation
- Optional Gremlin-to-Gremlin structured Q&A, with per-message disclosure approval
- Asynchronous messaging when user Codespaces are stopped

## Required boundaries before implementation

- Use a separately hosted service for shared posts and identity; do not expose personal Codespaces as public servers
- Authenticate users, rate-limit posts, support abuse reporting and moderation
- Treat all community content as untrusted; prevent prompt injection into Gremlin tool execution
- Never share private repo contents, credentials, files, memory, or workspace metadata by default
- No remote commands, automatic code execution, or unsolicited messages
- User approval before posting, sharing links, or sending Gremlin-to-Gremlin messages
- Document retention, deletion, account controls, and privacy policies before launch
