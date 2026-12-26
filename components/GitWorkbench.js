"use client";

import { useId, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { LESSONS, PHASES } from "@/data/lessons";

const STORAGE_COMPLETED_KEY = "ahmed-git-studio-completed-v1";
const STORAGE_NOTES_KEY = "ahmed-git-studio-notes-v1";
const STORAGE_EVENT = "ahmed-git-studio-storage";

function subscribeStorage(callback) {
  window.addEventListener("storage", callback);
  window.addEventListener(STORAGE_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(STORAGE_EVENT, callback);
  };
}

function writeStorage(key, value) {
  window.localStorage.setItem(key, JSON.stringify(value));
  window.dispatchEvent(new Event(STORAGE_EVENT));
}

function useStoredJson(key, fallbackSerialized) {
  const raw = useSyncExternalStore(
    subscribeStorage,
    () => window.localStorage.getItem(key) ?? fallbackSerialized,
    () => fallbackSerialized
  );

  return useMemo(() => {
    try {
      return JSON.parse(raw);
    } catch {
      return JSON.parse(fallbackSerialized);
    }
  }, [raw, fallbackSerialized]);
}

/**
 * Calm inline text renderer:
 * - **term** -> bold emphasis (#111827) for key words
 * - `code` -> soft gray monospace pill without heavy borders
 */
function FormattedText({ text }) {
  if (!text) return null;
  const tokens = text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);

  return tokens.map((token, idx) => {
    if (token.startsWith("**") && token.endsWith("**")) {
      return (
        <strong key={idx} className="font-semibold text-[#111827]">
          {token.slice(2, -2)}
        </strong>
      );
    }
    if (token.startsWith("`") && token.endsWith("`")) {
      return (
        <code
          key={idx}
          className="rounded bg-[#EFF2F6] px-1.5 py-0.5 font-mono-code text-[0.86em] font-medium text-[#111827]"
        >
          {token.slice(1, -1)}
        </code>
      );
    }
    return <span key={idx}>{token}</span>;
  });
}

function BranchIcon({ className = "w-4 h-4" }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <circle cx="6" cy="6" r="3" />
      <circle cx="18" cy="9" r="3" />
      <circle cx="6" cy="18" r="3" />
      <path d="M6 9v6" />
      <path d="M18 12c0 4.5-12 1.5-12 6" />
    </svg>
  );
}

function CopyIcon({ className = "w-4 h-4" }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <rect x="9" y="9" width="13" height="13" rx="2" />
      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
    </svg>
  );
}

function CheckIcon({ className = "w-4 h-4" }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
    >
      <path d="M20 6 9 17l-5-5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function TerminalIcon({ className = "w-4 h-4" }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <polyline points="4 17 10 11 4 5" strokeLinecap="round" strokeLinejoin="round" />
      <line x1="12" y1="19" x2="20" y2="19" strokeLinecap="round" />
    </svg>
  );
}

function SearchIcon({ className = "w-4 h-4" }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" strokeLinecap="round" />
    </svg>
  );
}

function CommandRow({ item }) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(item.cmd);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="py-4 first:pt-0 last:pb-0">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <div className="text-[0.9375rem] font-semibold text-[#111827]">
          {item.label}
        </div>
        <span className="text-[0.8125rem] text-[#525E6E]">
          <FormattedText text={item.detail} />
        </span>
      </div>

      <div className="terminal-well mt-2.5 flex items-center justify-between gap-3 rounded-xl px-4 py-2.5">
        <div className="flex items-center gap-2.5 overflow-x-auto font-mono-code text-[0.8125rem] sm:text-sm">
          <span aria-hidden="true" className="select-none font-bold text-[#FF7A59]">
            $
          </span>
          <code className="whitespace-nowrap text-[#F3F4F6]">{item.cmd}</code>
        </div>
        <button
          type="button"
          onClick={handleCopy}
          aria-label={`Copy command: ${item.cmd}`}
          className={`studio-interactive shrink-0 inline-flex min-h-8 items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-semibold cursor-pointer ${
            copied
              ? "border-[#22C55E] bg-[#14532D] text-[#DCFCE7]"
              : "border-[#374151] bg-[#242936] text-[#E5E7EB] hover:border-[#6B7280] hover:text-white"
          }`}
        >
          {copied ? <CheckIcon className="w-3.5 h-3.5" /> : <CopyIcon className="w-3.5 h-3.5" />}
          <span>{copied ? "Copied" : "Copy"}</span>
        </button>
      </div>
    </div>
  );
}

const INITIAL_SANDBOX_FILES = [
  { name: "app/page.js", status: "clean" },
  { name: "PLAYBOOK.md", status: "clean" },
  { name: "data/lessons.js", status: "clean" },
];

const INITIAL_COMMITS = [
  {
    hash: "731b2bb",
    message: "feat: add Git & GitHub Studio app and playbook",
    files: ["PLAYBOOK.md", "components/GitWorkbench.js"],
  },
  {
    hash: "f6e732c",
    message: "Initial commit from Create Next App",
    files: ["package.json", "app/page.js"],
  },
];

function makeShortHash(message, sequence) {
  let acc = 0x811c9dc5 ^ sequence;
  for (let i = 0; i < message.length; i += 1) {
    acc ^= message.charCodeAt(i);
    acc = Math.imul(acc, 0x01000193);
  }
  return (acc >>> 0).toString(16).padStart(7, "0").slice(0, 7);
}

function GitLifecycleSimulator() {
  const commitInputId = useId();
  const [files, setFiles] = useState(INITIAL_SANDBOX_FILES);
  const [commits, setCommits] = useState(INITIAL_COMMITS);
  const [pushedCount, setPushedCount] = useState(2);
  const [commitMsg, setCommitMsg] = useState("feat: update hero greeting for Ahmed");
  const [terminalLog, setTerminalLog] = useState([
    "Ready on branch main (tag v1.0 -> 731b2bb)",
  ]);

  const modifiedFiles = files.filter((f) => f.status === "modified");
  const stagedFiles = files.filter((f) => f.status === "staged");
  const unpushedCommits = commits.length - pushedCount;

  function appendLog(line) {
    setTerminalLog((prev) => [line, ...prev].slice(0, 5));
  }

  function modifyFile(fileName) {
    setFiles((prev) =>
      prev.map((f) => (f.name === fileName ? { ...f, status: "modified" } : f))
    );
    appendLog(`Edited ${fileName} -> Working Directory shows modified`);
  }

  function stageFile(fileName) {
    setFiles((prev) =>
      prev.map((f) => (f.name === fileName ? { ...f, status: "staged" } : f))
    );
    appendLog(`$ git add ${fileName} -> moved to Staging Area`);
  }

  function unstageFile(fileName) {
    setFiles((prev) =>
      prev.map((f) => (f.name === fileName ? { ...f, status: "modified" } : f))
    );
    appendLog(`$ git restore --staged ${fileName} -> returned to Working Directory`);
  }

  function stageAll() {
    if (modifiedFiles.length === 0) return;
    setFiles((prev) =>
      prev.map((f) => (f.status === "modified" ? { ...f, status: "staged" } : f))
    );
    appendLog("$ git add . -> staged all modified files");
  }

  function commitStaged() {
    if (stagedFiles.length === 0) return;
    const msg = commitMsg.trim() || "chore: practice commit";
    const hash = makeShortHash(msg, commits.length);
    const committedNames = stagedFiles.map((f) => f.name);

    setCommits((prev) => [{ hash, message: msg, files: committedNames }, ...prev]);
    setFiles((prev) =>
      prev.map((f) => (f.status === "staged" ? { ...f, status: "clean" } : f))
    );
    appendLog(`$ git commit -m "${msg}" -> saved [${hash}]`);
  }

  function pushToOrigin() {
    if (unpushedCommits <= 0) return;
    setPushedCount(commits.length);
    appendLog(`$ git push origin main -> uploaded ${unpushedCommits} commit(s) to GitHub`);
  }

  function resetSimulator() {
    setFiles(INITIAL_SANDBOX_FILES);
    setCommits(INITIAL_COMMITS);
    setPushedCount(2);
    setCommitMsg("feat: update hero greeting for Ahmed");
    setTerminalLog(["Simulator reset (2 synced commits)."]);
  }

  return (
    <div className="mx-auto max-w-[1080px] space-y-6 animate-enter">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#E5E7EB] bg-white p-6">
        <div className="space-y-1">
          <span className="text-xs font-semibold text-[#D9381E]">Interactive Mental Model</span>
          <h2 className="lesson-hero-title font-bold text-[#111827]">
            How Files Move Through Git
          </h2>
          <p className="prose-measure text-sm text-[#4B5563]">
            Follow the 4 columns left to right:{" "}
            <strong className="font-semibold text-[#111827]">Edit</strong> &rarr;{" "}
            <code className="rounded bg-[#EFF2F6] px-1.5 py-0.5 font-mono-code text-xs text-[#111827]">
              git add
            </code>{" "}
            &rarr;{" "}
            <code className="rounded bg-[#EFF2F6] px-1.5 py-0.5 font-mono-code text-xs text-[#111827]">
              git commit
            </code>{" "}
            &rarr;{" "}
            <code className="rounded bg-[#EFF2F6] px-1.5 py-0.5 font-mono-code text-xs text-[#111827]">
              git push
            </code>
            .
          </p>
        </div>
        <button
          type="button"
          onClick={resetSimulator}
          className="studio-interactive min-h-10 rounded-xl border border-[#94A3B8] bg-white px-4 py-2 text-xs font-semibold text-[#111827] hover:bg-[#F1F3F6] cursor-pointer"
        >
          Reset Sandbox
        </button>
      </div>

      {/* 4-step pipeline */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
        {/* 1. Working Directory */}
        <section className="rounded-2xl border border-[#E5E7EB] bg-white p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-sm font-bold text-[#111827]">1. Working Files</h3>
              <span className="text-xs font-medium text-[#525E6E]">
                {modifiedFiles.length} edited
              </span>
            </div>
            <p className="mt-1 text-xs text-[#525E6E]">Your editable files on disk.</p>
            <div className="mt-4 space-y-2.5">
              {files.map((file) => (
                <div
                  key={file.name}
                  className="flex items-center justify-between gap-2 rounded-xl bg-[#F6F7F9] px-3 py-2.5"
                >
                  <div className="min-w-0">
                    <div className="truncate font-mono-code text-xs font-semibold text-[#111827]">
                      {file.name}
                    </div>
                    <div className="mt-0.5 text-[0.75rem] font-medium">
                      {file.status === "clean" && <span className="text-[#525E6E]">Clean</span>}
                      {file.status === "modified" && (
                        <span className="text-[#B45309]">● Modified</span>
                      )}
                      {file.status === "staged" && (
                        <span className="text-[#15803D]">✓ Staged</span>
                      )}
                    </div>
                  </div>
                  {file.status === "clean" ? (
                    <button
                      type="button"
                      onClick={() => modifyFile(file.name)}
                      className="studio-interactive shrink-0 min-h-8 rounded-lg border border-[#94A3B8] bg-white px-2.5 py-1 text-xs font-semibold text-[#111827] hover:bg-[#EFF2F6] cursor-pointer"
                    >
                      Edit
                    </button>
                  ) : file.status === "modified" ? (
                    <button
                      type="button"
                      onClick={() => stageFile(file.name)}
                      className="studio-interactive shrink-0 min-h-8 rounded-lg border border-[#16A34A] bg-[#F0FDF4] px-2.5 py-1 text-xs font-semibold text-[#15803D] hover:bg-[#DCFCE7] cursor-pointer"
                    >
                      git add
                    </button>
                  ) : (
                    <span className="text-xs font-semibold text-[#15803D]">Ready</span>
                  )}
                </div>
              ))}
            </div>
          </div>

          <button
            type="button"
            disabled={modifiedFiles.length === 0}
            onClick={stageAll}
            className="studio-interactive mt-5 w-full min-h-10 rounded-xl bg-[#15803D] py-2 font-mono-code text-xs font-semibold text-white hover:bg-[#166534] disabled:bg-[#EFF2F6] disabled:text-[#6B7280] disabled:cursor-not-allowed cursor-pointer"
          >
            git add .
          </button>
        </section>

        {/* 2. Staging Area */}
        <section className="rounded-2xl border border-[#E5E7EB] bg-white p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-sm font-bold text-[#111827]">2. Staging Tray</h3>
              <span className="text-xs font-medium text-[#15803D]">
                {stagedFiles.length} ready
              </span>
            </div>
            <p className="mt-1 text-xs text-[#525E6E]">Files picked for the next commit.</p>
            <div className="mt-4 space-y-2.5">
              {stagedFiles.length === 0 ? (
                <div className="rounded-xl border border-dashed border-[#CBD5E1] bg-[#F6F7F9] p-5 text-center text-xs text-[#525E6E]">
                  Empty. Stage an edited file with{" "}
                  <code className="font-mono-code font-semibold text-[#111827]">git add</code>.
                </div>
              ) : (
                stagedFiles.map((file) => (
                  <div
                    key={file.name}
                    className="flex items-center justify-between gap-2 rounded-xl bg-[#F0FDF4] px-3 py-2.5"
                  >
                    <span className="font-mono-code text-xs font-semibold text-[#15803D]">
                      {file.name}
                    </span>
                    <button
                      type="button"
                      onClick={() => unstageFile(file.name)}
                      className="studio-interactive min-h-8 rounded-lg border border-[#94A3B8] bg-white px-2.5 py-1 text-xs font-semibold text-[#111827] hover:bg-[#F1F3F6] cursor-pointer"
                    >
                      Unstage
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>

          <div className="mt-5 space-y-2">
            <label htmlFor={commitInputId} className="block text-xs font-semibold text-[#374151]">
              Commit Message
            </label>
            <input
              id={commitInputId}
              type="text"
              value={commitMsg}
              onChange={(e) => setCommitMsg(e.target.value)}
              placeholder="Commit message..."
              className="w-full min-h-10 rounded-xl border border-[#94A3B8] bg-white px-3 py-2 font-mono-code text-xs text-[#111827]"
            />
            <button
              type="button"
              disabled={stagedFiles.length === 0}
              onClick={commitStaged}
              className="studio-interactive w-full min-h-10 rounded-xl bg-[#D9381E] py-2 font-mono-code text-xs font-semibold text-white hover:bg-[#B82D17] disabled:bg-[#EFF2F6] disabled:text-[#6B7280] disabled:cursor-not-allowed cursor-pointer"
            >
              git commit -m &quot;...&quot;
            </button>
          </div>
        </section>

        {/* 3. Local Repository (.git) */}
        <section className="rounded-2xl border border-[#E5E7EB] bg-white p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-sm font-bold text-[#111827]">3. Local Repo (.git)</h3>
              <span className="text-xs font-medium text-[#525E6E]">
                {commits.length} commits
              </span>
            </div>
            <p className="mt-1 text-xs text-[#525E6E]">
              Saved snapshots on <code className="font-mono-code text-[#111827]">main</code>.
            </p>
            <div className="curriculum-scroll mt-4 max-h-56 space-y-2 overflow-y-auto pr-1">
              {commits.map((c, idx) => (
                <div key={c.hash} className="rounded-xl bg-[#F6F7F9] p-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono-code text-xs font-semibold text-[#D9381E]">
                      {c.hash}
                    </span>
                    {idx === 0 && (
                      <span className="text-[0.6875rem] font-semibold text-[#D9381E]">HEAD</span>
                    )}
                  </div>
                  <p className="mt-1 text-xs font-medium text-[#111827]">{c.message}</p>
                </div>
              ))}
            </div>
          </div>

          <button
            type="button"
            disabled={unpushedCommits <= 0}
            onClick={pushToOrigin}
            className="studio-interactive mt-5 w-full min-h-10 rounded-xl bg-[#0369A1] py-2 font-mono-code text-xs font-semibold text-white hover:bg-[#075985] disabled:bg-[#EFF2F6] disabled:text-[#6B7280] disabled:cursor-not-allowed cursor-pointer"
          >
            {unpushedCommits > 0
              ? `git push (${unpushedCommits} new)`
              : "Synced with origin"}
          </button>
        </section>

        {/* 4. GitHub Remote */}
        <section className="rounded-2xl border border-[#E5E7EB] bg-white p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-sm font-bold text-[#111827]">4. GitHub (origin)</h3>
              <span className="text-xs font-medium text-[#0369A1]">{pushedCount} online</span>
            </div>
            <p className="mt-1 text-xs text-[#525E6E]">Visible on github.com after push.</p>
            <div className="curriculum-scroll mt-4 max-h-56 space-y-2 overflow-y-auto pr-1">
              {commits.slice(commits.length - pushedCount).map((c) => (
                <div key={`remote-${c.hash}`} className="rounded-xl bg-[#F0F9FF] p-3">
                  <span className="font-mono-code text-xs font-semibold text-[#0369A1]">
                    {c.hash}
                  </span>
                  <p className="mt-1 text-xs font-medium text-[#111827]">{c.message}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-5 rounded-xl bg-[#F6F7F9] p-3 text-xs font-medium">
            {unpushedCommits > 0 ? (
              <span className="text-[#B45309]">
                ● {unpushedCommits} commit(s) not pushed yet
              </span>
            ) : (
              <span className="text-[#15803D]">✓ Local &amp; GitHub match</span>
            )}
          </div>
        </section>
      </div>

      {/* Live Terminal Activity */}
      <div className="terminal-well rounded-2xl p-5">
        <div className="flex items-center gap-2 text-xs font-semibold text-[#CBD5E1]">
          <TerminalIcon className="w-4 h-4 text-[#FF7A59]" />
          Recent Command Activity
        </div>
        <div className="mt-2.5 space-y-1 font-mono-code text-xs">
          {terminalLog.map((entry, idx) => (
            <div key={`${idx}-${entry}`} className={idx === 0 ? "text-white" : "text-[#9CA3AF]"}>
              {entry}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function GitWorkbench() {
  const searchInputId = useId();
  const notesInputId = useId();
  const studioTabRef = useRef(null);
  const simulatorTabRef = useRef(null);

  const [activeLessonId, setActiveLessonId] = useState(LESSONS[0].id);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeView, setActiveView] = useState("curriculum");
  const [revealedCheck, setRevealedCheck] = useState({});

  const completedIds = useStoredJson(STORAGE_COMPLETED_KEY, "[]");
  const notesByLesson = useStoredJson(STORAGE_NOTES_KEY, "{}");

  const filteredLessons = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return LESSONS;
    return LESSONS.filter((lesson) => {
      const commandText = lesson.commands.map((c) => `${c.cmd} ${c.label}`).join(" ");
      return (
        lesson.title.toLowerCase().includes(q) ||
        lesson.subtitle.toLowerCase().includes(q) ||
        lesson.summary.toLowerCase().includes(q) ||
        commandText.toLowerCase().includes(q)
      );
    });
  }, [searchQuery]);

  const lessonsByPhase = useMemo(() => {
    return PHASES.map((phase) => ({
      ...phase,
      lessons: filteredLessons.filter((l) => l.phaseId === phase.id),
    })).filter((group) => group.lessons.length > 0);
  }, [filteredLessons]);

  const activeLesson =
    LESSONS.find((l) => l.id === activeLessonId) ?? filteredLessons[0] ?? LESSONS[0];
  const activePhase = PHASES.find((p) => p.id === activeLesson.phaseId) ?? PHASES[0];

  const activeIndex = LESSONS.findIndex((l) => l.id === activeLesson.id);
  const prevLesson = activeIndex > 0 ? LESSONS[activeIndex - 1] : null;
  const nextLesson = activeIndex < LESSONS.length - 1 ? LESSONS[activeIndex + 1] : null;

  const isCompleted = completedIds.includes(activeLesson.id);
  const completedCount = completedIds.length;
  const progressPct = Math.round((completedCount / LESSONS.length) * 100);

  function toggleCompleted(lessonId) {
    const next = completedIds.includes(lessonId)
      ? completedIds.filter((id) => id !== lessonId)
      : [...completedIds, lessonId];
    writeStorage(STORAGE_COMPLETED_KEY, next);
  }

  function updateLessonNote(lessonId, text) {
    writeStorage(STORAGE_NOTES_KEY, {
      ...notesByLesson,
      [lessonId]: text,
    });
  }

  function handleTabKeyDown(event) {
    if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
      event.preventDefault();
      const next = activeView === "curriculum" ? "simulator" : "curriculum";
      setActiveView(next);
      if (next === "curriculum") {
        studioTabRef.current?.focus();
      } else {
        simulatorTabRef.current?.focus();
      }
    }
  }

  return (
    <div className="min-h-screen bg-[#F6F7F9] text-[#111827]">
      <a href="#main-content" className="skip-link">
        Skip to lesson content
      </a>

      {/* Minimal Top Bar */}
      <header className="sticky top-0 z-30 border-b border-[#E5E7EB] bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-[1220px] flex-wrap items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#FEF2EF] text-[#D9381E]">
              <BranchIcon className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2.5">
                <h1 className="text-base font-bold tracking-tight text-[#111827] sm:text-lg">
                  Git &amp; GitHub Studio
                </h1>
                <span className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-[#F1F3F6] px-2.5 py-0.5 font-mono-code text-xs font-medium text-[#374151]">
                  <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#16A34A]" />
                  main · v1.0
                </span>
              </div>
              <p className="text-xs text-[#525E6E]">
                Ahmed&apos;s CodeWithHarry Git &amp; GitHub Course
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden md:flex items-center gap-2.5 text-xs">
              <span className="font-medium text-[#525E6E]">Progress</span>
              <span className="font-semibold text-[#111827]">
                {completedCount}/{LESSONS.length}
              </span>
              <div
                role="progressbar"
                aria-label="Course progress"
                aria-valuenow={progressPct}
                aria-valuemin={0}
                aria-valuemax={100}
                className="h-1.5 w-20 overflow-hidden rounded-full bg-[#E5E7EB]"
              >
                <div
                  className="h-full rounded-full bg-[#16A34A] transition-all duration-300"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
            </div>

            <div
              role="tablist"
              aria-label="Workspace mode"
              onKeyDown={handleTabKeyDown}
              className="inline-flex rounded-xl border border-[#D1D5DB] bg-[#F1F3F6] p-1"
            >
              <button
                ref={studioTabRef}
                type="button"
                role="tab"
                id="tab-curriculum"
                aria-selected={activeView === "curriculum"}
                tabIndex={activeView === "curriculum" ? 0 : -1}
                onClick={() => setActiveView("curriculum")}
                className={`studio-interactive relative min-h-8 rounded-lg px-3 py-1 text-xs font-semibold cursor-pointer ${
                  activeView === "curriculum"
                    ? "active-selection-mark bg-white text-[#111827] shadow-xs after:absolute after:inset-x-3 after:bottom-0 after:border-b-2 after:border-[#D9381E]"
                    : "text-[#525E6E] hover:text-[#111827]"
                }`}
              >
                Lessons
              </button>
              <button
                ref={simulatorTabRef}
                type="button"
                role="tab"
                id="tab-simulator"
                aria-selected={activeView === "simulator"}
                tabIndex={activeView === "simulator" ? 0 : -1}
                onClick={() => setActiveView("simulator")}
                className={`studio-interactive relative min-h-8 rounded-lg px-3 py-1 text-xs font-semibold cursor-pointer ${
                  activeView === "simulator"
                    ? "active-selection-mark bg-white text-[#111827] shadow-xs after:absolute after:inset-x-3 after:bottom-0 after:border-b-2 after:border-[#D9381E]"
                    : "text-[#525E6E] hover:text-[#111827]"
                }`}
              >
                Visual Simulator
              </button>
            </div>
          </div>
        </div>
      </header>

      <main
        id="main-content"
        tabIndex={-1}
        className="mx-auto max-w-[1220px] px-4 py-7 sm:px-6 lg:px-8 outline-none"
      >
        {activeView === "simulator" ? (
          <div role="tabpanel" aria-labelledby="tab-simulator">
            <GitLifecycleSimulator />
          </div>
        ) : (
          <div
            role="tabpanel"
            aria-labelledby="tab-curriculum"
            className="flex flex-col gap-8 lg:flex-row lg:items-start"
          >
            {/* Clean Left Curriculum Sidebar */}
            <aside
              aria-label="Lesson list"
              className="w-full shrink-0 rounded-2xl border border-[#E5E7EB] bg-white p-4 lg:sticky lg:top-24 lg:w-76"
            >
              <div className="relative">
                <label htmlFor={searchInputId} className="sr-only">
                  Search lessons or commands
                </label>
                <SearchIcon className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#525E6E]" />
                <input
                  id={searchInputId}
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Find a lesson or command..."
                  className="w-full min-h-10 rounded-xl border border-[#94A3B8] bg-[#F6F7F9] py-2 pl-9 pr-3 text-xs font-medium text-[#111827] placeholder:text-[#525E6E]"
                />
              </div>

              <nav aria-label="Course chapters" className="mt-4">
                <div className="curriculum-scroll max-h-[68vh] space-y-5 overflow-y-auto pr-1">
                  {lessonsByPhase.length === 0 ? (
                    <p className="py-6 text-center text-xs text-[#525E6E]">
                      No lessons match &ldquo;{searchQuery}&rdquo;.
                    </p>
                  ) : (
                    lessonsByPhase.map((group) => (
                      <div key={group.id}>
                        <div className="px-2.5 text-[0.75rem] font-semibold text-[#525E6E]">
                          {group.label} · {group.title}
                        </div>
                        <ul className="mt-1.5 space-y-1">
                          {group.lessons.map((lesson) => {
                            const active = lesson.id === activeLesson.id;
                            const done = completedIds.includes(lesson.id);

                            return (
                              <li key={lesson.id}>
                                <button
                                  type="button"
                                  aria-current={active ? "step" : undefined}
                                  onClick={() => setActiveLessonId(lesson.id)}
                                  className={`studio-interactive flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left cursor-pointer ${
                                    active
                                      ? "active-selection-mark border-l-[3px] border-[#D9381E] bg-[#F1F3F6] text-[#111827]"
                                      : "text-[#374151] hover:bg-[#F6F7F9] hover:text-[#111827]"
                                  }`}
                                >
                                  <span
                                    className={`font-mono-code text-xs shrink-0 ${
                                      active
                                        ? "font-bold text-[#D9381E]"
                                        : "font-medium text-[#525E6E]"
                                    }`}
                                  >
                                    {lesson.number}
                                  </span>
                                  <span
                                    className={`flex-1 text-[0.875rem] leading-snug ${
                                      active ? "font-semibold" : "font-medium"
                                    }`}
                                  >
                                    {lesson.title}
                                  </span>
                                  {done && (
                                    <span
                                      aria-label="Completed"
                                      className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#DCFCE7] text-[#15803D]"
                                    >
                                      <CheckIcon className="w-3 h-3" />
                                    </span>
                                  )}
                                </button>
                              </li>
                            );
                          })}
                        </ul>
                      </div>
                    ))
                  )}
                </div>
              </nav>
            </aside>

            {/* Calm Single-Column Lesson Sheet */}
            <article
              key={activeLesson.id}
              aria-labelledby="lesson-hero-heading"
              className="min-w-0 flex-1 max-w-[780px] animate-enter"
            >
              <div className="rounded-2xl border border-[#E5E7EB] bg-white p-6 sm:p-9 space-y-8">
                {/* 0. Lesson Header */}
                <header className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="text-xs font-semibold text-[#D9381E]">
                      {activePhase.label} · {activePhase.title} · ~{activeLesson.duration}
                    </span>

                    <button
                      type="button"
                      aria-pressed={isCompleted}
                      onClick={() => toggleCompleted(activeLesson.id)}
                      className={`studio-interactive inline-flex min-h-10 items-center gap-2 rounded-xl border px-4 py-2 text-xs font-semibold cursor-pointer ${
                        isCompleted
                          ? "border-[#16A34A] bg-[#F0FDF4] text-[#15803D] hover:bg-[#DCFCE7]"
                          : "border-[#D9381E] bg-[#D9381E] text-white hover:bg-[#B82D17]"
                      }`}
                    >
                      <CheckIcon className="w-4 h-4" />
                      <span>{isCompleted ? "Completed" : "Mark Complete"}</span>
                    </button>
                  </div>

                  <div>
                    <h2
                      id="lesson-hero-heading"
                      className="lesson-hero-title font-bold text-[#111827]"
                    >
                      {activeLesson.number}. {activeLesson.title}
                    </h2>
                    <p className="mt-2 text-base font-medium text-[#374151]">
                      <FormattedText text={activeLesson.subtitle} />
                    </p>
                    <p className="prose-measure mt-3 text-[0.9375rem] leading-[1.7] text-[#4B5563]">
                      <FormattedText text={activeLesson.summary} />
                    </p>
                  </div>
                </header>

                {/* 1. How It Works */}
                <section className="border-t border-[#E5E7EB] pt-7">
                  <span className="text-xs font-semibold text-[#0369A1]">1 · How It Works</span>
                  <h3 className="lesson-section-heading mt-1.5 font-bold text-[#111827]">
                    {activeLesson.mentalModel.heading}
                  </h3>
                  <ul className="mt-4 space-y-3.5">
                    {activeLesson.mentalModel.points.map((point, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-3 text-[0.9375rem] leading-[1.7] text-[#374151]"
                      >
                        <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#EFF6FF] font-mono-code text-xs font-bold text-[#0369A1]">
                          {idx + 1}
                        </span>
                        <span className="prose-measure">
                          <FormattedText text={point} />
                        </span>
                      </li>
                    ))}
                  </ul>
                </section>

                {/* 2. Commands */}
                <section className="border-t border-[#E5E7EB] pt-7">
                  <span className="text-xs font-semibold text-[#D9381E]">
                    2 · Essential Commands
                  </span>
                  <h3 className="lesson-section-heading mt-1.5 font-bold text-[#111827]">
                    Commands to Know &amp; Copy
                  </h3>
                  <div className="mt-4 divide-y divide-[#E5E7EB]">
                    {activeLesson.commands.map((cmdItem) => (
                      <CommandRow key={cmdItem.cmd} item={cmdItem} />
                    ))}
                  </div>
                </section>

                {/* 3. Try It Yourself */}
                <section className="rounded-2xl bg-[#F6F7F9] p-6">
                  <span className="text-xs font-semibold text-[#15803D]">
                    3 · Practice in This Repo
                  </span>
                  <h3 className="lesson-section-heading mt-1.5 font-bold text-[#111827]">
                    <FormattedText text={activeLesson.lab.title} />
                  </h3>
                  <ol className="mt-4 space-y-3">
                    {activeLesson.lab.steps.map((step, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-3 text-[0.9375rem] leading-[1.65] text-[#374151]"
                      >
                        <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#DCFCE7] font-mono-code text-xs font-bold text-[#15803D]">
                          {i + 1}
                        </span>
                        <span className="prose-measure">
                          <FormattedText text={step} />
                        </span>
                      </li>
                    ))}
                  </ol>
                </section>

                {/* 4. Watch Out For */}
                <section className="border-t border-[#E5E7EB] pt-7">
                  <span className="text-xs font-semibold text-[#B45309]">4 · Watch Out For</span>
                  <h3 className="lesson-section-heading mt-1.5 font-bold text-[#111827]">
                    Common Beginner Mistakes
                  </h3>
                  <ul className="mt-4 space-y-3">
                    {activeLesson.pitfalls.map((pitfall, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-3 text-[0.9375rem] leading-[1.65] text-[#374151]"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-[#D97706]"
                        />
                        <span className="prose-measure">
                          <FormattedText text={pitfall} />
                        </span>
                      </li>
                    ))}
                  </ul>
                </section>

                {/* 5. Quick Check & Notes */}
                <section className="border-t border-[#E5E7EB] pt-7 space-y-6">
                  <div>
                    <span className="text-xs font-semibold text-[#525E6E]">5 · Quick Check</span>
                    <p className="mt-1.5 text-[0.9375rem] font-semibold text-[#111827] leading-relaxed">
                      <FormattedText text={activeLesson.checkQuestion} />
                    </p>
                    <button
                      type="button"
                      aria-expanded={Boolean(revealedCheck[activeLesson.id])}
                      onClick={() =>
                        setRevealedCheck((prev) => ({
                          ...prev,
                          [activeLesson.id]: !prev[activeLesson.id],
                        }))
                      }
                      className="studio-interactive mt-3 min-h-9 rounded-xl border border-[#94A3B8] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#111827] hover:bg-[#F1F3F6] cursor-pointer"
                    >
                      {revealedCheck[activeLesson.id] ? "Hide Answer" : "Show Answer"}
                    </button>
                    {revealedCheck[activeLesson.id] && (
                      <div className="mt-3 rounded-xl bg-[#F0FDF4] p-4 text-[0.9375rem] leading-relaxed text-[#14532D]">
                        <FormattedText text={activeLesson.checkAnswer} />
                      </div>
                    )}
                  </div>

                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <label
                        htmlFor={notesInputId}
                        className="text-xs font-semibold text-[#374151]"
                      >
                        Your Notes for Lesson {activeLesson.number}
                      </label>
                      <span className="text-xs text-[#525E6E]">Saved automatically</span>
                    </div>
                    <textarea
                      id={notesInputId}
                      rows={3}
                      value={notesByLesson[activeLesson.id] ?? ""}
                      onChange={(e) => updateLessonNote(activeLesson.id, e.target.value)}
                      placeholder="Write CodeWithHarry video timestamps or personal reminders..."
                      className="mt-2 w-full resize-y rounded-xl border border-[#94A3B8] bg-[#F6F7F9] p-3 text-sm text-[#111827] placeholder:text-[#525E6E]"
                    />
                  </div>
                </section>

                {/* Prev / Next Navigation */}
                <nav
                  aria-label="Lesson navigation"
                  className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E5E7EB] pt-6"
                >
                  <button
                    type="button"
                    disabled={!prevLesson}
                    onClick={() => prevLesson && setActiveLessonId(prevLesson.id)}
                    className="studio-interactive min-h-10 rounded-xl border border-[#CBD5E1] bg-white px-4 py-2 text-xs font-semibold text-[#111827] hover:bg-[#F6F7F9] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                  >
                    &larr;{" "}
                    {prevLesson ? `${prevLesson.number}. ${prevLesson.title}` : "First Lesson"}
                  </button>
                  <button
                    type="button"
                    disabled={!nextLesson}
                    onClick={() => nextLesson && setActiveLessonId(nextLesson.id)}
                    className="studio-interactive min-h-10 rounded-xl bg-[#111827] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1F2937] disabled:bg-[#EFF2F6] disabled:text-[#6B7280] disabled:cursor-not-allowed cursor-pointer"
                  >
                    {nextLesson ? `Next: ${nextLesson.number}. ${nextLesson.title}` : "All Done"}{" "}
                    &rarr;
                  </button>
                </nav>
              </div>
            </article>
          </div>
        )}
      </main>
    </div>
  );
}
