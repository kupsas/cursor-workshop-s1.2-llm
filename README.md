# S1 Chatbot — Workshop project (build a tiny AI app in Cursor)

Welcome. If you just **cloned this repo** and are new to **Cursor**, this file is your map. Follow the steps in order; you do not need to know Next.js or TypeScript on day one.

## What you are doing here (big picture)

You are building a **simple web app** that talks to **Claude** (an LLM from Anthropic). You type in the browser; the app sends your message to your **server**; the server calls Claude with a **secret API key**; the answer streams back into the page.

That pattern — **browser → your API → LLM** — is how most real AI products keep keys safe. This repo is a small, working example you can **reshape** into something you care about.

---

## Before you start (checklist)

| You need | Why |
|----------|-----|
| **Node.js** (LTS, e.g. 20+) | Runs the app and `npm` |
| **This repo** on your machine | You already cloned it |
| **Cursor** installed | Your editor + AI pair programmer for the workshop |
| **Anthropic account** + API key | Claude calls cost a little credit; for a workshop, usually well under a dollar if you experiment sensibly |

---

## After you open the repo — do this first

### 1. Open the folder in Cursor

- In Cursor: **File → Open Folder** (or **Open…**) and choose the folder that contains this `README.md`.
- You should see `src/`, `package.json`, etc. in the sidebar.

**Tip:** Cursor is VS Code–like, plus an **AI chat** and **agent** you can ask to explain or change files. You are not expected to memorize every file.

### 2. Install dependencies (one time per clone)

Open the **terminal** in Cursor (**Terminal → New Terminal** or the shortcut you prefer), make sure you are **inside this project folder**, then run:

```bash
npm install
```

Wait until it finishes without errors.

### 3. Add your API key (required)

1. Copy the example env file:

   ```bash
   cp .env.example .env
   ```

2. Open **`.env`** (only on your machine — it is **not** committed to git).

3. Get an API key from [Anthropic Console](https://console.anthropic.com/) and paste it:

   ```bash
   ANTHROPIC_API_KEY=sk-ant-api03-...your-real-key...
   ```

4. **Never** paste your key into chat messages, screenshots, or GitHub. If you accidentally commit it, rotate the key in the console.

### 4. Run the app

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser. Send a message — you should see a reply streaming in.

To stop the server: in the terminal, press **Ctrl+C**.

---

## What you will *change* to “make it yours”

The workshop goal is not to become a Next.js expert in one hour. It is to **use Cursor** to steer a real codebase. There are three levers:

1. **System prompt** — What the AI is for and how it behaves. That is most of the “product.” Set it in **`.env`** as `SYSTEM_PROMPT` (see `.env.example`), or adjust the default string in `src/app/api/chat/route.ts` while learning.
2. **API route** — Where the server talks to Claude: `src/app/api/chat/route.ts`.
3. **UI** — What people see and click: `src/components/ChatInterface.tsx` (and the home page in `src/app/page.tsx`).

---

## How to use Cursor in this workshop (if you are new)

You do **not** need a perfect plan. Start messy, then refine.

1. **Open the chat** (AI panel in Cursor) and point it at the right context:
   - You can use **@Files** to attach `src/app/api/chat/route.ts` or `src/components/ChatInterface.tsx` so answers match *your* code.
2. **Ask for explanations first** if something confuses you, e.g. “Explain what `route.ts` does in one paragraph for a beginner.”
3. **Ask for small changes**, e.g. “Change the title on the home page to match my cricket expert idea.”
4. **Run the app after changes** (`npm run dev`) and see if it still works.

### Example prompts you can copy and edit

Replace the brackets with your own idea:

- *“Read `README.md` and `src/app/api/chat/route.ts`. I want a **topic expert** chatbot about **[topic]**. Write a `SYSTEM_PROMPT` I can paste into `.env` and tell me exactly which line to change if I want a stricter tone.”*

- *“In `ChatInterface.tsx`, add three **example question** buttons at the top that fill the input when clicked. Use short labels.”*

- *“The UI feels plain. Suggest small Tailwind-only tweaks in `ChatInterface.tsx` for spacing and readability — don’t rewrite the whole file.”*

Work in **small steps**, run the app often, and commit (if you use git) when something works.

---

## Ideas for your app (brainstorm here)

Pick one direction and lean on your **system prompt**:

- **Topic expert** — Only answers about one domain you know (cooking, cricket, fundraising, fitness…).
- **Tone adjuster** — User pastes text; assistant rewrites in formal / casual / ELI5 / etc. (you may tweak UI to a “paste box” later).
- **Summarizer** — Long paste → short summary + bullets.
- **Email drafter** — User describes the situation → draft email.
- **Recipe helper** — Ingredients in → recipe ideas out.

The difference between “generic chat” and “my app” is almost always the **system prompt** and a bit of UI clarity.

---

## Project map (where things live)

| What | File |
|------|------|
| Env vars (API key, system prompt, optional model) | `.env` (create from `.env.example`) |
| Claude call + streaming | `src/app/api/chat/route.ts` |
| Chat UI (messages, input, send) | `src/components/ChatInterface.tsx` |
| Landing copy / layout around the chat | `src/app/page.tsx`, `src/app/layout.tsx` |

---

## Important notes (read once)

- **API calls use money (a little).** For a short workshop, stay curious but avoid infinite loops or huge pasted documents.
- **Keys stay on the server.** This template calls Anthropic from `route.ts`, not from the browser, so your key is not exposed to visitors.
- **Streaming and history** — This starter already streams the reply and keeps **session** conversation in React state. Refreshing the page clears the thread (that is normal for a minimal demo).

---

## Stretch goals (if you finish early)

- “Copy last reply” button  
- Preset / example question chips (great Cursor exercise)  
- Deploy to [Vercel](https://vercel.com/) and add `ANTHROPIC_API_KEY` (and optional `SYSTEM_PROMPT`, `ANTHROPIC_MODEL`) in **Project → Settings → Environment Variables**

---

## Troubleshooting

| Symptom | Things to try |
|---------|-----------------|
| `Missing ANTHROPIC_API_KEY` | `.env` exists in project root, key is on one line, no quotes unless your key needs them, dev server restarted after editing `.env` |
| `npm: command not found` | Install Node LTS from [nodejs.org](https://nodejs.org/) and reopen the terminal |
| Port 3000 busy | Stop other apps using 3000, or run `npx next dev -p 3001` and open that port |
| Model / API errors | Check [Anthropic status](https://status.anthropic.com/) and that your key has access; optional: set `ANTHROPIC_MODEL` in `.env` per `.env.example` |

---

## Commands cheat sheet

```bash
npm install          # first-time setup
cp .env.example .env # then edit .env and add ANTHROPIC_API_KEY
npm run dev          # local development → http://localhost:3000
npm run build        # check production build (optional)
npm run lint         # ESLint (optional)
```

---

## Learn more

- [Next.js docs](https://nextjs.org/docs)  
- [Anthropic API docs](https://docs.anthropic.com/)  
- [Cursor documentation](https://cursor.com/docs)

You’ve got the same tools as everyone else in the room: the repo, Cursor, and curiosity. Pick one app idea, set a system prompt, and iterate. That is the workshop.
