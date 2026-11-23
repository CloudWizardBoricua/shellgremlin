# Codespaces footprint policy

The scaffold consists of small text files only; it starts no processes and downloads nothing.

## Proposed operating targets (NOT enforced)

- Preserve at least 2 GiB free disk before large installations or data generation
- Target <=512 MiB of ShellGremlin runtime data, separate from repo/toolchains
- Cap logs and traces when implementing retention; avoid auto-deleting user files
- Use one shared backend; no per-feature daemons or databases
- Do not install Android emulators, cloud SDKs, local LLMs, or container images by default
- Inspect `df -h .`, `du -sh .`, `free -h` and `git status --short`

Disk targets are not a guarantee that a particular Codespace has enough capacity. Check the actual machine.
