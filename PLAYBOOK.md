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
  - `app/layout.js` & `app/globals.css` — Typography (`Bricolage Grotesque`, `Plus Jakarta Sans`, `JetBrains Mono`) and engineering-workbench dark theme
  - `data/lessons.js` — Structured 4-phase, 10-lesson CodeWithHarry Git & GitHub curriculum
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
- [ ] **GitHub setup:** Creating a GitHub repo, `git remote add origin`, `git branch -M main`, `git push -u origin main`
- [ ] **Sync & collaboration:** `git pull`, `git fetch`, `git clone`, Pull Requests (PRs)
- [ ] **Bonus tools:** `git stash`, tags, and reading commit history cleanly

---

## 5. Progress Log & Current State
### Current Repo Snapshot (2026-12-25)
- **Active branch:** `master`
- **Last commit:** `f6e732c Initial commit from Create Next App`
- **Remote configured:** None yet (`git remote -v` is empty)
- **Uncommitted changes:**
  - Modified: `app/page.js`, `app/layout.js`, `app/globals.css`
  - Untracked: `AGENTS.md`, `PLAYBOOK.md`, `data/lessons.js`, `components/GitWorkbench.js`

### Session Notes
- **2026-12-25:**
  - Learned why `npx create next-app-latest` failed (space vs hyphen, `-latest` vs `@latest`) and why `npx create-next-app@latest .` failed inside `"Git Course Harry"` (npm package naming rules: no capital letters or spaces).
  - Created `git-github-learnings` Next.js app and `PLAYBOOK.md` as the persistent guide for future sessions.
  - Built the **Git & GitHub Studio** UI (`data/lessons.js` + `components/GitWorkbench.js`) with all 10 structured lessons, copyable PowerShell/Git commands, repo-specific practice labs, auto-saved notes, and an interactive 3-Stage Git Simulator.
