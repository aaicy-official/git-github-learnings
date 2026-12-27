/**
 * Structured curriculum for Ahmed's CodeWithHarry Git & GitHub learning track.
 * Supports subtle inline formatting rendered by <FormattedText />:
 * - **term** -> bold semantic emphasis
 * - `command/path` -> crisp monospace inline chip
 */

export const PHASES = [
  {
    id: "foundations",
    label: "Phase 01",
    title: "Foundations & Setup",
    accent: "ember",
    description:
      "Understand version control, configure your identity, and explore `.git`.",
  },
  {
    id: "daily-flow",
    label: "Phase 02",
    title: "Core Daily Workflow",
    accent: "emerald",
    description:
      "Master staging, committing, reading diffs, `.gitignore`, and safe undo.",
  },
  {
    id: "branching",
    label: "Phase 03",
    title: "Branching & Conflicts",
    accent: "amber",
    description:
      "Build features in parallel branches and resolve merge conflicts cleanly.",
  },
  {
    id: "github",
    label: "Phase 04",
    title: "GitHub & Collaboration",
    accent: "sky",
    description:
      "Connect remotes, push/pull changes, fork repos, ship PRs, and tag releases.",
  },
  {
    id: "main",
    label: "Phase 04",
    title: "GitHub & Collaboration",
    accent: "main",
    description:
      "Connect remotes, push/pull changes, fork repos, ship PRs, and tag releases.",
  },
  {
    id: "feature/login",
    label: "Phase 04",
    title: "GitHub & Collaboration",
    accent: "feature/login",
    description:
      "Connect remotes, push/pull changes, fork repos, ship PRs, and tag releases.",
  },
];

export const LESSONS = [
  {
    id: "01-git-vs-github-setup",
    number: "01",
    hash: "a1c04f",
    phaseId: "foundations",
    duration: "12 min",
    title: "Git vs GitHub & Global Identity Setup",
    subtitle:
      "Why version control exists and how Git stamps your name on every commit.",
    summary:
      "Separate **Git** (your local version-control tool) from **GitHub** (cloud hosting and collaboration), verify your install, and configure your global `user.name` and `user.email`.",
    mentalModel: {
      heading:
        "Think of Git as a Local Time Machine, and GitHub as Cloud Drive",
      points: [
        "**Git runs 100% locally** on your Windows machine—even offline. It tracks snapshots of your code inside a hidden `.git` folder.",
        "**GitHub is a cloud platform** that hosts remote copies of your Git repositories and adds collaboration tools like **Pull Requests** and **Issues**.",
        "**Every commit permanently records its author** (`user.name` and `user.email`), so setting them globally once ensures your GitHub profile gets credit.",
      ],
    },
    commands: [
      {
        cmd: "git --version",
        label: "Verify Git installation",
        detail: "Confirms Git is installed and reachable inside PowerShell.",
      },
      {
        cmd: 'git config --global user.name "Ahmed"',
        label: "Set your commit author name",
        detail:
          "Attaches your display name to commits across all repositories on this PC.",
      },
      {
        cmd: 'git config --global user.email "you@example.com"',
        label: "Set your commit email",
        detail:
          "Match the email linked to your **GitHub account** so commits link to your profile.",
      },
      {
        cmd: "git config --list",
        label: "Inspect active config",
        detail:
          "Displays all active Git settings, including `user.name` and `user.email`.",
      },
    ],
    lab: {
      title: "Verify your identity inside `git-github-learnings`",
      steps: [
        "Open PowerShell inside `d:\\Code\\rough\\Git Course Harry\\git-github-learnings`.",
        "Run `git config user.name` and `git config user.email` to confirm your author identity is set.",
        "If either prints blank, run the `--global` config commands above using your GitHub email.",
      ],
    },
    pitfalls: [
      "**Email mismatch:** Using a different email in `git config` than on GitHub still pushes code, but commits won't credit your GitHub avatar or contribution graph.",
      "**Mixing up Git vs GitHub:** You do **not** need internet access to run `git commit`, create branches, or inspect `git log`.",
    ],
    checkQuestion:
      "If your Wi-Fi disconnects, can you still run `git commit` and `git log`?",
    checkAnswer:
      "**Yes!** Both run locally against the `.git` folder on your disk.",
  },
  {
    id: "02-init-and-dot-git",
    number: "02",
    hash: "b7e291",
    phaseId: "foundations",
    duration: "10 min",
    title: "Initializing a Repo & Anatomy of .git",
    subtitle:
      "What `git init` actually creates and why Next.js already initialized this repo.",
    summary:
      "Learn how `git init` turns a plain folder into a tracked Git repository, what lives inside the hidden `.git` folder, and how to inspect the initial commit.",
    mentalModel: {
      heading: "One Hidden Folder Holds the Entire History",
      points: [
        "**Without `.git`, a folder is just files.** Running `git init` creates the hidden `.git` directory where commits, branches, and object snapshots live.",
        "**Next.js initialized this repo for you:** When you ran `npx create-next-app@latest`, it automatically ran `git init` and recorded the first commit.",
        "**Never delete `.git` accidentally:** Removing it erases all commit history and branches while leaving your current files untouched.",
      ],
    },
    commands: [
      {
        cmd: "git init",
        label: "Initialize a new repository",
        detail:
          "Creates the hidden `.git` directory in the current folder to begin version tracking.",
      },
      {
        cmd: "Get-ChildItem -Force",
        label: "Reveal hidden files in PowerShell",
        detail:
          "Shows hidden items like `.git` and `.gitignore` that standard `dir` hides.",
      },
      {
        cmd: "git status",
        label: "Check repository state",
        detail:
          "Displays your active branch, staged files, unstaged edits, and untracked files.",
      },
    ],
    lab: {
      title: "Inspect the hidden `.git` folder in this project",
      steps: [
        "Run `Get-ChildItem -Force` in `git-github-learnings` and spot `.git` and `.gitignore`.",
        "Run `git log --oneline` to view the starter commit created by Create Next App (`f6e732c`).",
        "Run `git status` to see which files are modified or untracked right now.",
      ],
    },
    pitfalls: [
      "**Wrong folder initialization:** Running `git init` inside `C:\\Users\\...` by accident—always verify your current path first.",
      "**Nested repositories:** Avoid putting `.git` inside another `.git` repo. Keep `.git` only at `git-github-learnings`, not the parent `Git Course Harry` folder.",
    ],
    checkQuestion:
      "Where does Git store all your previous commits and branch pointers?",
    checkAnswer:
      "Inside the hidden **`.git` directory** at the root of the repository.",
  },
  {
    id: "03-three-stage-workflow",
    number: "03",
    hash: "c9d118",
    phaseId: "daily-flow",
    duration: "16 min",
    title: "The 3-Stage Architecture: Add & Commit",
    subtitle: "Working Directory -> Staging Area -> Repository Snapshot.",
    summary:
      "Master Git's core mental model: why changes move into the **Staging Area** (`git add`) before being saved as permanent **Commits** (`git commit`).",
    mentalModel: {
      heading: "Working Tree, Staging Area, and Commit History",
      points: [
        "**Working Directory:** Your live editable files on disk (such as `app/page.js`).",
        "**Staging Area (Index):** A preparation tray where you choose **exactly which edits** belong together in the next snapshot.",
        '**Repository (`.git`):** Permanent, immutable history snapshots recorded when you run `git commit -m "message"`.',
      ],
    },
    commands: [
      {
        cmd: "git status",
        label: "Inspect what changed",
        detail:
          "Shows **unstaged/untracked** files vs. **staged** files ready for your next commit.",
      },
      {
        cmd: "git add PLAYBOOK.md",
        label: "Stage a specific file",
        detail:
          "Places only `PLAYBOOK.md` into the staging tray for the upcoming commit.",
      },
      {
        cmd: "git add .",
        label: "Stage all changes in folder",
        detail:
          "Stages every modified, added, and deleted file here (while respecting `.gitignore`).",
      },
      {
        cmd: 'git commit -m "feat: add interactive learning studio UI"',
        label: "Save a snapshot commit",
        detail:
          "Records everything currently in the staging area with a clear descriptive message.",
      },
    ],
    lab: {
      title: "Practice selective staging before committing",
      steps: [
        "Run `git status` after editing two files (for example, `PLAYBOOK.md` and `app/page.js`).",
        "Stage only one file with `git add PLAYBOOK.md` and re-run `git status`—notice it is staged while the other remains unstaged.",
        'Stage the remaining edits with `git add .` and run `git commit -m "feat: ..."`.',
      ],
    },
    pitfalls: [
      '**Forgetting `git add`:** Running `git commit -m "..."` right after editing tells you `no changes added to commit`.',
      "**Vague commit messages:** Avoid `'update'` or `'fix'`—describe *what* changed so future you can read `git log` quickly.",
    ],
    checkQuestion:
      "Why does Git use a Staging Area instead of committing directly from your working files?",
    checkAnswer:
      "So you can group **related edits into clean, logical commits** instead of bundling unrelated work together.",
  },
  {
    id: "04-logs-and-diffs",
    number: "04",
    hash: "d40a82",
    phaseId: "daily-flow",
    duration: "14 min",
    title: "Inspecting History & Reading Diffs",
    subtitle:
      "Time-traveling through commit logs and comparing line-by-line edits.",
    summary:
      "Read commit history cleanly, compare unstaged and staged edits line by line before committing, and inspect any previous snapshot.",
    mentalModel: {
      heading: "Diffs Compare Two Snapshots Line by Line",
      points: [
        "**`git diff` (no flags)** compares your **Working Directory** against the **Staging Area**—showing edits you have *not* staged yet.",
        "**`git diff --staged`** compares the **Staging Area** against your **last commit**—perfect for reviewing right before `git commit`.",
        "**Reading `+` and `-` lines:** Lines starting with `-` were removed; lines starting with `+` were added.",
      ],
    },
    commands: [
      {
        cmd: "git log --oneline",
        label: "Compact commit history",
        detail:
          "Displays one commit per line with short hash + commit message.",
      },
      {
        cmd: "git log --oneline --graph --all",
        label: "Visual branch history",
        detail: "Draws an ASCII branch graph connecting commits and branches.",
      },
      {
        cmd: "git diff",
        label: "See unstaged edits",
        detail:
          "Shows exact line-by-line edits made since your last `git add`.",
      },
      {
        cmd: "git diff --staged",
        label: "Review before committing",
        detail:
          "Catch leftover debug statements or typos before creating a commit.",
      },
      {
        cmd: "git show HEAD",
        label: "Inspect latest commit",
        detail:
          "Displays author, timestamp, message, and full diff of the newest commit.",
      },
    ],
    lab: {
      title: "Practice reading a real diff in Next.js",
      steps: [
        "Change one word in `PLAYBOOK.md` or `data/lessons.js` and save the file.",
        "Run `git diff` to see the exact `-` and `+` line changes.",
        "Run `git add .` and notice `git diff` becomes empty—then run `git diff --staged` to view the staged changes.",
      ],
    },
    pitfalls: [
      "**Empty `git diff` surprise:** Once a file is staged with `git add`, `git diff` hides it—switch to `git diff --staged`.",
      "**Getting stuck in `git log`:** When history exceeds one screen, Git pauses inside `less`. Press **`q`** to exit.",
    ],
    checkQuestion:
      "Which key exits the scrollable `git log` view in your terminal?",
    checkAnswer: "Press **`q`** (for quit).",
  },
  {
    id: "05-gitignore-and-undo",
    number: "05",
    hash: "e8f305",
    phaseId: "daily-flow",
    duration: "18 min",
    title: "Ignoring Files & Undoing Mistakes Safely",
    subtitle:
      "`.gitignore` rules, `git restore`, `git reset`, and `git revert`.",
    summary:
      "Keep heavy build folders (`node_modules`, `.next`) and secrets (`.env`) out of Git, and choose the safest undo command depending on where a change lives.",
    mentalModel: {
      heading: "Match the Undo Tool to Where the Change Lives",
      points: [
        "**`.gitignore` filters untracked clutter:** Prevents `node_modules/`, `.next/`, and `.env.local` from ever appearing in `git status`.",
        "**`git restore <file>`** discards **unstaged local edits** in your Working Directory (be careful—those unsaved edits are discarded).",
        "**`git restore --staged <file>`** unstages a file back to your Working Directory **without losing any code you wrote**.",
        "**`git revert <hash>`** appends a *new* commit that reverses an older commit—the safest choice once history is pushed to GitHub.",
      ],
    },
    commands: [
      {
        cmd: "git restore app/page.js",
        label: "Discard unstaged edits",
        detail:
          "Resets `app/page.js` back to the last staged or committed snapshot.",
      },
      {
        cmd: "git restore --staged app/page.js",
        label: "Unstage a file safely",
        detail:
          "Removes the file from Staging Area while preserving your edits on disk.",
      },
      {
        cmd: "git reset --soft HEAD~1",
        label: "Undo last commit, keep staged",
        detail:
          "Moves the branch pointer back 1 commit while keeping all edits staged.",
      },
      {
        cmd: "git revert <commit-hash>",
        label: "Safely undo a pushed commit",
        detail:
          "Creates a new reverse commit without rewriting shared GitHub history.",
      },
    ],
    lab: {
      title: "Test `.gitignore` and safe unstaging",
      steps: [
        "Open `.gitignore` in this repo and note why `node_modules` and `.next` stay hidden from `git status`.",
        "Add a temporary line in `README.md`, run `git add README.md`, then unstage it safely with `git restore --staged README.md`.",
        "Discard the test line cleanly with `git restore README.md` and verify `git status` is clean.",
      ],
    },
    pitfalls: [
      "**Careless `git reset --hard`:** Permanently deletes uncommitted edits on disk—always double-check before running it.",
      "**Late `.gitignore` entries:** `.gitignore` ignores *untracked* files only. If a file was already committed, untrack it with `git rm --cached <file>`.",
    ],
    checkQuestion:
      "Which command unstages a file without deleting the edits you wrote inside it?",
    checkAnswer: "`git restore --staged <filename>`",
  },
  {
    id: "06-branching-mastery",
    number: "06",
    hash: "f2a774",
    phaseId: "branching",
    duration: "15 min",
    title: "Branching Mastery: Parallel Workspaces",
    subtitle:
      "Why branches are lightweight pointers and how to switch cleanly.",
    summary:
      "Build new pages or experiments inside isolated branches so `main` stays stable and shippable at every moment.",
    mentalModel: {
      heading: "A Branch Is Just a Movable Sticky Note on a Commit",
      points: [
        "**No folder copying:** Creating a branch doesn't duplicate files—Git just writes a tiny 41-byte pointer to a commit.",
        "**`HEAD` tracks where you are:** `HEAD` points to your active branch, which points to that branch's latest commit.",
        "**Isolate risk:** Keep `main` clean while testing new features on descriptive branches like `feat/quiz-mode`.",
      ],
    },
    commands: [
      {
        cmd: "git branch",
        label: "List local branches",
        detail:
          "Displays all local branches and marks your active branch with `*`.",
      },
      {
        cmd: "git switch -c feat/about-page",
        label: "Create & switch to branch",
        detail:
          "Modern, clearer alternative to `git checkout -b feat/about-page`.",
      },
      {
        cmd: "git switch main",
        label: "Switch back to main",
        detail: "Updates your working files to match the snapshot on `main`.",
      },
      {
        cmd: "git branch -d feat/about-page",
        label: "Delete a merged branch",
        detail:
          "Safely deletes the branch once its commits are merged (`-D` forces deletion).",
      },
    ],
    lab: {
      title: "Build and test a feature branch",
      steps: [
        "Ensure `git status` is clean, then run `git switch -c feat/practice-banner`.",
        "Add a small study note in `PLAYBOOK.md`, stage it, and commit it on that branch.",
        "Run `git switch main` and watch your note disappear from disk—then switch back and watch it return!",
      ],
    },
    pitfalls: [
      "**Working directly on `main`:** Always create a feature branch before starting larger UI experiments.",
      "**Committing on the wrong branch:** Glance at `git status` before running `git commit`.",
    ],
    checkQuestion:
      "What does `HEAD` point to during normal branch development?",
    checkAnswer:
      "Your **currently checked-out branch**, which points to its latest commit.",
  },
  {
    id: "07-merging-and-conflicts",
    number: "07",
    hash: "09c41b",
    phaseId: "branching",
    duration: "20 min",
    title: "Merging & Resolving Merge Conflicts",
    subtitle: "Fast-forward vs 3-way merges and decoding `<<<<<<<` markers.",
    summary:
      "Combine completed feature branches back into `main`, understand fast-forward vs 3-way merges, and resolve merge conflicts calmly.",
    mentalModel: {
      heading: "Conflicts Happen When Two Branches Edit the Same Lines",
      points: [
        "**Fast-Forward Merge:** If `main` received zero new commits while you worked, Git simply slides `main` forward.",
        "**3-Way Merge:** If *both* branches moved forward independently, Git joins them using a new **Merge Commit**.",
        "**Conflict Markers:** When two branches edited the same line differently, Git pauses and wraps both versions in `<<<<<<< HEAD`, `=======`, and `>>>>>>> branch` so **you choose the final code**.",
      ],
    },
    commands: [
      {
        cmd: "git switch main",
        label: "Step 1: Enter receiving branch",
        detail:
          "Always switch into the branch you want to merge **into** (`main`).",
      },
      {
        cmd: "git merge feat/practice-banner",
        label: "Step 2: Merge feature branch",
        detail:
          "Integrates commits from `feat/practice-banner` into your active branch.",
      },
      {
        cmd: "git merge --abort",
        label: "Cancel a messy merge",
        detail:
          "Safely aborts an unresolved conflict and restores both branches as they were.",
      },
    ],
    lab: {
      title: "Intentionally trigger & solve a conflict",
      steps: [
        "Create `branch-a`, edit line 1 of a temporary practice note, and commit it.",
        "Switch to `main`, edit the **exact same line** differently, and commit it.",
        "Run `git merge branch-a`, keep the final text you want, delete `<<<<<<<` / `=======` / `>>>>>>>`, then run `git add .` and `git commit`.",
      ],
    },
    pitfalls: [
      "**Leaving conflict markers behind:** Forgetting to delete `<<<<<<<`, `=======`, or `>>>>>>>` breaks JavaScript/Next.js syntax.",
      "**Merging backward:** Make sure you are on `main` when merging a feature branch into `main`.",
    ],
    checkQuestion:
      "After editing a conflicted file to keep the right code, what two commands finish the merge?",
    checkAnswer:
      "`git add <file>` (to mark it resolved) followed by `git commit`.",
  },
  {
    id: "08-github-remotes-push",
    number: "08",
    hash: "3b6e90",
    phaseId: "github",
    duration: "16 min",
    title: "Connecting GitHub & Pushing Your Repo",
    subtitle: "`origin`, renaming `master` -> `main`, and `git push -u`.",
    summary:
      "Link your local repository to GitHub with `git remote add origin`, standardize the default branch to `main`, and push commits to the cloud.",
    mentalModel: {
      heading: "`origin` Is Just a Short Nickname for Your GitHub URL",
      points: [
        "**Remote alias:** Instead of pasting `https://github.com/ahmedali839/git-github-learnings.git` every time, Git stores it under `origin`.",
        "**`master` -> `main`:** GitHub defaults to `main`, so `git branch -M main` aligns your local branch name cleanly.",
        "**Upstream tracking (`-u`):** Linking `main` to `origin/main` once lets you run short `git push` and `git pull` later.",
      ],
    },
    commands: [
      {
        cmd: "git branch -M main",
        label: "Rename branch to main",
        detail:
          "Renames your current branch to match GitHub's `main` convention.",
      },
      {
        cmd: "git remote add origin https://github.com/ahmedali839/git-github-learnings.git",
        label: "Link GitHub repository",
        detail: "Registers your GitHub URL under the remote nickname `origin`.",
      },
      {
        cmd: "git remote -v",
        label: "Verify remote URLs",
        detail: "Prints the fetch and push URLs attached to your repository.",
      },
      {
        cmd: "git push -u origin main",
        label: "First push to GitHub",
        detail: "Uploads `main` commits to GitHub and sets upstream tracking.",
      },
    ],
    lab: {
      title: "Verify how `git-github-learnings` is linked",
      steps: [
        "Run `git remote -v` in `git-github-learnings` to confirm `origin` points to `ahmedali839/git-github-learnings.git`.",
        "Run `git branch -vv` to see `[origin/main]` tracking set up from `-u`.",
        "Make a small doc edit, commit it, and run plain `git push` without typing `origin main`!",
      ],
    },
    pitfalls: [
      "**Initializing GitHub repo with a README:** When pushing an existing local repo, leave GitHub's README/License unchecked so histories don't collide.",
      "**Expecting uncommitted work to push:** `git push` uploads **committed snapshots only**, never unsaved or unstaged files.",
    ],
    checkQuestion: "What does `-u` do in `git push -u origin main`?",
    checkAnswer:
      "It saves the **upstream link** between local `main` and `origin/main` so future pushes only require `git push`.",
  },
  {
    id: "09-clone-fetch-pull",
    number: "09",
    hash: "5c1d2e",
    phaseId: "github",
    duration: "14 min",
    title: "Cloning, Fetching & Pulling Updates",
    subtitle:
      "How `git fetch` differs from `git pull` and downloading repos with `git clone`.",
    summary:
      "Download repositories onto any machine with `git clone`, inspect remote updates safely with `git fetch`, and sync changes with `git pull`.",
    mentalModel: {
      heading: "`git pull` = `git fetch` + `git merge`",
      points: [
        "**`git clone <url>`** downloads an entire repository (code + full `.git` history + `origin` remote) onto a new computer.",
        "**`git fetch`** downloads remote commit info so you can inspect changes safely **without modifying your working files**.",
        "**`git pull`** fetches remote commits **and** immediately merges them into your active local branch.",
      ],
    },
    commands: [
      {
        cmd: "git clone https://github.com/<user>/<repo>.git",
        label: "Clone an existing repo",
        detail:
          "Downloads project files, full Git history, and configures `origin` automatically.",
      },
      {
        cmd: "git fetch origin",
        label: "Check remote updates safely",
        detail:
          "Updates remote tracking info without altering any local working file.",
      },
      {
        cmd: "git pull origin main",
        label: "Fetch & merge latest main",
        detail:
          "Downloads new commits from GitHub and merges them into your current branch.",
      },
    ],
    lab: {
      title: "Simulate a remote edit from GitHub Web",
      steps: [
        "Edit `README.md` directly on `github.com` and commit it in the browser.",
        "In PowerShell, run `git fetch origin` then `git status`—Git reports `Your branch is behind 'origin/main' by 1 commit`.",
        "Run `git pull` to bring that commit down cleanly into your local folder.",
      ],
    },
    pitfalls: [
      "**Pushing before pulling:** If GitHub has newer commits you haven't pulled yet, run `git pull` first so your push isn't rejected.",
      "**Cloning inside an existing Git folder:** Always clone into a clean parent folder.",
    ],
    checkQuestion:
      "Which command checks if GitHub has new commits without touching your local working files?",
    checkAnswer: "`git fetch`",
  },
  {
    id: "10-pull-requests-stash-workflow",
    number: "10",
    hash: "7f8a3c",
    phaseId: "github",
    duration: "18 min",
    title: "Pull Requests, Forks & Pro Habits",
    subtitle:
      "Contributing to open source, code review, and stashing mid-work.",
    summary:
      "Master the team and open-source collaboration cycle (**Fork -> Branch -> Commit -> Push -> Pull Request**) plus `git stash` for pausing unfinished edits.",
    mentalModel: {
      heading: "The Professional Team & Open-Source Loop",
      points: [
        "**Never push raw team features directly to `main`:** Push a feature branch and open a **Pull Request (PR)** for review and checks.",
        "**Forking** creates your own server-side GitHub copy of someone else's repo so you can propose improvements back via PR.",
        "**`git stash`** temporarily shelves dirty uncommitted edits into a clean drawer when you must switch branches urgently.",
      ],
    },
    commands: [
      {
        cmd: "git push -u origin feat/my-feature",
        label: "Push a feature branch",
        detail:
          "Uploads your branch so GitHub shows **Compare & pull request**.",
      },
      {
        cmd: "git stash",
        label: "Shelve uncommitted edits",
        detail:
          "Saves unfinished working edits onto a stack and leaves your working tree clean.",
      },
      {
        cmd: "git stash pop",
        label: "Restore shelved edits",
        detail:
          "Re-applies your latest stashed edits and removes them from the stash list.",
      },
      {
        cmd: "git branch -a",
        label: "List local & remote branches",
        detail:
          "Shows both local branches and remote-tracking branches like `remotes/origin/main`.",
      },
    ],
    lab: {
      title: "Run the full PR workflow on your own repo",
      steps: [
        "Create a branch `feat/lesson-notes`, add a note to `PLAYBOOK.md`, and commit it.",
        "Push the branch with `git push -u origin feat/lesson-notes`.",
        "Open GitHub -> create a Pull Request into `main` -> review the diff -> Merge -> run `git switch main` and `git pull` locally.",
      ],
    },
    pitfalls: [
      "**Forgetting to pull `main` after merging a PR:** Your local `main` stays behind until you run `git switch main` + `git pull`.",
      "**Forgotten stashes:** Check leftover shelves anytime with `git stash list`.",
    ],
    checkQuestion: "What is the purpose of a Pull Request (PR) on GitHub?",
    checkAnswer:
      "It proposes merging a branch into another (like `main`), allowing **diff review, comments, and checks** before merging.",
  },
  {
    id: "11-git-tags-and-releases",
    number: "11",
    hash: "9a4e12",
    phaseId: "github",
    duration: "15 min",
    title: "Git Tags, Releases & Reading Long Output",
    subtitle:
      "Lightweight vs annotated tags, pushing tags to GitHub, and navigating the `:` pager.",
    summary:
      "Pin permanent version milestones like `v1.0` onto specific commits, inspect annotated tag metadata cleanly, push tags to update GitHub's dashboard, and exit Git's `:` viewer.",
    mentalModel: {
      heading: "A Branch Moves Forward; a Tag Pins One Exact Snapshot Forever",
      points: [
        "**Branches move; tags stay put:** Every commit moves `main` forward, while a tag like `v1.0` stays locked onto one exact commit forever.",
        '**Lightweight vs Annotated tags:** `git tag v0.1` is just a plain commit pointer (`commit`). `git tag -a v1.0 -m "..."` creates a full **annotated tag object** (`tag`) with tagger name, email, date, and message.',
        "**Both create & delete are local first:** Regular `git push` skips tags, and `git tag -d v1.0` only deletes locally. Use `git push origin v1.0` to publish, `git push origin --delete v1.0` to remove from GitHub, and `git ls-remote --tags origin` to check what GitHub currently holds.",
        "**Terminal Pager (`:`):** Long `git show` or `git log` output opens inside `less` paused at `:`. Press **`q`** to quit, **`Space` / `b`** to page, **`↑` / `↓`** to scroll, or `/word` to search.",
      ],
    },
    commands: [
      {
        cmd: 'git tag -a v1.0 -m "First Tag, Ahmed"',
        label: "Create an annotated tag",
        detail:
          "Best for releases: stores tagger, timestamp, and message on `HEAD`.",
      },
      {
        cmd: "git tag -n",
        label: "List local tags with messages",
        detail:
          "Shows each local tag on your PC alongside its annotation summary.",
      },
      {
        cmd: "git show v1.0 --no-patch",
        label: "Inspect tag info without diff",
        detail:
          "Prints tagger, date, message, and commit summary without scrolling 1,700+ diff lines.",
      },
      {
        cmd: "git cat-file -t v1.0",
        label: "Check tag type",
        detail:
          "Outputs `tag` for an **annotated** tag or `commit` for a **lightweight** tag.",
      },
      {
        cmd: "git push origin v1.0",
        label: "Push tag to GitHub",
        detail:
          "Uploads `v1.0` to `origin` so GitHub's Tags/Releases page updates (`--tags` pushes all).",
      },
      {
        cmd: "git ls-remote --tags origin",
        label: "Check tags live on GitHub",
        detail:
          "Queries `origin` directly so you can see which tags still exist on GitHub.",
      },
      {
        cmd: "git tag -d v1.0",
        label: "Delete a local tag only",
        detail:
          "Removes `v1.0` from your PC only—GitHub keeps its copy until deleted remotely.",
      },
      {
        cmd: "git push origin --delete v1.0",
        label: "Delete a tag on GitHub (remote)",
        detail:
          "Removes `v1.0` from `origin` so GitHub's Tags dashboard updates immediately.",
      },
    ],
    lab: {
      title: "Tag, inspect, verify, and clean up `v1.0` on GitHub",
      steps: [
        "Confirm you are inside `d:\\Code\\rough\\Git Course Harry\\aaicy-official\\git-github-learnings` (and verify the target repo with `git remote -v`).",
        "Run `git tag -n` and `git show v1.0 --no-patch` to inspect local annotated tag metadata cleanly (press **`q`** if `less` pauses at `:`).",
        "Push a tag with `git push origin v1.0`, then check what GitHub holds via `git ls-remote --tags origin`.",
        "If you delete a tag locally (`git tag -d v1.0`), also run `git push origin --delete v1.0` and refresh GitHub -> **Tags**.",
      ],
    },
    pitfalls: [
      "**Deleted locally, still on GitHub:** Running `git tag -d v1.0` prints `Deleted tag 'v1.0'`, but GitHub keeps it until you also run `git push origin --delete v1.0`.",
      "**Empty GitHub Tags dashboard after local tag:** Local `git tag` never uploads automatically—always push explicitly with `git push origin <tag>`.",
      "**Wrong folder or wrong remote:** Always verify `git remote -v` (and make sure you aren't in a parent folder with no `.git`).",
      "**Stuck at `:` prompt:** The terminal isn't frozen on long `git show` output—just press **`q`** to exit `less`.",
    ],
    checkQuestion:
      "You ran `git tag -d v1.0` and your terminal approved it, yet `v1.0` still appears on GitHub. Why, and what two commands verify and fix it?",
    checkAnswer:
      "`git tag -d` only deletes locally. Run **`git ls-remote --tags origin`** to inspect remote tags, then **`git push origin --delete v1.0`** to delete it on GitHub too.",
  },
];
