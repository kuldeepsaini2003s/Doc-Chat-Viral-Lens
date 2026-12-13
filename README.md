# DocChat

Sign up, upload your PDFs, and ask questions about them. Answers come only from
your own documents, with citations, and never from another user's files or an
older version of a document.

## Stack

| Layer      | Choice |
| ---------- | ------ |
| Frontend   | Next.js (App Router), TypeScript, Tailwind, TanStack Query + Redux Toolkit |
| Backend    | Express, TypeScript, feature-sliced (features / platform / shared) |
| Database   | Postgres (Prisma) for users, conversations, documents |
| Vectors    | ChromaDB, with its own built-in local embedding model (no embedding API) |
| Answers    | Groq (`openai/gpt-oss-20b`) |
| Auth       | JWT in an httpOnly cookie, bcrypt password hash |

## Setup

**1. `backend/.env`** - paste this and fill in `GROQ_API_KEY` and `JWT_SECRET` (the rest work as is with `docker compose up`):

```
DATABASE_URL=postgresql://docchat:docchat@localhost:5432/docchat
CHROMA_URL=http://localhost:8000
GROQ_API_KEY=your_groq_api_key
JWT_SECRET=a_long_random_secret
CHAT_MODEL=openai/gpt-oss-20b
PORT=4000
CORS_ORIGIN=http://localhost:3000
ACCESS_TOKEN_EXPIRY=7d
MAX_UPLOAD_MB=25
```

`DATABASE_URL` and `CHROMA_URL` above point at the containers from `docker compose up`. To use a hosted database instead, just swap `DATABASE_URL` for its connection string.

**2. `frontend/.env`** - paste as is:

```
NEXT_PUBLIC_API_URL=http://localhost:4000
```

**3. Start Postgres + ChromaDB** (one command, leave it running): `docker compose up`

   Pulls and runs both databases automatically - Postgres on `:5432`, ChromaDB on `:8000` - persisting their data to `./pgdata` and `./chroma-data` in the project. Nothing to install or initialize by hand; `pnpm install` only installs the app, not the databases.

**4. Run** - two commands, nothing else:

| Command | Does |
| ------- | ---- |
| `pnpm install` | installs both apps |
| `pnpm dev` | prisma generate + db push, then backend `:4000` and frontend `:3000` with both logs |

Open http://localhost:3000.

## How it works

The app works like ChatGPT: a sidebar of conversations, one chat open at a time. Attach PDFs to a chat with the + button, then ask questions answered from that chat's files.

- **Upload** - the PDF is parsed page by page (text grouped by line position so tables don't collapse), split into overlapping chunks, and stored in Chroma with `{ userId, conversationId, versionId, documentName, version, page }`. A same-name file becomes a new version.
- **Ask** - the question is embedded and matched by cosine distance, filtered to this conversation and the latest ready version ids. Retrieved chunks are the only context the LLM sees.
- **Answer** - grounded strictly in those chunks, with citations to document, version and page; "not found" when they don't contain the answer.
- **Delete** - vectors removed from Chroma first, then documents, versions and messages cascade in Postgres. No soft-delete.

## Trade-offs

Each of these is a decision with a cost I chose to accept, not an oversight.

| Decision | Why | Cost I accepted |
| -------- | --- | --------------- |
| **ChromaDB over pgvector** | Keeps vectors out of Postgres, purpose-built for similarity | A second store to keep in sync; the "latest version, this conversation" rule becomes a Postgres lookup feeding a Chroma filter, and deletes must touch both |
| **Chroma's local embeddings** | No embedding API, no key, nothing leaves the machine for retrieval | A smaller model than a hosted one, so retrieval quality is slightly lower |
| **Groq for answers** | Answer quality matters most here; free tier runs open models fast | Dependent on a hosted model for the one step that needs it |
| **Versions over overwriting** | Old answers can never leak from a replaced file | Extra rows and a "latest version" lookup on every query |
| **Refuse over guess** | A confidently wrong answer is worse than "not found" | Sometimes declines a question the documents nearly answer |
| **Embedding inside the upload request** | Simple, no job queue to run | A very large PDF makes one upload request slow; a queue is the fix |
| **Request/response, no streaming** | Simpler client and server; answers are short | No token-by-token typing effect |

## Edge cases and corner cases handled

These are the cases I designed for, not ones I patched after they broke. This is a system with user data, multiple stores and an LLM in the loop, so most of the work is in the boundaries.

| Case | What could go wrong | How it's handled |
| ---- | ------------------- | ---------------- |
| **User isolation** | One user retrieving another's chunks | Every Chroma query is filtered by `userId` + `conversationId`; conversations are owned, and ownership is re-checked on every read, ask, upload and delete |
| **Re-uploading a file** | The old version keeps answering | A same-name upload becomes a new `DocumentVersion`; retrieval reads the latest ready version ids from Postgres and filters Chroma to them, so old vectors stop answering without being deleted |
| **Answer not in the documents** | The model invents an answer | The prompt forces answering only from the retrieved excerpts and to reply with a fixed "not found" line otherwise; matches below a similarity floor are dropped first |
| **Deleting data** | Orphaned vectors left in Chroma | Delete purges Chroma **before** cascading the Postgres rows, so a failure can't leave vectors without their owning record |
| **Scanned / image-only PDF** | Empty text, silent bad upload | Parsed text is checked; an upload with no extractable text is rejected with a clear message instead of storing nothing |
| **Chroma temporarily down** | Whole backend won't boot | Startup logs a warning and keeps serving, so the API and its logs stay up; the upload/ask paths surface the real error at call time |
| **Wrong / extra request fields** | Loose payloads reaching the DB | Every request body is validated with a strict zod schema - unknown fields are rejected, not silently dropped; the frontend sends only the required fields |
| **First message in a new chat** | No conversation id yet | The first ask or upload creates the conversation server-side and returns its id; the client adopts it, so there are no empty placeholder chats |
| **Large uploads / bad types** | Memory blowups, non-PDFs | Upload size is capped and the mimetype is checked; only PDFs are accepted |
| **Token stolen from JS** | XSS reads the session | JWT lives in an httpOnly cookie, never in JavaScript or localStorage |
| **Request floods** | Brute-force login, cost spikes | Rate limits on auth (tight) and the API (looser) |
| **Small talk burns tokens** | Every "hi" hits the LLM | Greetings and capability questions are answered from canned responses; the LLM is only called when there is a real question |