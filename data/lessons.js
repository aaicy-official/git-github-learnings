/**
 * Structured curriculum for Ahmed's CodeWithHarry Git & GitHub learning track.
 * Every lesson follows a consistent 5-part structure:
 * 1. Core Goal & Mental Model
 * 2. Essential Commands (with copy-ready snippets)
 * 3. Hands-on Practice Lab inside `git-github-learnings`
 * 4. Common Mistakes & Watch-Outs
 * 5. Quick Self-Check
 */

export const PHASES = [
  {
    id: "foundations",
    label: "Phase 01",
    title: "Foundations & Setup",
    accent: "ember",
    description: "Understand version control, configure your identity, and explore .git.",
  },
  {
    id: "daily-flow",
    label: "Phase 02",
    title: "Core Daily Workflow",
    accent: "emerald",
    description: "Master staging, committing, reading diffs, .gitignore, and safe undo.",
  },
  {
    id: "branching",
    label: "Phase 03",
    title: "Branching & Conflicts",
    accent: "amber",
    description: "Build features in parallel branches and resolve merge conflicts cleanly.",
  },
  {
    id: "github",
    label: "Phase 04",
    title: "GitHub & Collaboration",
    accent: "sky",
    description: "Connect remotes, push/pull changes, fork repos, and ship Pull Requests.",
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
    subtitle: "Why version control exists and how Git stamps your name on every commit.",
    summary:
      "Separate Git (local version control tool on your laptop) from GitHub (cloud hosting & collaboration platform), verify your install, and configure your global author name and email.",
    mentalModel: {
      heading: "Think of Git as a Time Machine, and GitHub as Cloud Drive",
      points: [
        "Git runs 100% locally on your Windows machine—even offline. It tracks snapshots of your code inside a hidden .git folder.",
        "GitHub is a website that stores remote copies of your Git repositories and adds collaboration features like Pull Requests and Issues.",
        "Every commit permanently records who made it (user.name and user.email), so configuring them once globally saves headaches later.",
      ],
    },
    commands: [
      {
        cmd: "git --version",
        label: "Verify Git installation",
        detail: "Confirms Git is installed and available in your PowerShell terminal.",
      },
      {
        cmd: 'git config --global user.name "Ahmed"',
        label: "Set your commit author name",
        detail: "Attaches your name to every commit across all repositories on this PC.",
      },
      {
        cmd: 'git config --global user.email "you@example.com"',
        label: "Set your commit email",
        detail: "Use the same email linked to your GitHub account so commits credit your profile.",
      },
      {
        cmd: "git config --list",
        label: "Inspect active config",
        detail: "Displays all configured Git settings, including user.name and user.email.",
      },
    ],
    lab: {
      title: "Verify your identity inside git-github-learnings",
      steps: [
        "Open PowerShell inside d:\\Code\\rough\\Git Course Harry\\git-github-learnings.",
        "Run git config user.name and git config user.email to verify your author info is already set.",
        "If either returns blank, run the --global config commands above with your GitHub email.",
      ],
    },
    pitfalls: [
      "Using a different email in git config than your GitHub account—commits will push fine, but won't link to your GitHub avatar or contribution graph.",
      "Confusing Git with GitHub: you do not need internet to commit, branch, or view history in Git.",
    ],
    checkQuestion: "If your Wi-Fi disconnects, can you still run git commit and git log?",
    checkAnswer: "Yes! Both run locally against the .git folder on your disk.",
  },
  {
    id: "02-init-and-dot-git",
    number: "02",
    hash: "b7e291",
    phaseId: "foundations",
    duration: "10 min",
    title: "Initializing a Repo & Anatomy of .git",
    subtitle: "What git init actually creates and why Next.js already initialized this repo.",
    summary:
      "Learn how git init turns any ordinary folder into a tracked Git repository, what lives inside the hidden .git directory, and how to inspect the initial commit.",
    mentalModel: {
      heading: "One Hidden Folder Holds the Entire History",
      points: [
        "Without .git, a folder is just files. Running git init creates the hidden .git directory where commits, branches, and object snapshots live.",
        "When you ran npx create-next-app@latest, Next.js automatically ran git init and made one initial commit for you.",
        "Deleting .git erases all commit history while leaving your current working files untouched (never delete it by accident!).",
      ],
    },
    commands: [
      {
        cmd: "git init",
        label: "Initialize a new repository",
        detail: "Creates a hidden .git directory in the current folder to start tracking versions.",
      },
      {
        cmd: "Get-ChildItem -Force",
        label: "See hidden files in PowerShell",
        detail: "Reveals hidden items like .git and .gitignore that regular dir/ls hides.",
      },
      {
        cmd: "git status",
        label: "Check repository state",
        detail: "Shows your current branch, staged changes, unstaged edits, and untracked files.",
      },
    ],
    lab: {
      title: "Inspect the hidden .git folder in this project",
      steps: [
        "Run Get-ChildItem -Force in git-github-learnings and spot .git and .gitignore.",
        "Run git log --oneline to see the initial commit created by Create Next App (f6e732c).",
        "Run git status to observe which files are currently modified or untracked.",
      ],
    },
    pitfalls: [
      "Running git init inside a parent folder (like C:\\Users\\...) by mistake—always check pwd before initializing.",
      "Nesting a .git repo inside another .git repo (remember: our parent 'Git Course Harry' folder has no .git, only 'git-github-learnings' does).",
    ],
    checkQuestion: "Where does Git store all your previous commits and branch pointers?",
    checkAnswer: "Inside the hidden .git directory at the root of the repository.",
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
      "Master the single most important mental model in Git: why changes go to the Staging Area (git add) before being permanently saved as a commit (git commit).",
    mentalModel: {
      heading: "Working Tree, Staging Area, and Commit History",
      points: [
        "Working Directory: Your live editable files (like app/page.js).",
        "Staging Area (Index): A preparation tray where you choose *exactly* which edits belong together in the next commit.",
        "Repository (.git): Permanent, immutable snapshots created when you run git commit -m \"message\".",
      ],
    },
    commands: [
      {
        cmd: "git status",
        label: "Inspect what changed",
        detail: "Red files are unstaged/untracked; green files are staged and ready to commit.",
      },
      {
        cmd: "git add PLAYBOOK.md",
        label: "Stage a specific file",
        detail: "Moves only PLAYBOOK.md into the staging tray for the next commit.",
      },
      {
        cmd: "git add .",
        label: "Stage all changes in folder",
        detail: "Stages all modified, new, and deleted files in the current directory (respecting .gitignore).",
      },
      {
        cmd: 'git commit -m "feat: add interactive learning studio UI"',
        label: "Save a snapshot commit",
        detail: "Records everything currently in the staging area with a clear descriptive message.",
      },
    ],
    lab: {
      title: "Make your first real multi-file commit",
      steps: [
        "Run git status to inspect the new UI files (data/lessons.js, components/GitWorkbench.js, app/page.js).",
        "Stage one file first with git add PLAYBOOK.md and run git status again—notice PLAYBOOK.md turned green while others stayed red.",
        "Stage the rest with git add . and commit with a clear message like: git commit -m \"feat: build Git & GitHub learning studio\".",
      ],
    },
    pitfalls: [
      "Running git commit -m \"...\" without running git add first—Git will say 'no changes added to commit'.",
      "Writing vague commit messages like 'update' or 'fix'—future you won't know what changed!",
    ],
    checkQuestion: "Why does Git have a Staging Area instead of committing straight from your files?",
    checkAnswer:
      "So you can group related edits into clean, logical commits instead of dumping unrelated changes together.",
  },
  {
    id: "04-logs-and-diffs",
    number: "04",
    hash: "d40a82",
    phaseId: "daily-flow",
    duration: "14 min",
    title: "Inspecting History & Reading Diffs",
    subtitle: "Time-traveling through commit logs and line-by-line changes.",
    summary:
      "Learn how to read commit history concisely, compare what you edited before staging or committing, and inspect any past commit.",
    mentalModel: {
      heading: "Diffs Compare Two Snapshots Line by Line",
      points: [
        "git diff (with no flags) compares your Working Directory against the Staging Area (what you haven't staged yet).",
        "git diff --staged compares the Staging Area against your last commit (what you're about to commit).",
        "Lines starting with - (red) were removed; lines starting with + (green) were added.",
      ],
    },
    commands: [
      {
        cmd: "git log --oneline",
        label: "Compact commit history",
        detail: "Shows one commit per line with short hash + commit message.",
      },
      {
        cmd: "git log --oneline --graph --all",
        label: "Visual branch history",
        detail: "Draws ASCII branch lines showing how commits and branches connect.",
      },
      {
        cmd: "git diff",
        label: "See unstaged edits",
        detail: "Shows exact line-by-line edits you made since your last git add.",
      },
      {
        cmd: "git diff --staged",
        label: "Review before committing",
        detail: "Always check this right before git commit to catch leftover debug logs or typos.",
      },
      {
        cmd: "git show HEAD",
        label: "Inspect latest commit",
        detail: "Displays author, date, message, and full diff of the most recent commit.",
      },
    ],
    lab: {
      title: "Practice reading a real diff in Next.js",
      steps: [
        "Change one word in data/lessons.js or app/page.js and save the file.",
        "Run git diff and read the green (+) and red (-) lines.",
        "Run git add . then notice git diff looks empty—run git diff --staged to see the staged diff instead!",
      ],
    },
    pitfalls: [
      "Thinking git diff is broken because it outputs nothing after git add—once staged, you need git diff --staged.",
      "Getting stuck inside the git log pager (press 'q' on your keyboard to quit the log view!).",
    ],
    checkQuestion: "Which key exits the scrollable git log screen in your terminal?",
    checkAnswer: "Press q (for quit).",
  },
  {
    id: "05-gitignore-and-undo",
    number: "05",
    hash: "e8f305",
    phaseId: "daily-flow",
    duration: "18 min",
    title: "Ignoring Files & Undoing Mistakes Safely",
    subtitle: ".gitignore rules, git restore, git reset, and git revert.",
    summary:
      "Keep heavy folders like node_modules and secrets (.env) out of Git forever, and learn the safe way to undo local edits vs already-committed changes.",
    mentalModel: {
      heading: "Match the Undo Tool to Where the Change Lives",
      points: [
        ".gitignore stops untracked files (like node_modules/, .next/, .env.local) from ever cluttering git status.",
        "git restore <file> discards uncommitted edits in your Working Directory (irreversible for that unsaved edit!).",
        "git restore --staged <file> unstages a file (moves it back from green to red) without deleting your code.",
        "git revert <hash> creates a *new* commit that safely undoes an older commit—ideal once code is shared on GitHub.",
      ],
    },
    commands: [
      {
        cmd: "git restore app/page.js",
        label: "Discard unstaged edits",
        detail: "Reverts app/page.js back to the last staged/committed version.",
      },
      {
        cmd: "git restore --staged app/page.js",
        label: "Unstage a file safely",
        detail: "Removes the file from Staging Area while keeping your edits on disk.",
      },
      {
        cmd: "git reset --soft HEAD~1",
        label: "Undo last commit, keep changes staged",
        detail: "Moves branch back 1 commit; all your code stays intact and staged.",
      },
      {
        cmd: "git revert <commit-hash>",
        label: "Safely undo a pushed commit",
        detail: "Appends a new reverse commit without rewriting shared history.",
      },
    ],
    lab: {
      title: "Test .gitignore and safe unstaging",
      steps: [
        "Open .gitignore in this repo and check why node_modules and .next don't appear in git status.",
        "Make a test edit in README.md, run git add README.md, then practice unstaging it with git restore --staged README.md.",
        "Discard the test edit cleanly with git restore README.md and verify with git status.",
      ],
    },
    pitfalls: [
      "Using git reset --hard carelessly—it permanently wipes uncommitted changes on disk.",
      "Adding a file to .gitignore *after* it was already committed—.gitignore only ignores untracked files (use git rm --cached <file> to untrack).",
    ],
    checkQuestion: "If you want to unstage a file without losing the code you wrote in it, which command do you run?",
    checkAnswer: "git restore --staged <filename>",
  },
  {
    id: "06-branching-mastery",
    number: "06",
    hash: "f2a774",
    phaseId: "branching",
    duration: "15 min",
    title: "Branching Mastery: Parallel Workspaces",
    subtitle: "Why branches are lightweight pointers and how to switch safely.",
    summary:
      "Create isolated feature branches so you can experiment with new Next.js pages or UI ideas without ever breaking your working master/main branch.",
    mentalModel: {
      heading: "A Branch Is Just a Movable Sticky Note on a Commit",
      points: [
        "Git does not copy your entire folder when you make a branch—it just creates a 41-byte pointer file.",
        "HEAD is a special pointer telling Git which branch (and commit) you currently have checked out.",
        "Work on main/master stays stable while you build and test features on branches like feat/quiz-mode.",
      ],
    },
    commands: [
      {
        cmd: "git branch",
        label: "List local branches",
        detail: "Shows all branches and highlights your active branch with an asterisk (*).",
      },
      {
        cmd: "git switch -c feat/about-page",
        label: "Create & switch to a new branch",
        detail: "Modern, cleaner equivalent of git checkout -b feat/about-page.",
      },
      {
        cmd: "git switch master",
        label: "Switch back to master/main",
        detail: "Updates your working files to match the target branch.",
      },
      {
        cmd: "git branch -d feat/about-page",
        label: "Delete a merged branch",
        detail: "Safely removes a branch only if its commits are already merged (-D forces delete).",
      },
    ],
    lab: {
      title: "Build a practice feature branch",
      steps: [
        "Ensure working tree is clean (git status), then run git switch -c feat/practice-banner.",
        "Make a small visual tweak or add a note in PLAYBOOK.md, stage it, and commit it on that branch.",
        "Run git switch master and watch your change temporarily disappear from disk—then switch back and watch it return!",
      ],
    },
    pitfalls: [
      "Editing code directly on main/master instead of creating a feature branch first.",
      "Forgetting which branch you are on—always glance at git status or your prompt before committing.",
    ],
    checkQuestion: "What does HEAD point to during normal branch work?",
    checkAnswer: "Your currently checked-out branch, which in turn points to the latest commit on that branch.",
  },
  {
    id: "07-merging-and-conflicts",
    number: "07",
    hash: "09c41b",
    phaseId: "branching",
    duration: "20 min",
    title: "Merging & Resolving Merge Conflicts",
    subtitle: "Fast-forward vs 3-way merges and decoding <<<<<<< conflict markers.",
    summary:
      "Combine completed feature branches back into master/main, understand fast-forward vs 3-way merge commits, and confidently resolve merge conflicts without panic.",
    mentalModel: {
      heading: "Conflicts Happen When Two Branches Edit the Same Lines",
      points: [
        "Fast-Forward Merge: If main hasn't moved since you branched, Git simply slides the main pointer forward.",
        "3-Way Merge: If both branches gained new commits, Git combines them into a new Merge Commit.",
        "Conflict Markers: When two branches edited the same line differently, Git pauses and wraps both versions in <<<<<<< HEAD, =======, and >>>>>>> branch-name so *you* decide the winner.",
      ],
    },
    commands: [
      {
        cmd: "git switch master",
        label: "Step 1: Go to receiving branch",
        detail: "Always switch into the branch you want to merge INTO (e.g., master or main).",
      },
      {
        cmd: "git merge feat/practice-banner",
        label: "Step 2: Merge feature branch",
        detail: "Brings commits from feat/practice-banner into your current branch.",
      },
      {
        cmd: "git merge --abort",
        label: "Abort a messy conflict",
        detail: "Safely cancels an in-progress merge and returns both branches to how they were before.",
      },
    ],
    lab: {
      title: "Intentionally trigger & solve a conflict",
      steps: [
        "Create branch-a and edit line 1 of a practice note; commit it.",
        "Switch to master, edit the *exact same line* with different text, and commit it.",
        "Run git merge branch-a, inspect the <<<<<<< / ======= / >>>>>>> markers, keep the text you want, delete the marker lines, then run git add . and git commit.",
      ],
    },
    pitfalls: [
      "Forgetting to delete the <<<<<<<, =======, and >>>>>>> lines before committing—that breaks JavaScript/Next.js syntax!",
      "Merging in the wrong direction (merging main into feature when you meant feature into main).",
    ],
    checkQuestion: "After manually fixing a merge conflict in a file, what two commands finish the merge?",
    checkAnswer: "git add <file> (to mark it resolved) followed by git commit.",
  },
  {
    id: "08-github-remotes-push",
    number: "08",
    hash: "3b6e90",
    phaseId: "github",
    duration: "16 min",
    title: "Connecting GitHub & Pushing Your Repo",
    subtitle: "origin, renaming master -> main, and git push -u.",
    summary:
      "Create an empty repository on GitHub, link it to your local project using git remote add origin, standardize your branch name to main, and push your commits to the cloud.",
    mentalModel: {
      heading: "origin Is Just a Short Nickname for Your GitHub URL",
      points: [
        "Instead of typing https://github.com/ahmed/git-github-learnings.git every time, Git saves that URL under the alias origin.",
        "Modern GitHub uses main as the default branch name (whereas local Git may initialize master—you can rename it cleanly with git branch -M main).",
        "The -u (--set-upstream) flag links your local branch to origin/main so future pushes only need git push.",
      ],
    },
    commands: [
      {
        cmd: "git branch -M main",
        label: "Rename branch to main",
        detail: "Renames your current master branch to match GitHub's default main convention.",
      },
      {
        cmd: "git remote add origin https://github.com/<username>/git-github-learnings.git",
        label: "Link GitHub repository",
        detail: "Registers your GitHub repo URL as the remote named origin.",
      },
      {
        cmd: "git remote -v",
        label: "Verify remote URLs",
        detail: "Shows fetch and push URLs linked to your local repository.",
      },
      {
        cmd: "git push -u origin main",
        label: "First push to GitHub",
        detail: "Uploads local main commits to GitHub and sets upstream tracking.",
      },
    ],
    lab: {
      title: "Publish git-github-learnings to your GitHub",
      steps: [
        "Go to github.com -> New Repository -> name it git-github-learnings (leave 'Add README' unchecked so it starts empty).",
        "Run git branch -M main and git remote add origin <your-repo-url>.",
        "Run git push -u origin main, refresh GitHub, and verify your Next.js app + PLAYBOOK.md appear online!",
      ],
    },
    pitfalls: [
      "Checking 'Initialize with README' on GitHub when you already have local commits—this causes a 'rejected: fetch first' mismatch.",
      "Pushing uncommitted edits—remember git push only uploads *committed* snapshots, never unsaved local edits.",
    ],
    checkQuestion: "What does the -u flag do in git push -u origin main?",
    checkAnswer:
      "It remembers the upstream link between local main and origin/main so later you can simply type git push or git pull.",
  },
  {
    id: "09-clone-fetch-pull",
    number: "09",
    hash: "5c1d2e",
    phaseId: "github",
    duration: "14 min",
    title: "Cloning, Fetching & Pulling Updates",
    subtitle: "How git fetch differs from git pull and downloading repos with git clone.",
    summary:
      "Download existing repositories from GitHub, check what teammates changed on GitHub without modifying your local files yet (fetch), and sync updates (pull).",
    mentalModel: {
      heading: "git pull = git fetch + git merge",
      points: [
        "git clone <url> downloads a full repository (including its .git history and origin remote) onto a new machine.",
        "git fetch downloads new remote commit info so you can inspect it safely—without touching your working files.",
        "git pull downloads remote commits AND immediately merges them into your current local branch.",
      ],
    },
    commands: [
      {
        cmd: "git clone https://github.com/<user>/<repo>.git",
        label: "Clone an existing repo",
        detail: "Downloads the project + full Git history + automatic origin setup.",
      },
      {
        cmd: "git fetch origin",
        label: "Check remote changes safely",
        detail: "Downloads remote metadata/commits without changing your working directory.",
      },
      {
        cmd: "git pull origin main",
        label: "Fetch & merge latest main",
        detail: "Brings remote commits into your local branch right away.",
      },
    ],
    lab: {
      title: "Simulate a teammate edit via GitHub web",
      steps: [
        "Open README.md directly on github.com and make a small edit + commit in the browser.",
        "Back in PowerShell, run git fetch origin then git status—Git will say 'Your branch is behind origin/main by 1 commit'.",
        "Run git pull to bring that commit safely down to your local machine.",
      ],
    },
    pitfalls: [
      "Running git push when GitHub has newer commits you haven't pulled yet—always git pull before pushing when collaborating.",
      "Cloning a repo inside an already existing Git repo folder.",
    ],
    checkQuestion: "Which command lets you check if GitHub has new commits without modifying your local working code?",
    checkAnswer: "git fetch",
  },
  {
    id: "10-pull-requests-stash-workflow",
    number: "10",
    hash: "7f8a3c",
    phaseId: "github",
    duration: "18 min",
    title: "Pull Requests, Forks & Pro Habits",
    subtitle: "Contributing to open source, code review, and stashing mid-work.",
    summary:
      "Put the full professional GitHub loop together: Fork -> Clone -> Branch -> Commit -> Push -> Pull Request, plus git stash for pausing messy work.",
    mentalModel: {
      heading: "The Professional Team & Open-Source Loop",
      points: [
        "In teams and open source, you rarely push straight to main. You push a feature branch and open a Pull Request (PR) for review.",
        "Forking creates your own server-side copy of someone else's GitHub repo so you can propose changes back via PR.",
        "git stash temporarily shelves uncommitted edits in a clean drawer when you urgently need to switch branches.",
      ],
    },
    commands: [
      {
        cmd: "git push -u origin feat/my-feature",
        label: "Push a feature branch",
        detail: "Uploads your branch to GitHub so you can click 'Compare & pull request'.",
      },
      {
        cmd: "git stash",
        label: "Shelve uncommitted changes",
        detail: "Saves dirty working edits onto a stack and leaves your working directory clean.",
      },
      {
        cmd: "git stash pop",
        label: "Restore shelved changes",
        detail: "Re-applies your latest stashed edits and removes them from the stash list.",
      },
      {
        cmd: "git branch -a",
        label: "View local & remote branches",
        detail: "Lists both local branches and remote-tracking branches like remotes/origin/main.",
      },
    ],
    lab: {
      title: "Run the full PR workflow on your own repo",
      steps: [
        "Create a branch feat/lesson-notes, add a note in PLAYBOOK.md, and commit it.",
        "Push that branch with git push -u origin feat/lesson-notes.",
        "Open GitHub -> create a Pull Request into main -> review your diff -> Merge Pull Request -> run git switch main && git pull locally!",
      ],
    },
    pitfalls: [
      "Forgetting to pull main after merging a PR on GitHub, causing local main to fall behind.",
      "Leaving forgotten edits inside git stash for weeks (check anytime with git stash list).",
    ],
    checkQuestion: "What is the purpose of a Pull Request (PR) on GitHub?",
    checkAnswer:
      "It proposes merging a branch into another (like main), letting teammates review diffs, comment, and run checks before merging.",
  },
];
