# Engineering rules

Rules this codebase is written to. How the system is built, not what it does. A change that breaks a rule is wrong even if it works.

## Architecture

- Feature-sliced: grouped by feature (`auth`, `chat`, `documents`), not by file type.
- A feature is used only through its `index.ts`. No deep imports into another feature.
- Layers point one way: `features` → `platform` / `shared`. Shared never imports a feature.
- No circular dependencies.
- Thin controllers: validate, call a service, shape the response. Logic lives in `service/` / `domain/`.

## System design

Named principles the design holds to:

- **Separation of concerns (HLD).** API, domain logic, persistence and vector store are distinct layers; each owns one responsibility and talks over a defined contract.
- **Single responsibility + dependency inversion (LLD / SOLID).** Each module does one thing; controllers depend on service interfaces, not on Prisma or Chroma directly.
- **Single source of truth.** Relational truth (users, versions, ownership) lives in Postgres; vectors live in Chroma. Chroma is derived data, rebuildable from Postgres + files.
- **Least privilege / tenant isolation.** Every access is scoped to `userId`; a forged id returns nothing. No query can cross a tenant boundary.
- **Idempotency + safe ordering.** Deletes remove vectors before owning rows, so a retry can't orphan data; re-upload is versioned, never destructive.
- **Fail-fast vs graceful degradation.** Missing required config aborts startup; a down optional dependency (vector store) degrades to a logged error while the API stays up.
- **Stateless services, state at the edges.** The API holds no session state; auth is a signed httpOnly cookie, so the service scales horizontally.
- **Defense in depth.** Validation at the edge, ownership checks in the service, metadata filters at the store, prompt grounding at the LLM - no single check is the only guard.
- **Minimal, evolvable schema (YAGNI).** Tables and fields exist only for a current need; versioning lets documents change without migrations.
- **One way in, one way out.** One HTTP client, one response envelope, one error handler - predictable surfaces, no scattered special cases.

## Cases to handle while writing code

| Scenario | Rule |
| -------- | ---- |
| Another user's data | Filter by `userId` + owner check; forging an id returns nothing |
| Re-uploaded file | New version; queries shift to the latest, old stops answering |
| Answer not in sources | Answer only from context; return a fixed "not found" line |
| Delete | Remove vectors first, then cascade rows; no orphans |
| Empty / scanned PDF | Reject with a clear message, don't store nothing |
| Dependency down | Log and keep serving; surface the real error at call time |
| Unknown request fields | Strict schema rejects them; accept only required fields |
| New chat, no id yet | Create server-side, return id; no empty placeholder rows |
| Oversized / wrong file | Cap size, check mimetype |
| Session token | httpOnly cookie, never in JS or localStorage |
| Request floods | Rate-limit auth and API |
| Missing import / helper | Create it in the right layer; never leave a dangling reference |

## Coding rules

- Self-explaining names; no abbreviations needing a comment.
- No comments, no `console.log`, no dead code, no unused files/exports/deps.
- One file, one job; split past ~200 lines.
- Responses: `{ success, data }` / `{ success, message }` via `sendData` / `sendMessage` only.
- Validate every request body with a strict zod schema; no loose optionals.
- Throw `{ status, message }`; one error middleware handles it.
- Types in `types/` (frontend) or `shared/types` (backend).
- Frontend imports via `@/`; no `../../..` across layers.

## Commits

- Conventional Commits: `type(scope): subject`, imperative, lower case.
- Types: `feat`, `fix`, `refactor`, `chore`, `test`, `docs`, `style`, `perf`, `build`.
- One logical change per commit; no `.env`, build output, or `node_modules`.

## Done checklist

- `tsc --noEmit` (backend) and `next build` (frontend) pass.
- `madge --circular --extensions ts,tsx src` reports no cycles.
- `pnpm --filter frontend test` passes.

