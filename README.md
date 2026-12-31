<div align="center">

<img src="frontend/public/pwa-512.png" alt="skillgrowth" width="120">

# skillgrowth

[![CI](https://github.com/tkm112345/skillgrowth/actions/workflows/ci.yml/badge.svg)](https://github.com/tkm112345/skillgrowth/actions/workflows/ci.yml)
[![CodeQL](https://img.shields.io/github/actions/workflow/status/tkm112345/skillgrowth/codeql.yml?branch=main&label=CodeQL)](https://github.com/tkm112345/skillgrowth/actions/workflows/codeql.yml)
[![Release](https://img.shields.io/github/v/release/tkm112345/skillgrowth?style=flat&label=Latest%20version)](https://github.com/tkm112345/skillgrowth/releases)
[![License: MIT](https://img.shields.io/github/license/tkm112345/skillgrowth?style=flat)](LICENSE)
<br>
[![Docker image](https://img.shields.io/badge/docker-ghcr.io-2496ED?logo=docker&logoColor=white)](https://github.com/tkm112345/skillgrowth/pkgs/container/skillgrowth)
[![Self-hosted](https://img.shields.io/badge/self--hosted-your%20data%2C%20your%20server-4c1)](#quick-start)
[![LLM](https://img.shields.io/badge/LLM-any%20OpenAI--compatible%20%28optional%29-8A2BE2)](#example-llm-configurations)
[![PWA](https://img.shields.io/badge/PWA-installable-5A0FC8?logo=pwa&logoColor=white)](docs/FEATURES.md)
[![Languages](https://img.shields.io/badge/UI-English%20%7C%20%E6%97%A5%E6%9C%AC%E8%AA%9E%20%7C%20%E7%AE%80%E4%BD%93%E4%B8%AD%E6%96%87-blue)](README.ja.md)
<br>
![Python 3.14](https://img.shields.io/badge/Python-3.14-3776AB?logo=python&logoColor=white)
![FastAPI](https://img.shields.io/badge/FastAPI-009688?logo=fastapi&logoColor=white)
![Vue 3](https://img.shields.io/badge/Vue-3-4FC08D?logo=vuedotjs&logoColor=white)
![SQLite](https://img.shields.io/badge/SQLite-003B57?logo=sqlite&logoColor=white)

[日本語](README.ja.md)

</div>

**Write down what you did. skillgrowth turns it into a skill map and a
resume you can send.** Self-hosted, so your career record stays on your
own server.

- **Log as you go** — a one-line quick update, a certificate photo, a book
  or talk, a project. Or import your existing resume (`.docx`/`.pdf`) to
  start with your history already filled in.
- **Skills extracted for you** — any OpenAI-compatible LLM (OpenAI,
  Claude, a local Ollama...) pulls skills out of each entry, with years of
  experience from your projects. Optional: everything else works without one.
- **Resume on demand** — Markdown, your own Word template, or a Japanese
  rirekisho/shokumu-keirekisho, generated from your data without an LLM.

**Who it's for:** working professionals building their career over the
long term — but it's especially useful if you're actively job hunting or
considering a change, since your skills, activity, and history are
already organized into a ready-to-use resume the moment you need one,
instead of having to reconstruct them from memory under time pressure.

Quick update → skill extraction → the extracted skills showing up on the
Skills page, the core evidence-to-skill loop skillgrowth is built around:

![A quick update being typed in, submitted, and the two skills it extracted appearing on the Skills page](docs/images/demo-quick-update.gif)

> **A note on terminology:** every "skill" in this app is one of *your own*
> career/professional skills (e.g. "Python", "public speaking", "project
> management") — not an AI "skill" in the sense of a Claude Code Skill, an
> LLM plugin, or an agent capability. skillgrowth tracks skills that belong
> to you as a person; the LLM it optionally talks to is just a tool it
> uses to extract and match them, not a source of skills itself.

## Why

Your career history keeps ending up on someone else's platform. During a
job search, it's a recruiter's site. During a performance review, it's
your employer's internal HR system. Either way, that data was never
really yours — and when you leave, it stays behind. What you're actually
left holding, if anything, is a handful of scattered Word and Excel files
you happened to save yourself.

skillgrowth exists to fix that: your career record — skills, evidence,
history, resume — lives on your own server, under your own control, built
up on your own initiative rather than only when a job search or an annual
review forces you to think about it. The goal is a skill set that's
genuinely yours, portable across employers, not something a company's
database happens to be holding onto this year.

Every piece of activity you feed it — a quick update, a certification
photo, an education/employment/project record, a reading/talk/certification
entry — is kept as an append-only activity log. An LLM extracts skills
from that activity and matches them against skills you already have, so
your skill picture and a ready-to-use resume can be derived from the log
at any time — the resume itself is generated from a fixed template, no
LLM required. Skills can also be added directly (one at a time, or in bulk
via CSV) when you don't have free-text activity to extract from, or
drafted in bulk from an existing resume (reviewed and confirmed before
anything is saved) if you'd rather not type years of history in by hand.

```mermaid
flowchart LR
  U1[Quick update] --> E[(Activity log)]
  U2[Certification image] --> E
  U3[Education / Employment / Project] --> E
  U4[Reading / talk / certification entry] --> E
  U5[Manual add / CSV import] --> S[(Skill)]
  U6[Resume import - reviewed draft] --> E
  U6 --> S
  E --> L[LLM extraction + matching]
  L --> S
  S --> V[Current skill view]
  S --> X[Resume export - no LLM]
  S --> G[AI Career Support: career consult / job gap check / growth guidance]
```

See [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) for the full data model and
request flow.

## Features

Every feature in detail: [docs/FEATURES.md](docs/FEATURES.md) ([日本語](docs/FEATURES.ja.md)).

### Record what you do
- **Quick update** — one line on the Dashboard; the skills in it are extracted for you.
- **Activity** — books, talks and certifications (with a certificate photo), in one chronological feed you can correct or prune.
- **Profile** — education, employment and projects.
- **Resume Import** — draft all of that from an existing `.docx`/`.pdf` resume; nothing is saved until you confirm each item.
- **Portfolio & Bookmarks** — work samples with links and files, and articles worth keeping.

### See where you stand
- **Skills** — every skill with its category, a 1–5 proficiency and years of experience computed from your projects.
- **Certifications** — earned ones with expiry dates, plus the ones you're planning to take.
- **Skill Network** — a graph of your skills and the jobs, projects and certifications behind them.
- **Dashboard** — monthly activity and skill-category charts.

### Plan where you're going
- **Vision & career goals** — a free-form vision, plus this-year / 5-year / 10-year goals with their edit history.
- **Self Feedback** — dated reviews: what you did, how it went, what to carry forward.
- **AI Career Support** — a career-consultant chat grounded in your data, growth guidance toward your goals, and a job-posting gap check. The only features that call an LLM on demand.

### Produce documents
- **Resume** — a Markdown resume from a fixed template, your own Word or Markdown template, or a Japanese rirekisho — all filled from your data without an LLM.

### Run it your way
- **Self-hosted** — one Docker container and a SQLite file; optional Basic Auth and HTTPS (Caddy).
- **Any OpenAI-compatible LLM, or none** — OpenAI, Claude, a local Ollama…; skill extraction is off until you turn it on.
- **Phone and offline** — installable as a PWA; entries made offline are sent when you're back online.
- **English / 日本語**, light/dark themes, full backup & restore, and one-click sample data.
- **Extensions & MCP** — consultant personas, a Slack integration, and an opt-in MCP server.

## Screenshots

The screens below are shown with the built-in sample data
(Settings → "Try it with sample data"), not a real account.

| Dashboard | Skills |
|---|---|
| ![Dashboard](docs/images/screenshot-dashboard.png) | ![Skills](docs/images/screenshot-skills.png) |

| Activity | Resume |
|---|---|
| ![Activity](docs/images/screenshot-activity.png) | ![Resume](docs/images/screenshot-resume.png) |

| Resume Import | Skill Network |
|---|---|
| ![Resume Import](docs/images/screenshot-resume-import.png) | ![Skill Network](docs/images/screenshot-skill-network.png) |

## Design choices

- **Single user, self-hosted.** No auth, no multi-tenancy. Run your own
  instance the way you'd self-host a personal finance tool. If you expose
  it to the internet rather than keeping it on a local network or VPN,
  put something in front of it — see "Optional access gate" below, or
  your reverse proxy's own auth.
- **Free-text skills.** No fixed taxonomy. Skills are stored as the natural
  language the LLM extracts from your activity (or that you type directly),
  not normalized IDs.
- **LLM-optional, not LLM-required.** Extracting skills from free text and
  the AI Career Support features are the only things that call an LLM.
  Adding/editing skills by hand, career path goals, Vision, Self PR,
  resume generation, and backup/restore all work with none configured.
  Extraction itself is also **off by default** even once an LLM is
  configured — a separate Settings toggle you turn on explicitly, so a
  slow local model never blocks a save unless you've asked for it to.
- **Pluggable LLM.** When a feature does call one, it talks to any
  OpenAI-compatible chat completions endpoint — a cloud API or a local
  Ollama server (`http://localhost:11434/v1`). Configured from the
  Settings page.
- **Activity, not self-assessment.** Skills mostly come from things you
  already have (certificates, project notes, a CSV export from wherever you
  already track this) rather than from filling out a skill matrix — though
  you can also add a skill by hand.

## Quick start

```bash
docker compose up --build
```

Or, without cloning the repo, run the prebuilt image directly:

```bash
docker run -d -p 8000:8000 -v $(pwd)/data:/app/data ghcr.io/tkm112345/skillgrowth:latest
```

Open http://localhost:8000, then set your LLM connection under Settings.
Want to see what a populated app looks like first? Settings → "Try it with
sample data" loads a small fictional career history with one click.

### Example LLM configurations

Any OpenAI-compatible Chat Completions endpoint works. A few confirmed to
work as of this writing:

| Provider | Base URL | API key | Notes |
|---|---|---|---|
| OpenAI | `https://api.openai.com/v1` | an OpenAI API key | the default |
| Ollama (local) | `http://localhost:11434/v1` | anything non-empty | run a model locally, no external calls |
| Claude (Anthropic) | `https://api.anthropic.com/v1/` | an Anthropic API key | Anthropic's docs describe this OpenAI-compatible layer as being for quick evaluation, not a long-term production integration — some features (e.g. prompt caching) aren't available through it |
| Gemini (Google) | `https://generativelanguage.googleapis.com/v1beta/openai/` | a Gemini API key from Google AI Studio | documented as beta by Google |

None of these let you authenticate with a consumer subscription login
(e.g. a Claude Pro/Max or ChatGPT Plus account) instead of a billed API
key — neither Anthropic nor OpenAI allow that for third-party
applications, so a metered API key is the only option regardless of
provider.

### Optional access gate

skillgrowth still has no user accounts — this is a single shared password,
not a login system. When both `SKILLGROWTH_BASIC_AUTH_USER` and
`SKILLGROWTH_BASIC_AUTH_PASS` environment variables are set, every request
(except `/api/health`, so the Docker `HEALTHCHECK` keeps working) requires
that username/password over HTTP Basic Auth. Unset (the default), the app
is fully unauthenticated, unchanged from before:

```bash
docker run -d -p 8000:8000 -v $(pwd)/data:/app/data \
  -e SKILLGROWTH_BASIC_AUTH_USER=youruser \
  -e SKILLGROWTH_BASIC_AUTH_PASS=yourpassword \
  ghcr.io/tkm112345/skillgrowth:latest
```

With `docker compose`, put the same two variables in a `.env` file next to
`docker-compose.yml` (it's gitignored) and run `docker compose up -d`:

```bash
SKILLGROWTH_BASIC_AUTH_USER=youruser
SKILLGROWTH_BASIC_AUTH_PASS=yourpassword
```

This is a coarse, single-password gate, not a real auth system — fine for
"keep casual visitors and bots out of an internet-facing instance," not a
substitute for a reverse proxy's own auth (or a VPN/local network) if you
need anything stronger.

### Using it from your phone

On your home Wi-Fi, the phone can open the app at the server's address. To
also open it from the home screen while you're out, the app needs HTTPS:
browsers only run the offline app shell on HTTPS pages. Whatever you add
while out waits on the phone and is sent when you're back home. The bundled
`caddy` service provides HTTPS on your home network without a domain. It
signs its own certificate, which you trust on the phone once.

1. Add to `.env` (use your server's hostname; `.local` names resolve on
   most home networks via mDNS):

   ```bash
   SKILLGROWTH_HTTPS_HOST=myserver.local
   ```

2. `make up-https`. To go back to plain HTTP on `:8000` only (the
   default), run `make up`, which also stops the HTTPS front.
3. On the iPhone, open `http://myserver.local/root.crt` in Safari and allow
   the download. Install it under Settings → General → VPN & Device
   Management. Then turn it on under Settings → General → About →
   Certificate Trust Settings.
4. Open `https://myserver.local` and add it to the home screen. Use this
   one address from then on. A different address counts as a different app
   to the browser, with its own separate offline queue.

### Extensions

Extensions are folders under `extensions/` (or `SKILLGROWTH_EXTENSIONS_DIR`)
that add to the backend without editing the app's code: extra Career
Consult agent personas (switch packs on/off on Settings → Extensions), and
integrations such as the bundled Slack one — set
`SKILLGROWTH_SLACK_APP_TOKEN` and `SKILLGROWTH_SLACK_USER_ID` and every DM
you send to your Slack app is saved as a Quick update check-in. See
[`docs/FEATURES.md`](docs/FEATURES.md#extensions) for the folder layout
and Slack app setup.

### Optional MCP server

Set `SKILLGROWTH_MCP_ENABLED=1` to mount an [MCP](https://modelcontextprotocol.io)
server at `/mcp`, so an MCP client (Claude Desktop, Claude Code, etc.) can
read and add your career data directly through natural conversation —
"bookmark this article," "log that I just read this book," "add this
certification I'm considering." Unset (the default), `/mcp` doesn't exist
at all.

It exposes read access plus add/update operations across activity,
certifications (including certification candidates), bookmarks, skills,
profile, portfolio, self feedback, self PR, goals, and vision — deliberately
**not** delete operations, Settings (your LLM API key lives there),
backup/restore, the AI Career Support/Career Consult/evidence-extraction
endpoints, or anything involving a file upload. If `SKILLGROWTH_BASIC_AUTH_USER`/
`_PASS` are also set, the same Basic Auth gate covers `/mcp` too. Many of
the add/update tools run through the same skill-extraction path manual
entry uses, so when that's turned on in Settings, a tool call can take
30+ seconds — give your MCP client a generous timeout.

**Connecting from Claude Code**, once the server above is running with
`SKILLGROWTH_MCP_ENABLED=1`:

```bash
claude mcp add --transport http skillgrowth http://localhost:8000/mcp
```

If you've also turned on the Basic Auth gate, pass the credentials as a
header instead (`claude mcp add` can take `--header` more than once):

```bash
claude mcp add --transport http skillgrowth http://localhost:8000/mcp \
  --header "Authorization: Basic $(printf '%s' 'youruser:yourpassword' | base64)"
```

Check it connected with `claude mcp list` or `/mcp` inside a session. Add
`--scope user` instead of the default `local` scope if you want every
project on your machine to see it, not just whichever one you ran `claude
mcp add` from.

### Upgrading

All your data lives in `./data` (the SQLite database and uploaded files),
outside the image, so upgrading is: back up, get the new version, restart.

1. Stop the app and copy the data folder — the database is a live SQLite
   file, so copy it while nothing is writing to it:
   ```bash
   docker compose stop app
   cp -a data data.bak-$(date +%Y%m%d)
   ```
   (Settings → Data backup is a handy extra copy, but it holds certificate
   images by path only, so the folder copy is the complete one.) The
   folder also holds `secret.key`, which decrypts the stored LLM API key;
   without it you'd just re-enter the key in Settings. To keep that key
   out of `data/`, set `SKILLGROWTH_SECRET_KEY` instead.
2. Get the new version and start it:
   ```bash
   git pull && docker compose up --build -d          # cloned repo
   docker pull ghcr.io/tkm112345/skillgrowth:latest  # prebuilt image, then re-run `docker run`
   ```
   Released images are also tagged by version (e.g. `:0.7.3`) if you'd
   rather pin one; see [CHANGELOG.md](CHANGELOG.md) for what changed.
3. That's it — new tables and columns are added to your existing database
   automatically at startup. There's no separate migration step.

## Usage

A typical first session looks like this:

1. **Settings → LLM connection.** Point it at OpenAI, another
   OpenAI-compatible provider, or a local Ollama server, then "Test
   connection." Skip this if you only want the LLM-free parts of the app
   (Resume, backup/restore, browsing) for now — you can come back to it
   later. Skill extraction itself is a separate toggle on the same page,
   **off by default** — turn it on if you want step 3 below to actually
   extract skills from what you write.
2. **Settings → Try it with sample data**, if you want to see a populated
   app before typing anything yourself. A matching "Reset sample data"
   button removes exactly what this added, whenever you're ready to start
   for real.
3. **Dashboard → Quick update.** Write a sentence or two about something
   you've been working on. With skill extraction turned on (step 1),
   this is the fastest way to see the evidence → extraction → skill loop
   in action: submit it, and any skills the LLM recognized show up
   immediately. With it off, the same submit just saves your update to
   the activity log instantly, with no skills extracted.
4. **Activity**, **Profile**, and **Skills** are the other ways to feed the
   same loop: log a certification or a book you read on Activity, fill in
   education/employment/projects on Profile (their free-text fields feed
   extraction too), or add a skill directly on Skills if you already know
   you have it and don't need evidence for it.
5. **Resume Import**, if you already have a resume: upload it (`.docx` or
   `.pdf`) and let the LLM draft Education/Employment/Project/Certification/
   Self-PR entries from it instead of typing years of history in by
   hand — nothing is saved until you review and confirm each item.
6. **Dashboard → Career path goals** and **Vision**, whenever you want to
   write down where you're headed — goals are time-boxed (this year / 5
   years / 10 years) and keep a full edit history; Vision is one looser,
   unstructured paragraph with no history, for whatever doesn't fit into
   "by when."
7. **Resume**, once you have some Profile/Activity data: write a Self PR
   pitch, then "Generate resume from current data." No LLM call — it's
   your data poured into a fixed template — so this works even before
   step 1. Every generation is kept, so you can always go back to an
   earlier version.
8. **AI Career Support**, only if you configured an LLM in step 1: start a
   Career Consult conversation, paste a job posting for a gap check
   against your current skills, or ask for growth guidance toward the
   goals you wrote in step 6.
9. **Settings → Data backup**, occasionally: downloads everything (except
   the LLM connection settings) as one JSON file. Restoring it later — on
   this instance or a fresh one — is purely additive, so it's safe to
   import into an install that already has data.

## Local development

See [docs/CONTRIBUTING.md](docs/CONTRIBUTING.md) for reporting bugs, opening
pull requests, and running the backend and frontend separately with hot
reload. See [docs/ROADMAP.md](docs/ROADMAP.md) for what's left before this
project calls itself `v1.0.0`.

## Known limitations

- Certification ingestion accepts images or a `.pdf` (only its first page
  is read — a PDF is converted to one image, not treated as a multi-page
  document).
- Resume Import reads `.docx` or `.pdf` (text only — a scanned/image-only
  PDF has no extractable text and is rejected); no parsing of arbitrary
  documents beyond that one fixed flow.
- The "current skills" view is read from the database directly, but the
  match/merge step that keeps it deduplicated runs at evidence-ingestion
  time via an LLM call — quality depends on the configured model.
- The Markdown resume generator follows a fixed set of sections and isn't
  customizable per-export; edit the downloaded Markdown by hand for
  anything beyond that, or use the Word or Markdown template export for a
  custom layout instead.

## Changelog

See [CHANGELOG.md](CHANGELOG.md).

## License

MIT — see [LICENSE](LICENSE).
