#!/usr/bin/env python3
"""ShellGremlin architecture scaffold: 34 roadmap items + community and guides.
Preview by default. Standard library only. Never overwrites files.
"""
import argparse
import json
import os
import shutil
import sys
from pathlib import Path

FEATURES = [
(1,'neon-theme','Centralized neon theme'),(2,'onboarding','Guided first-run onboarding'),
(3,'gremlin-identity','Personal Gremlin identity'),(4,'specializations','Technical specialization profiles'),
(5,'toolkit','On-demand setup and repair toolkit'),(6,'personality','Configurable personality and quiet hours'),
(7,'daily-goals','Daily goals and reviews'),(8,'project-hub','Projects and milestones'),
(9,'script-center','Approved reusable scripts'),(10,'memory-vault','Scoped memory vault'),
(11,'automation-scheduler','Automation scheduling'),(12,'recovery-vault','Configuration recovery'),
(13,'skills-center','Curated skills center'),(14,'resource-intelligence','Resource and cost intelligence'),
(15,'foundation-first','Foundation-first sequencing'),(16,'codespaces-storage','Codespaces-local storage'),
(17,'gremlin-guard','Permission-based guard'),(18,'background-runtime','Single managed runtime'),
(19,'command-center','CLI and dashboard command center'),(20,'ai-adapters','Multi-provider AI adapters'),
(21,'proving-grounds','Testing and evaluation'),(22,'mission-control','Resumable mission control'),
(23,'diagnostics','Structured diagnostics'),(24,'security-profiles','Security profiles'),
(25,'managed-updates','Reviewed updates'),(26,'secrets-integration','Codespaces secrets integration'),
(27,'context-intelligence','Scoped context retrieval'),(28,'emergency-stop','Persistent safe mode and emergency stop'),
(29,'backup-recovery','Encrypted manual backups and guided restore'),
(30,'development-journal','Development journal and evidence'),
(31,'alert-center','Prioritized alerts'),(32,'resilience-mode','AI-independent degraded mode'),
(33,'workspace-isolation','Workspace isolation'),(34,'resource-governor','Execution and spending limits')]

GUIDES = {
'mobile-development': ('Mobile Development', [('Expo Tools','VS Code extension / Expo workflow'),('ESLint','VS Code extension / lint feedback'),('Prettier','VS Code extension / formatting'),('Android SDK and ADB','Optional toolchain; substantial disk usage; avoid emulators in standard Codespaces')]),
'cybersecurity': ('Cybersecurity', [('GitHub security features','Dependency and secret alerts'),('Semgrep','Optional static analysis CLI; assess runtime and disk needs'),('Gitleaks','Optional secret-scanning CLI; validate trusted installation source')]),
'cloud-devops': ('Cloud and DevOps', [('GitHub Actions','CI/CD workflows'),('Terraform','Optional infrastructure CLI; do not auto-install'),('Azure CLI / AWS CLI','Optional cloud tools; use least-privilege credentials')]),
'software-engineering': ('Software Engineering', [('ESLint','JavaScript/TypeScript linting'),('Prettier','Formatting'),('Python extension','Python tooling'),('GitLens','Git history exploration')]),
'data-databases': ('Data and Databases', [('SQLite','Local development database'),('SQLTools','Optional database client extension'),('PostgreSQL client','Optional client, not a database server')]),
'networking': ('Networking', [('dig / nslookup','DNS diagnostics'),('curl','HTTP/TLS connectivity'),('Wireshark','Local workstation tool, not a default Codespace install')]),
}

def json_text(obj): return json.dumps(obj, indent=2, ensure_ascii=False)+'\n'
def add(files,path,content): files[path]=content

def make_files():
    files={}
    add(files,'README.md', '''# ShellGremlin Blueprint v2\n\n**Architecture scaffold only — NOT working features.**\n\nThis blueprint captures roadmap decisions **1–34**, the approved curated Extension Center (**#36**), and two newly discussed **proposals**: Developer Guides and Gremlin Commons. **#35 is deferred; #37 is unapproved.** No implementation or security hardening is implied.\n\n- No npm/pip dependencies, Docker images, AI models, SDKs, background services, or network calls.\n- Does not modify existing ShellGremlin source files, configuration, README, or Git state.\n- All generated content stays inside `shellgremlin-blueprint-v2/`.\n- The CLI/TUI/dashboard are proposed consumers of shared contracts, not newly implemented interfaces.\n\n## Suggested sequence\n\n1. Review this blueprint against the existing backend before integrating anything.\n2. Implement permission enforcement, emergency stop, storage protections, and diagnostics first.\n3. Add feature implementations individually with tests and explicit approval.\n4. Publish reviewed Markdown guides independently of installing development tools.\n5. Treat Gremlin Commons as a separate future hosted service, not a Codespace-hosted public server.\n\n## Security note\n\nThe manifest, TypeScript contracts, and JSON policy files are documentation and placeholders. They do not enforce permissions, quotas, encryption, isolation, backups, or authentication.\n''')
    manifest={'schemaVersion':2,'status':'planning-scaffold-not-implemented','implementationProgressEstimatePercent':22,'roadmap':[{'decision':n,'id':slug,'title':title,'state':'approved-plan','implemented':False,'verified':False} for n,slug,title in FEATURES], 'otherDecisions':[{'decision':35,'state':'deferred','title':'Unified Approval Queue'},{'decision':36,'state':'approved-plan','title':'Curated Extension Center'},{'decision':37,'state':'not-approved','title':'Extension activation strategy'}], 'proposals':[{'id':'developer-guides','state':'discussed-not-approved-for-implementation'},{'id':'gremlin-commons','state':'discussed-not-approved-for-implementation'}]}
    add(files,'manifest.json',json_text(manifest))
    add(files,'.gitignore','''# Future runtime artifacts must stay out of Git\n/runtime/\n*.sqlite\n*.sqlite-*\n*.db\n*.log\n*.jsonl\n*.tar.gz\n*.zip\n.env\n.env.*\n''')
    add(files,'config/resource-targets.json',json_text({'state':'non-enforced-planning-targets','freeDiskFloorMiB':2048,'runtimeBudgetMiB':512,'logTargetMiB':64,'traceTargetMiB':64,'cacheTargetMiB':128,'temporaryTargetMiB':128,'databaseTargetMiB':128,'maxConcurrentJobs':2,'defaultTimeoutSeconds':600,'note':'These are NOT hard quotas. Actual disk usage depends on Codespace size, existing repo, dependencies and runtime behavior.'}))
    add(files,'config/security-principles.json',json_text({'state':'not-enforced','readOnlyByDefault':True,'criticalActionsRequireExplicitUserAuthorization':True,'secretsNeverInLogs':True,'crossWorkspaceAccessRequiresAuthorization':True,'externalPublicationRequiresAuthorization':True,'autoInstallDependencies':False,'autoStartServices':False,'autoContactOtherUsers':False,'noUntrustedCodeExecution':True}))
    add(files,'src/contracts.ts','''/** Planning-only type definitions. Not imported by the existing app. */\nexport type PlanState = 'approved-plan' | 'proposed' | 'deferred';\nexport interface FeatureDescriptor {\n  readonly id: string;\n  readonly title: string;\n  readonly decision?: number;\n  readonly state: PlanState;\n  readonly implemented: false;\n}\nexport interface ExtensionManifest {\n  readonly id: string;\n  readonly version: string;\n  readonly requestedPermissions: readonly string[];\n  readonly background: false;\n  readonly optionalDependencies: readonly string[];\n}\n''')
    for n,slug,title in FEATURES:
        directory=f'src/features/{n:02d}-{slug}'
        add(files,f'{directory}/index.ts',f'''import type {{ FeatureDescriptor }} from '../../contracts.ts';\n\n/** Decision #{n}: placeholder, not a functional implementation. */\nexport const descriptor: FeatureDescriptor = {{\n  id: '{slug}',\n  title: {json.dumps(title)},\n  decision: {n},\n  state: 'approved-plan',\n  implemented: false,\n}};\n''')
        add(files,f'{directory}/README.md',f'''# Decision #{n}: {title}\n\nStatus: **Approved plan — not implemented**\n\n- [ ] Review existing ShellGremlin code to avoid duplicate services\n- [ ] Define contracts and acceptance tests\n- [ ] Define threat model, permissions, and resource limits\n- [ ] Implement without breaking existing CLI/dashboard\n- [ ] Verify tests, security behavior, and Codespaces resource usage\n''')
    add(files,'extensions/README.md','''# Curated Extension Center — Decision #36\n\n**Approved architecture, not implemented.** Built-in, reviewed extensions first; third-party packages later only with isolation and permission validation.\n\nDecision #37 (install/activation method) is **not approved**. This blueprint makes no assumption about automatic installation or activation.\n\nThe example manifests below are descriptive; a manifest is not a security boundary.\n''')
    ext = [('github-gremlin','GitHub repository read-only diagnostics',['github:read','repository:read']),('devops-gremlin','Build and CI diagnostics',['workspace:read']),('security-gremlin','Read-only security diagnostics',['workspace:read']),('system-gremlin','Local system health',['system:read']),('script-gremlin','Curated scripts catalog',['scripts:list'])]
    for name,desc,perms in ext:
        add(files,f'extensions/catalog/{name}.json',json_text({'id':name,'version':'0.0.0-scaffold','description':desc,'state':'not-implemented','requestedPermissions':perms,'background':False,'optionalDependencies':[],'executionEnabled':False}))
    add(files,'guides/README.md','''# Gremlin Developer Guides (proposal)\n\nHuman-readable, version-controlled recommendations. **No VS Code extensions, SDKs, or tools are installed.**\n\nEach guide should be reviewed regularly for compatibility, trustworthiness, disk footprint, and official links. Include a reviewed date and maintainer before publishing. Cached copies may be displayed when offline.\n\nGuides are recommendations, not endorsements or automatic setup scripts.\n''')
    for slug,(title,items) in GUIDES.items():
        lines=[f'# {title}','', '**Status: draft recommendations; verify current compatibility before publishing.**','', '| Suggested tool | Why consider it |','|---|---|']
        for name,reason in items: lines.append(f'| {name} | {reason} |')
        lines += ['','## Codespaces guidance','','Prefer lightweight extensions. Install heavy SDKs, emulators, databases, and cloud CLIs only if needed. Review available disk and memory first.','','## Maintenance','','- Last reviewed: Not yet verified','- Official source links: To be added during review','- Owner: Unassigned','']
        add(files,f'guides/{slug}/README.md','\n'.join(lines))
    add(files,'community/README.md','''# Gremlin Commons (future proposal)\n\nA small opt-in Q&A and public project-sharing community, with optional Gremlin-to-Gremlin communication. **No network service, authentication, database, API, or messaging is implemented by this scaffold.**\n\n## Intended features\n\n- Questions, answers, topics, public GitHub repo showcases, and project interests\n- Human-controlled posting and reporting/moderation\n- Optional Gremlin-to-Gremlin structured Q&A, with per-message disclosure approval\n- Asynchronous messaging when user Codespaces are stopped\n\n## Required boundaries before implementation\n\n- Use a separately hosted service for shared posts and identity; do not expose personal Codespaces as public servers\n- Authenticate users, rate-limit posts, support abuse reporting and moderation\n- Treat all community content as untrusted; prevent prompt injection into Gremlin tool execution\n- Never share private repo contents, credentials, files, memory, or workspace metadata by default\n- No remote commands, automatic code execution, or unsolicited messages\n- User approval before posting, sharing links, or sending Gremlin-to-Gremlin messages\n- Document retention, deletion, account controls, and privacy policies before launch\n''')
    add(files,'community/contracts.ts','''/** Conceptual wire types; NOT a network implementation. */\nexport interface PublicQuestionDraft {\n  readonly title: string;\n  readonly body: string;\n  readonly topics: readonly string[];\n  readonly publicRepoUrl?: string;\n  readonly requiresHumanApproval: true;\n}\nexport interface GremlinQuestionDraft {\n  readonly recipientPublicId: string;\n  readonly question: string;\n  readonly sharedContextPreview: string;\n  readonly requiresHumanApproval: true;\n}\n''')
    add(files,'docs/phase-3-plan.md','''# Suggested Phase 3 sequencing (not an implementation authorization)\n\n1. Inventory existing backend and verify baseline tests.\n2. Introduce shared contracts, storage safety, and bounded diagnostics.\n3. Implement Gremlin Guard enforcement and persistent Safe Mode with tests.\n4. Add other features incrementally with explicit scope and acceptance criteria.\n5. Integrate documentation guides; keep community as a separate future service.\n\nDo not activate 34 features simultaneously. Decision #35 remains deferred.\n''')
    add(files,'docs/codespaces-budget.md','''# Codespaces footprint policy\n\nThe scaffold consists of small text files only; it starts no processes and downloads nothing.\n\n## Proposed operating targets (NOT enforced)\n\n- Preserve at least 2 GiB free disk before large installations or data generation\n- Target <=512 MiB of ShellGremlin runtime data, separate from repo/toolchains\n- Cap logs and traces when implementing retention; avoid auto-deleting user files\n- Use one shared backend; no per-feature daemons or databases\n- Do not install Android emulators, cloud SDKs, local LLMs, or container images by default\n- Inspect `df -h .`, `du -sh .`, `free -h` and `git status --short`\n\nDisk targets are not a guarantee that a particular Codespace has enough capacity. Check the actual machine.\n''')
    return files

def main():
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument('--root',default='.',help='Repository root')
    p.add_argument('--apply',action='store_true',help='Create missing files (preview by default)')
    args=p.parse_args()
    root=Path(args.root).expanduser().resolve()
    if not root.is_dir() or not (root/'.git').exists(): p.error('Expected an existing Git repository root')
    base=root/'shellgremlin-blueprint-v2'
    if base.is_symlink(): p.error('Refusing symlinked scaffold directory')
    files=make_files()
    existing=[]; pending=[]
    for rel,content in files.items():
        target=base/rel
        if target.exists() or target.is_symlink(): existing.append(rel)
        else: pending.append((rel,content))
    bytes_est=sum(len(c.encode('utf-8')) for _,c in pending)
    usage=shutil.disk_usage(root)
    print(f'Repository: {root}\nDestination: {base}\nRoadmap decisions: 34\nAdditional: curated extensions (#36), developer guides, Commons proposal\nFiles to create: {len(pending)}; existing files skipped: {len(existing)}\nNew text size: {bytes_est/1024:.1f} KiB\nFree disk: {usage.free/(1024**3):.2f} GiB\nMode: {"APPLY" if args.apply else "PREVIEW"}')
    if usage.free < 2*1024**3: print('WARNING: Less than the proposed 2 GiB free-space floor')
    if not args.apply:
        print('No files written. Use --apply only after reviewing this preview.')
        return
    created=0
    for rel,content in pending:
        target=base/rel
        # Refuse any existing symlink in the directory chain.
        parent=target.parent
        chain=[]
        while parent!=root and parent!=parent.parent:
            chain.append(parent)
            parent=parent.parent
        if any(x.is_symlink() for x in chain):
            print(f'SKIP unsafe symlink parent: {rel}',file=sys.stderr)
            continue
        target.parent.mkdir(parents=True,exist_ok=True)
        try:
            with target.open('x',encoding='utf-8') as f: f.write(content)
            created+=1
        except FileExistsError: print(f'SKIP existing: {rel}')
    print(f'Created {created} files. Existing files untouched. No installs, services, Git commits, or network calls.')

if __name__=='__main__': main()
