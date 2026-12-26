# Git & GitHub Learning Playbook

> **Quick context for future sessions:** Read this file first to understand who we are building for, what this repository is, and how to guide the user.

## 1. Goal & Purpose
- **Learner:** Ahmed
- **Primary Goal:** Learn **Git and GitHub** from scratch through hands-on practice while following **CodeWithHarry's latest Git & GitHub video/course**.
- **Why a Next.js App?** Instead of practicing only with empty `.txt` files, `git-github-learnings` serves as a realistic web project sandbox where edits to pages, components, and docs become real commits, branches, merges, and GitHub pushes.

---

## 2. Project & Repository Info
- **Parent Workspace:** `d:\Code\rough\Git Course Harry`
- **Git Repo & App Root:** `d:\Code\rough\Git Course Harry\git-github-learnings`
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
- [ ] **Git identity setup:** Verify `git config user.name` and `git config user.email`
- [ ] **Core workflow:** `git status`, `git add`, `git commit -m`, `git log`
- [ ] **Inspecting changes:** `git diff`, `git show`
- [ ] **Ignoring files:** Understanding `.gitignore`
- [ ] **Undoing mistakes:** `git restore`, `git reset` (soft vs mixed vs hard), `git revert`
- [ ] **Branching & merging:** `git branch`, `git switch` / `git checkout -b`, `git merge`
- [ ] **Merge conflicts:** Intentionally creating and resolving a merge conflict
- [x] **GitHub setup:** Created GitHub repo, `git remote add origin`, `git branch -M main`, `git push -u origin main`
- [ ] **Sync & collaboration:** `git pull`, `git fetch`, `git clone`, Pull Requests (PRs)
- [x] **Bonus tools (Tags):** Annotated tags (`git tag -a`), inspecting (`git show --no-patch`, `git cat-file -t`), pager navigation (`:` / `q`), and pushing tags (`git push origin v1.0`)

---

## 5. Progress Log & Current State
### Current Repo Snapshot (2026-12-26)
- **Active branch:** `main`
- **Last commit:** `731b2bb feat: add Git & GitHub Studio app and playbook`
- **Remote configured:** `origin` -> `https://github.com/ahmedali839/git-github-learnings.git`
- **Local tags:** `v1.0` (annotated tag on `731b2bb`: `"First Tag, Ahmed"`)
- **Working tree:** Redesigned UI to white-gray light theme with Google Poppins typography, semantic word emphasis (`FormattedText`), and Modern Web Guidance accessibility/UX improvements (`app/layout.js`, `app/globals.css`, `data/lessons.js`, `components/GitWorkbench.js`, `PLAYBOOK.md`).

### Session Notes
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
