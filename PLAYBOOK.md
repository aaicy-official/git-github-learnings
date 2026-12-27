# Git & GitHub Learning Playbook

> **Quick context for future sessions:** Read this file first to understand who we are building for, what this repository is, and how to guide the user.

## 1. Goal & Purpose
- **Learner:** Ahmed
- **Primary Goal:** Learn **Git and GitHub** from scratch through hands-on practice while following **CodeWithHarry's latest Git & GitHub video/course**.
- **Why a Next.js App?** Instead of practicing only with empty `.txt` files, `git-github-learnings` serves as a realistic web project sandbox where edits to pages, components, and docs become real commits, branches, merges, and GitHub pushes.

---

## 2. Project & Repository Info
- **Parent Workspace:** `d:\Code\rough\Git Course Harry`
- **Git Repo & App Root:** `d:\Code\rough\Git Course Harry\aaicy-official\git-github-learnings`
- **Tech Stack (from `package.json`):**
  - Next.js `16.5.3` (App Router, `app/` directory)
  - React `19.3.1` / React DOM `19.3.1`
  - Tailwind CSS `4.3.3` (`@tailwindcss/turbopack`)
  - ESLint `^10` (`eslint-config-next`)
- **Key Files:**
  - `app/page.js` — Server entry rendering the interactive Git & GitHub Studio
  - `app/layout.js` & `app/globals.css` — Google `Poppins` + `JetBrains Mono` typography, white-gray light theme tokens, fluid `clamp()` hierarchy, and Modern Web Guidance accessibility/layout rules
  - `data/lessons.js` — Structured 4-phase, 11-lesson CodeWithHarry Git & GitHub curriculum (including Git Tags & Pager)
  - `components/GitWorkbench.js` — Interactive Lesson Studio (commit-graph sidebar, copyable commands, practice labs, local notes) + 3-Stage Git Simulator
  - `.gitignore` — Default Next.js ignore rules (`node_modules`, `.next`, etc.)
  - `AGENTS.md` — Next.js generated agent instructions (note: `next dev` manages blocks inside this file)
  - `PLAYBOOK.md` — This learning guide & progress tracker

---

## 3. Rules for Future AI Sessions
1. **Teach, don't just do everything silently:** When practicing Git & GitHub concepts, explain *why* each command is used and what it changes in the working tree, staging area, commit history, or remote.
2. **Safety first on Git commands:** Never run destructive commands (`git reset --hard`, `git clean -fd`, `git push --force`, deleting unmerged branches) without explaining the impact and getting explicit confirmation.
3. **Keep Next.js simple unless asked:** The focus here is Git & GitHub workflows. Keep code edits small and clear so diffs are easy to read with `git diff`.
4. **Update this Playbook:** Whenever a milestone, branch workflow, or GitHub remote setup is completed, record it in **Section 5 (Progress Log)** below.

---

## 4. CodeWithHarry Git & GitHub Checklist
Use this checklist to track topics as we go through the video:

- [x] **Project setup:** Created Next.js app (`git-github-learnings`) with initial commit (`f6e732c`)
- [x] **Git identity setup:** Configured local `user.name` (`aaicy-official`) and `user.email` (`ahmedbussinessyt1212@email.com`) plus `credential.useHttpPath true`
- [ ] **Core workflow:** `git status`, `git add`, `git commit -m`, `git log`
- [ ] **Inspecting changes:** `git diff`, `git show`
- [ ] **Ignoring files:** Understanding `.gitignore`
- [ ] **Undoing mistakes:** `git restore`, `git reset` (soft vs mixed vs hard), `git revert`
- [ ] **Branching & merging:** `git branch`, `git switch` / `git checkout -b`, `git merge`
- [ ] **Merge conflicts:** Intentionally creating and resolving a merge conflict
- [x] **GitHub setup:** Created GitHub repo, `git remote add origin`, `git branch -M main`, `git push -u origin main`
- [ ] **Sync & collaboration:** `git pull`, `git fetch`, `git clone`, Pull Requests (PRs)
- [x] **Bonus tools (Tags):** Annotated tags (`git tag -a`), inspecting (`git show --no-patch`, `git cat-file -t`, `git ls-remote --tags origin`), pager navigation (`:` / `q`), pushing (`git push origin v1.0`), and deleting locally + remotely (`git tag -d` + `git push origin --delete`)

---

## 5. Progress Log & Current State
### Current Repo Snapshot (2026-12-26)
- **Active branch:** `main`
- **Last commit:** `ce0f7fc learned git`
- **Remote configured:** `origin` -> `https://github.com/aaicy-official/git-github-learnings.git`
- **Local identity:** `user.name = aaicy-official`, `user.email = ahmedbussinessyt1212@email.com` (`credential.useHttpPath = true` globally)
- **Working tree:** Updated Lesson 11 (`data/lessons.js`) and `PLAYBOOK.md` with remote tag checking (`git ls-remote --tags origin`) and remote tag deletion (`git push origin --delete v1.0`).

### Session Notes
- **2026-12-26 (Account Migration & Remote Tag Deletion):**
  - Migrated active workspace to `aaicy-official/git-github-learnings`, configured `credential.useHttpPath true` and local `aaicy-official` identity (`ahmedbussinessyt1212@email.com`).
  - Learned why `git tag -d v1.0` deletes locally only while GitHub retains the tag, and documented `git ls-remote --tags origin` + `git push origin --delete v1.0` in Lesson 11 (`data/lessons.js`).
- **2026-12-26 (Evening UI Redesign):**
  - Switched from dark obsidian theme to a crisp **white-gray light theme** (`#F4F5F7` canvas, `#FFFFFF` cards, `#E2E6ED` borders, high-contrast `#111827` / `#374151` ink) with dark terminal code wells (`color-scheme: dark`).
  - Applied **Google `Poppins`** across all UI copy and added purposeful typographic scaling (fluid `clamp()` titles, bold command labels & semantic key terms, calm readable `65ch` prose, small metadata labels).
  - Simplified the layout to a calm single-column editorial sheet (`max-w-[780px]`) with grouped phase navigation, removing cramped multi-column boxes and visual noise so every lesson reads smoothly.
- **2026-12-25:**
  - Learned why `npx create next-app-latest` failed (space vs hyphen, `-latest` vs `@latest`) and why `npx create-next-app@latest .` failed inside `"Git Course Harry"` (npm package naming rules: no capital letters or spaces).
  - Created `git-github-learnings` Next.js app and `PLAYBOOK.md` as the persistent guide for future sessions.
  - Built the **Git & GitHub Studio** UI (`data/lessons.js` + `components/GitWorkbench.js`) with structured lessons, copyable PowerShell/Git commands, repo-specific practice labs, auto-saved notes, and an interactive 3-Stage Git Simulator.
  - Linked `origin` (`ahmedali839/git-github-learnings.git`), renamed `master` -> `main`, committed `731b2bb`, and pushed to GitHub.
- **2026-12-26:**
  - Learned Git tags (lightweight vs annotated), created annotated tag `v1.0` (`"First Tag, Ahmed"`), learned why local tags require `git push origin <tag>` to appear on GitHub, how to inspect tag metadata (`git show v1.0 --no-patch`, `git tag -n`, `git cat-file -t`), and how to navigate/exit Git's `:` (`less`) pager with `q`.
  - Added **Lesson 11: Git Tags, Releases & Reading Long Output** into `data/lessons.js` and aligned `GitWorkbench.js` to reflect `main` and `v1.0`.
