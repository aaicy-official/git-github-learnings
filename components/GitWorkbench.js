"use client";

import { useMemo, useState, useSyncExternalStore } from "react";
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

const PHASE_STYLES = {
  ember: {
    badge: "border-[#F05032]/40 bg-[#F05032]/12 text-[#FF856D]",
    dot: "bg-[#F05032]",
    ring: "ring-[#F05032]/35",
  },
  emerald: {
    badge: "border-[#22C55E]/40 bg-[#22C55E]/12 text-[#6EE7A0]",
    dot: "bg-[#22C55E]",
    ring: "ring-[#22C55E]/35",
  },
  amber: {
    badge: "border-[#F59E0B]/40 bg-[#F59E0B]/12 text-[#FCD34D]",
    dot: "bg-[#F59E0B]",
    ring: "ring-[#F59E0B]/35",
  },
  sky: {
    badge: "border-[#38BDF8]/40 bg-[#38BDF8]/12 text-[#7DD3FC]",
    dot: "bg-[#38BDF8]",
    ring: "ring-[#38BDF8]/35",
  },
};

function BranchIcon({ className = "w-4 h-4" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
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
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="9" y="9" width="13" height="13" rx="2" />
      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
    </svg>
  );
}

function CheckIcon({ className = "w-4 h-4" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3">
      <path d="M20 6 9 17l-5-5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function TerminalIcon({ className = "w-4 h-4" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <polyline points="4 17 10 11 4 5" strokeLinecap="round" strokeLinejoin="round" />
      <line x1="12" y1="19" x2="20" y2="19" strokeLinecap="round" />
    </svg>
  );
}

function SearchIcon({ className = "w-4 h-4" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" strokeLinecap="round" />
    </svg>
  );
}

function AlertIcon({ className = "w-4 h-4" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0Z" />
      <line x1="12" y1="9" x2="12" y2="13" strokeLinecap="round" />
      <line x1="12" y1="17" x2="12.01" y2="17" strokeLinecap="round" />
    </svg>
  );
}

function CommandCard({ item }) {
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
    <div className="group rounded-xl border border-[#212834] bg-[#0D1117] p-4 transition-colors hover:border-[#344054]">
      <div className="flex items-start justify-between gap-3">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-[#98A4B5]">
            {item.label}
          </span>
          <p className="mt-1 text-sm text-[#98A4B5] leading-relaxed">{item.detail}</p>
        </div>
        <button
          type="button"
          onClick={handleCopy}
          aria-label={`Copy command ${item.cmd}`}
          className={`shrink-0 inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-all cursor-pointer ${
            copied
              ? "border-[#22C55E]/50 bg-[#22C55E]/15 text-[#6EE7A0]"
              : "border-[#283140] bg-[#141922] text-[#CBD5E1] hover:border-[#F05032]/50 hover:text-white"
          }`}
        >
          {copied ? <CheckIcon className="w-3.5 h-3.5" /> : <CopyIcon className="w-3.5 h-3.5" />}
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
      <div className="mt-3 flex items-center gap-2.5 overflow-x-auto rounded-lg border border-[#1B222D] bg-[#080A0E] px-3.5 py-2.5 font-mono-code text-xs sm:text-[13px]">
        <span className="select-none text-[#F05032] font-bold">$</span>
        <code className="text-[#E6EDF3] whitespace-nowrap">{item.cmd}</code>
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
  { hash: "f6e732c", message: "Initial commit from Create Next App", files: ["package.json", "app/page.js"] },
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
  const [files, setFiles] = useState(INITIAL_SANDBOX_FILES);
  const [commits, setCommits] = useState(INITIAL_COMMITS);
  const [pushedCount, setPushedCount] = useState(1);
  const [commitMsg, setCommitMsg] = useState("feat: update hero greeting for Ahmed");
  const [terminalLog, setTerminalLog] = useState([
    "Initialized git-github-learnings simulator on branch master",
  ]);

  const modifiedFiles = files.filter((f) => f.status === "modified");
  const stagedFiles = files.filter((f) => f.status === "staged");
  const unpushedCommits = commits.length - pushedCount;

  function appendLog(line) {
    setTerminalLog((prev) => [line, ...prev].slice(0, 6));
  }

  function modifyFile(fileName) {
    setFiles((prev) =>
      prev.map((f) => (f.name === fileName ? { ...f, status: "modified" } : f))
    );
    appendLog(`Edited ${fileName} in Working Directory -> git status shows modified (red)`);
  }

  function stageFile(fileName) {
    setFiles((prev) =>
      prev.map((f) => (f.name === fileName ? { ...f, status: "staged" } : f))
    );
    appendLog(`$ git add ${fileName} -> moved to Staging Area (green)`);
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
    appendLog(`$ git commit -m "${msg}" -> created [${hash}]`);
  }

  function pushToOrigin() {
    if (unpushedCommits <= 0) return;
    setPushedCount(commits.length);
    appendLog(`$ git push origin master -> synced ${unpushedCommits} commit(s) to GitHub`);
  }

  function resetSimulator() {
    setFiles(INITIAL_SANDBOX_FILES);
    setCommits(INITIAL_COMMITS);
    setPushedCount(1);
    setCommitMsg("feat: update hero greeting for Ahmed");
    setTerminalLog(["Simulator reset to clean working tree (1 initial commit)."]);
  }

  return (
    <div className="space-y-6 animate-enter">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#212834] bg-[#10141A] p-5">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-[#F05032]/35 bg-[#F05032]/10 px-3 py-1 text-xs font-medium text-[#FF856D]">
            Interactive Mental Model
          </span>
          <h2 className="mt-2 font-display text-2xl font-bold text-white">
            Watch How Files Travel Through Git
          </h2>
          <p className="mt-1 text-sm text-[#98A4B5]">
            Click edits, <code className="font-mono-code text-[#E6EDF3]">git add</code>,{" "}
            <code className="font-mono-code text-[#E6EDF3]">git commit</code>, and{" "}
            <code className="font-mono-code text-[#E6EDF3]">git push</code> to see how the 4 areas stay in sync.
          </p>
        </div>
        <button
          type="button"
          onClick={resetSimulator}
          className="rounded-xl border border-[#283140] bg-[#161B23] px-4 py-2 text-xs font-semibold text-[#CBD5E1] transition-colors hover:border-[#F05032]/50 hover:text-white cursor-pointer"
        >
          Reset Simulator
        </button>
      </div>

      {/* 4-column pipeline */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-4">
        {/* 1. Working Directory */}
        <div className="rounded-2xl border border-[#212834] bg-[#10141A] p-4 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-[#F59E0B]">
                1. Working Directory
              </span>
              <span className="rounded-md bg-[#161B23] px-2 py-0.5 font-mono-code text-[11px] text-[#98A4B5]">
                {modifiedFiles.length} modified
              </span>
            </div>
            <p className="mt-1.5 text-xs text-[#98A4B5]">
              Click any file below to simulate editing it in VS Code.
            </p>
            <div className="mt-4 space-y-2">
              {files.map((file) => (
                <div
                  key={file.name}
                  className="flex items-center justify-between rounded-xl border border-[#1E2531] bg-[#0B0E13] px-3 py-2.5"
                >
                  <div className="min-w-0">
                    <div className="truncate font-mono-code text-xs text-[#E6EDF3]">
                      {file.name}
                    </div>
                    <div className="mt-0.5 text-[11px]">
                      {file.status === "clean" && (
                        <span className="text-[#657082]">clean (unchanged)</span>
                      )}
                      {file.status === "modified" && (
                        <span className="text-[#F59E0B]">modified (unstaged)</span>
                      )}
                      {file.status === "staged" && (
                        <span className="text-[#22C55E]">staged for commit</span>
                      )}
                    </div>
                  </div>
                  {file.status === "clean" ? (
                    <button
                      type="button"
                      onClick={() => modifyFile(file.name)}
                      className="shrink-0 rounded-lg border border-[#2A3342] bg-[#161B23] px-2.5 py-1 text-[11px] font-medium text-[#E6EDF3] hover:border-[#F59E0B]/60 cursor-pointer"
                    >
                      Edit
                    </button>
                  ) : file.status === "modified" ? (
                    <button
                      type="button"
                      onClick={() => stageFile(file.name)}
                      className="shrink-0 rounded-lg border border-[#22C55E]/40 bg-[#22C55E]/15 px-2.5 py-1 text-[11px] font-medium text-[#6EE7A0] hover:bg-[#22C55E]/25 cursor-pointer"
                    >
                      git add
                    </button>
                  ) : (
                    <span className="text-[11px] font-mono-code text-[#22C55E]">staged ✓</span>
                  )}
                </div>
              ))}
            </div>
          </div>

          <button
            type="button"
            disabled={modifiedFiles.length === 0}
            onClick={stageAll}
            className="mt-4 w-full rounded-xl border border-[#22C55E]/40 bg-[#22C55E]/15 py-2 font-mono-code text-xs font-semibold text-[#6EE7A0] transition hover:bg-[#22C55E]/25 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
          >
            git add .
          </button>
        </div>

        {/* 2. Staging Area */}
        <div className="rounded-2xl border border-[#212834] bg-[#10141A] p-4 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-[#22C55E]">
                2. Staging Area
              </span>
              <span className="rounded-md bg-[#161B23] px-2 py-0.5 font-mono-code text-[11px] text-[#98A4B5]">
                {stagedFiles.length} ready
              </span>
            </div>
            <p className="mt-1.5 text-xs text-[#98A4B5]">
              Files waiting in the tray for your next commit snapshot.
            </p>
            <div className="mt-4 space-y-2">
              {stagedFiles.length === 0 ? (
                <div className="rounded-xl border border-dashed border-[#262F3D] p-5 text-center text-xs text-[#657082]">
                  Staging tray is empty. Run <code className="font-mono-code text-[#98A4B5]">git add</code> on a modified file.
                </div>
              ) : (
                stagedFiles.map((file) => (
                  <div
                    key={file.name}
                    className="flex items-center justify-between rounded-xl border border-[#22C55E]/35 bg-[#22C55E]/8 px-3 py-2.5"
                  >
                    <span className="font-mono-code text-xs text-[#6EE7A0]">{file.name}</span>
                    <button
                      type="button"
                      onClick={() => unstageFile(file.name)}
                      className="rounded-lg border border-[#2E3848] bg-[#141922] px-2 py-1 text-[11px] text-[#CBD5E1] hover:text-white cursor-pointer"
                    >
                      Unstage
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>

          <div className="mt-4 space-y-2">
            <input
              type="text"
              value={commitMsg}
              onChange={(e) => setCommitMsg(e.target.value)}
              placeholder="Commit message..."
              className="w-full rounded-xl border border-[#252D3B] bg-[#080A0E] px-3 py-2 font-mono-code text-xs text-[#E6EDF3] outline-none focus:border-[#F05032]"
            />
            <button
              type="button"
              disabled={stagedFiles.length === 0}
              onClick={commitStaged}
              className="w-full rounded-xl bg-[#F05032] py-2 font-mono-code text-xs font-semibold text-white transition hover:bg-[#FF6447] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
            >
              git commit -m &quot;...&quot;
            </button>
          </div>
        </div>

        {/* 3. Local Repository (.git) */}
        <div className="rounded-2xl border border-[#212834] bg-[#10141A] p-4 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-[#FF856D]">
                3. Local Repo (.git)
              </span>
              <span className="rounded-md bg-[#161B23] px-2 py-0.5 font-mono-code text-[11px] text-[#98A4B5]">
                {commits.length} commits
              </span>
            </div>
            <p className="mt-1.5 text-xs text-[#98A4B5]">
              Immutable commit history on <code className="font-mono-code text-[#E6EDF3]">master</code>.
            </p>
            <div className="mt-4 max-h-60 space-y-2 overflow-y-auto pr-1">
              {commits.map((c, idx) => (
                <div
                  key={c.hash}
                  className="rounded-xl border border-[#222936] bg-[#0B0E13] p-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono-code text-[11px] font-semibold text-[#FF856D]">
                      {c.hash}
                    </span>
                    {idx === 0 && (
                      <span className="rounded bg-[#F05032]/20 px-1.5 py-0.5 font-mono-code text-[10px] text-[#FF856D]">
                        HEAD
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-xs font-medium text-[#E6EDF3]">{c.message}</p>
                </div>
              ))}
            </div>
          </div>

          <button
            type="button"
            disabled={unpushedCommits <= 0}
            onClick={pushToOrigin}
            className="mt-4 w-full rounded-xl border border-[#38BDF8]/40 bg-[#38BDF8]/15 py-2 font-mono-code text-xs font-semibold text-[#7DD3FC] transition hover:bg-[#38BDF8]/25 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
          >
            {unpushedCommits > 0
              ? `git push origin master (${unpushedCommits} ahead)`
              : "Up to date with origin"}
          </button>
        </div>

        {/* 4. GitHub Remote */}
        <div className="rounded-2xl border border-[#212834] bg-[#10141A] p-4 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-[#38BDF8]">
                4. GitHub (origin)
              </span>
              <span className="rounded-md bg-[#161B23] px-2 py-0.5 font-mono-code text-[11px] text-[#7DD3FC]">
                {pushedCount} synced
              </span>
            </div>
            <p className="mt-1.5 text-xs text-[#98A4B5]">
              Remote commits visible on github.com after <code className="font-mono-code text-[#E6EDF3]">git push</code>.
            </p>
            <div className="mt-4 max-h-60 space-y-2 overflow-y-auto pr-1">
              {commits.slice(commits.length - pushedCount).map((c) => (
                <div
                  key={`remote-${c.hash}`}
                  className="rounded-xl border border-[#38BDF8]/25 bg-[#0B1219] p-3"
                >
                  <span className="font-mono-code text-[11px] text-[#7DD3FC]">{c.hash}</span>
                  <p className="mt-1 text-xs text-[#E6EDF3]">{c.message}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-4 rounded-xl border border-[#1E2531] bg-[#090C11] p-3 text-[11px] text-[#98A4B5]">
            {unpushedCommits > 0 ? (
              <span className="text-[#FCD34D]">
                Local is ahead of GitHub by {unpushedCommits} commit(s).
              </span>
            ) : (
              <span className="text-[#6EE7A0]">Local &amp; GitHub are in sync ✓</span>
            )}
          </div>
        </div>
      </div>

      {/* Simulated Terminal Activity */}
      <div className="rounded-2xl border border-[#212834] bg-[#080A0E] p-4">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#98A4B5]">
          <TerminalIcon className="w-4 h-4 text-[#F05032]" />
          Live Command Output Log
        </div>
        <div className="mt-3 space-y-1.5 font-mono-code text-xs">
          {terminalLog.map((entry, idx) => (
            <div
              key={`${idx}-${entry}`}
              className={idx === 0 ? "text-[#E6EDF3]" : "text-[#657082]"}
            >
              {entry}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function GitWorkbench() {
  const [activeLessonId, setActiveLessonId] = useState(LESSONS[0].id);
  const [phaseFilter, setPhaseFilter] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeView, setActiveView] = useState("curriculum");
  const [revealedCheck, setRevealedCheck] = useState({});

  const completedIds = useStoredJson(STORAGE_COMPLETED_KEY, "[]");
  const notesByLesson = useStoredJson(STORAGE_NOTES_KEY, "{}");

  const filteredLessons = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return LESSONS.filter((lesson) => {
      const matchesPhase = phaseFilter === "all" || lesson.phaseId === phaseFilter;
      if (!matchesPhase) return false;
      if (!q) return true;
      const commandText = lesson.commands.map((c) => `${c.cmd} ${c.label}`).join(" ");
      return (
        lesson.title.toLowerCase().includes(q) ||
        lesson.subtitle.toLowerCase().includes(q) ||
        lesson.summary.toLowerCase().includes(q) ||
        commandText.toLowerCase().includes(q)
      );
    });
  }, [phaseFilter, searchQuery]);

  const activeLesson =
    LESSONS.find((l) => l.id === activeLessonId) ?? filteredLessons[0] ?? LESSONS[0];
  const activePhase = PHASES.find((p) => p.id === activeLesson.phaseId) ?? PHASES[0];
  const activePhaseStyle = PHASE_STYLES[activePhase.accent];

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

  return (
    <div className="min-h-screen bg-workbench-grid text-[#EDF2F7]">
      {/* Top Studio Header */}
      <header className="sticky top-0 z-30 border-b border-[#212834] bg-[#090B0E]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1400px] flex-wrap items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#F05032]/40 bg-[#F05032]/15 text-[#FF6E52] shadow-[0_0_24px_rgba(240,80,50,0.2)]">
              <BranchIcon className="w-5 h-5" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="font-display text-lg font-bold tracking-tight text-white sm:text-xl">
                  Git &amp; GitHub Studio
                </h1>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#273040] bg-[#131820] px-2.5 py-0.5 font-mono-code text-[11px] text-[#CBD5E1]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#22C55E]" />
                  HEAD -&gt; master
                </span>
              </div>
              <p className="text-xs text-[#98A4B5]">
                Ahmed&apos;s structured CodeWithHarry companion ·{" "}
                <span className="font-mono-code text-[#CBD5E1]">git-github-learnings</span>
              </p>
            </div>
          </div>

          {/* Right Controls: Progress + Mode Switch */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="hidden sm:flex items-center gap-3 rounded-xl border border-[#212834] bg-[#10141A] px-3.5 py-2">
              <div className="text-right">
                <div className="text-[11px] font-medium text-[#98A4B5]">Course Mastery</div>
                <div className="font-mono-code text-xs font-semibold text-white">
                  {completedCount}/{LESSONS.length} lessons ({progressPct}%)
                </div>
              </div>
              <div className="h-2 w-24 overflow-hidden rounded-full bg-[#1C232E]">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#F05032] to-[#22C55E] transition-all duration-300"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
            </div>

            <div className="inline-flex rounded-xl border border-[#212834] bg-[#10141A] p-1">
              <button
                type="button"
                onClick={() => setActiveView("curriculum")}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
                  activeView === "curriculum"
                    ? "bg-[#F05032] text-white shadow-sm"
                    : "text-[#98A4B5] hover:text-white"
                }`}
              >
                Lesson Studio
              </button>
              <button
                type="button"
                onClick={() => setActiveView("simulator")}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
                  activeView === "simulator"
                    ? "bg-[#F05032] text-white shadow-sm"
                    : "text-[#98A4B5] hover:text-white"
                }`}
              >
                3-Stage Simulator
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-[1400px] px-4 py-6 sm:px-6 lg:px-8">
        {activeView === "simulator" ? (
          <GitLifecycleSimulator />
        ) : (
          <div className="space-y-6">
            {/* Phase Filter & Search Strip */}
            <section className="flex flex-col gap-3 rounded-2xl border border-[#212834] bg-[#10141A]/90 p-4 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setPhaseFilter("all")}
                  className={`rounded-xl border px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
                    phaseFilter === "all"
                      ? "border-[#F05032]/50 bg-[#F05032]/15 text-white"
                      : "border-[#232B38] bg-[#141922] text-[#98A4B5] hover:text-white"
                  }`}
                >
                  All Phases ({LESSONS.length})
                </button>
                {PHASES.map((phase) => {
                  const selected = phaseFilter === phase.id;
                  const style = PHASE_STYLES[phase.accent];
                  return (
                    <button
                      key={phase.id}
                      type="button"
                      onClick={() => setPhaseFilter(phase.id)}
                      className={`inline-flex items-center gap-2 rounded-xl border px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
                        selected
                          ? style.badge
                          : "border-[#232B38] bg-[#141922] text-[#98A4B5] hover:text-white"
                      }`}
                    >
                      <span className={`h-1.5 w-1.5 rounded-full ${style.dot}`} />
                      {phase.label}: {phase.title}
                    </button>
                  );
                })}
              </div>

              <div className="relative w-full lg:w-72">
                <SearchIcon className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#657082]" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search commands (e.g. merge, stash)..."
                  className="w-full rounded-xl border border-[#232B38] bg-[#0B0E13] py-2 pl-9 pr-3 text-xs text-[#EDF2F7] placeholder:text-[#657082] outline-none transition focus:border-[#F05032]"
                />
              </div>
            </section>

            {/* Asymmetric Two-Pane Lesson Workbench */}
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
              {/* Left Rail: Commit-Graph Lesson Navigator */}
              <aside className="lg:col-span-4 xl:col-span-4 rounded-2xl border border-[#212834] bg-[#10141A]/95 p-4 lg:sticky lg:top-24">
                <div className="flex items-center justify-between border-b border-[#1E2531] pb-3">
                  <div>
                    <h2 className="font-display text-sm font-bold uppercase tracking-wider text-white">
                      Curriculum Graph
                    </h2>
                    <p className="text-xs text-[#98A4B5]">
                      Select any commit node to study that lesson
                    </p>
                  </div>
                  <span className="rounded-lg border border-[#232B38] bg-[#161B23] px-2 py-1 font-mono-code text-[11px] text-[#98A4B5]">
                    {filteredLessons.length} shown
                  </span>
                </div>

                <div className="mt-4 max-h-[65vh] space-y-1.5 overflow-y-auto pr-1">
                  {filteredLessons.length === 0 ? (
                    <div className="rounded-xl border border-dashed border-[#273040] p-6 text-center text-xs text-[#98A4B5]">
                      No lessons match &ldquo;{searchQuery}&rdquo;. Try another keyword.
                    </div>
                  ) : (
                    filteredLessons.map((lesson, idx) => {
                      const active = lesson.id === activeLesson.id;
                      const done = completedIds.includes(lesson.id);
                      const lessonPhase = PHASES.find((p) => p.id === lesson.phaseId);
                      const isLast = idx === filteredLessons.length - 1;

                      return (
                        <button
                          key={lesson.id}
                          type="button"
                          onClick={() => setActiveLessonId(lesson.id)}
                          className={`relative flex w-full items-start gap-3.5 rounded-xl border p-3 text-left transition-all cursor-pointer ${
                            active
                              ? "border-[#F05032]/60 bg-[#171C26] shadow-[0_0_25px_rgba(240,80,50,0.08)]"
                              : "border-transparent bg-transparent hover:border-[#242C3A] hover:bg-[#141922]"
                          }`}
                        >
                          {/* Vertical commit rail */}
                          <div className="relative flex flex-col items-center pt-1">
                            <span
                              className={`z-10 flex h-5 w-5 items-center justify-center rounded-full border transition ${
                                done
                                  ? "border-[#22C55E] bg-[#22C55E]/20 text-[#6EE7A0]"
                                  : active
                                    ? "border-[#F05032] bg-[#F05032]/25 text-[#FF856D] ring-4 ring-[#F05032]/20"
                                    : "border-[#364154] bg-[#0B0E13] text-[#657082]"
                              }`}
                            >
                              {done ? (
                                <CheckIcon className="w-3 h-3" />
                              ) : (
                                <span
                                  className={`h-1.5 w-1.5 rounded-full ${
                                    active ? "bg-[#F05032]" : "bg-[#526075]"
                                  }`}
                                />
                              )}
                            </span>
                            {!isLast && (
                              <span className="mt-1 h-9 w-[2px] rounded-full bg-[#222936]" />
                            )}
                          </div>

                          <div className="min-w-0 flex-1">
                            <div className="flex items-center justify-between gap-2">
                              <span className="font-mono-code text-[11px] text-[#98A4B5]">
                                {lesson.number} · {lesson.hash}
                              </span>
                              <span className="text-[11px] text-[#657082]">{lesson.duration}</span>
                            </div>
                            <div
                              className={`mt-0.5 text-sm font-semibold leading-snug ${
                                active ? "text-white" : "text-[#CBD5E1]"
                              }`}
                            >
                              {lesson.title}
                            </div>
                            <div className="mt-1 text-[11px] text-[#657082]">
                              {lessonPhase?.label} · {lessonPhase?.title}
                            </div>
                          </div>
                        </button>
                      );
                    })
                  )}
                </div>
              </aside>

              {/* Right Main Pane: Detailed Structured Lesson Studio */}
              <section
                key={activeLesson.id}
                className="lg:col-span-8 xl:col-span-8 space-y-5 animate-enter"
              >
                {/* Lesson Hero Card */}
                <div className="rounded-2xl border border-[#252E3D] bg-gradient-to-br from-[#121720] via-[#10141A] to-[#0D1016] p-6 sm:p-7">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold ${activePhaseStyle.badge}`}
                      >
                        {activePhase.label} · {activePhase.title}
                      </span>
                      <span className="rounded-full border border-[#262F3E] bg-[#0B0E13] px-3 py-1 font-mono-code text-xs text-[#98A4B5]">
                        commit {activeLesson.hash}
                      </span>
                      <span className="rounded-full border border-[#262F3E] bg-[#0B0E13] px-3 py-1 text-xs text-[#98A4B5]">
                        ~{activeLesson.duration}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => toggleCompleted(activeLesson.id)}
                      className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2 text-xs font-semibold transition cursor-pointer ${
                        isCompleted
                          ? "border-[#22C55E]/50 bg-[#22C55E]/15 text-[#6EE7A0] hover:bg-[#22C55E]/25"
                          : "border-[#F05032]/50 bg-[#F05032] text-white hover:bg-[#FF6447]"
                      }`}
                    >
                      <CheckIcon className="w-4 h-4" />
                      {isCompleted ? "Lesson Completed" : "Mark as Completed"}
                    </button>
                  </div>

                  <h2 className="mt-4 font-display text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                    Lesson {activeLesson.number}: {activeLesson.title}
                  </h2>
                  <p className="mt-1.5 text-sm font-medium text-[#FF856D]">
                    {activeLesson.subtitle}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#B6C2D2] sm:text-[15px]">
                    {activeLesson.summary}
                  </p>
                </div>

                {/* Section 1: Mental Model */}
                <div className="rounded-2xl border border-[#212834] bg-[#10141A] p-6">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#38BDF8]">
                    <span className="h-2 w-2 rounded-full bg-[#38BDF8]" />
                    01 · Mental Model
                  </div>
                  <h3 className="mt-2 font-display text-lg font-bold text-white">
                    {activeLesson.mentalModel.heading}
                  </h3>
                  <ul className="mt-4 space-y-3">
                    {activeLesson.mentalModel.points.map((point, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-3 rounded-xl border border-[#1C222D] bg-[#0B0E13] p-3.5 text-sm leading-relaxed text-[#CBD5E1]"
                      >
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-[#38BDF8]/15 font-mono-code text-[11px] font-bold text-[#7DD3FC]">
                          {idx + 1}
                        </span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Section 2: Essential Commands */}
                <div className="rounded-2xl border border-[#212834] bg-[#10141A] p-6">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#FF856D]">
                      <TerminalIcon className="w-4 h-4 text-[#F05032]" />
                      02 · Essential Commands
                    </div>
                    <span className="text-xs text-[#657082]">Click Copy to paste in PowerShell</span>
                  </div>
                  <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
                    {activeLesson.commands.map((cmdItem) => (
                      <CommandCard key={cmdItem.cmd} item={cmdItem} />
                    ))}
                  </div>
                </div>

                {/* Section 3 & 4: Practice Lab + Pitfalls */}
                <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
                  {/* Hands-On Practice Lab */}
                  <div className="rounded-2xl border border-[#22C55E]/25 bg-[#0D1512] p-6">
                    <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#6EE7A0]">
                      <span className="h-2 w-2 rounded-full bg-[#22C55E]" />
                      03 · Practice Lab in This Repo
                    </div>
                    <h3 className="mt-2 font-display text-lg font-bold text-white">
                      {activeLesson.lab.title}
                    </h3>
                    <ol className="mt-4 space-y-2.5">
                      {activeLesson.lab.steps.map((step, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-3 text-sm leading-relaxed text-[#CBD5E1]"
                        >
                          <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-[#22C55E]/40 bg-[#22C55E]/15 font-mono-code text-[11px] font-semibold text-[#6EE7A0]">
                            {i + 1}
                          </span>
                          <span>{step}</span>
                        </li>
                      ))}
                    </ol>
                  </div>

                  {/* Common Pitfalls */}
                  <div className="rounded-2xl border border-[#F59E0B]/25 bg-[#15120B] p-6">
                    <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#FCD34D]">
                      <AlertIcon className="w-4 h-4 text-[#F59E0B]" />
                      04 · Watch-Outs &amp; Common Traps
                    </div>
                    <ul className="mt-4 space-y-3">
                      {activeLesson.pitfalls.map((pitfall, i) => (
                        <li
                          key={i}
                          className="rounded-xl border border-[#F59E0B]/20 bg-[#0F0D08] p-3.5 text-sm leading-relaxed text-[#E2D9C5]"
                        >
                          {pitfall}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Section 5: Self-Check & Personal Video Notes */}
                <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
                  <div className="rounded-2xl border border-[#212834] bg-[#10141A] p-6">
                    <div className="text-xs font-bold uppercase tracking-wider text-[#98A4B5]">
                      05 · Quick Self-Check
                    </div>
                    <p className="mt-2.5 text-sm font-semibold text-white">
                      {activeLesson.checkQuestion}
                    </p>
                    <button
                      type="button"
                      onClick={() =>
                        setRevealedCheck((prev) => ({
                          ...prev,
                          [activeLesson.id]: !prev[activeLesson.id],
                        }))
                      }
                      className="mt-4 rounded-xl border border-[#2B3547] bg-[#161B23] px-3.5 py-2 text-xs font-semibold text-[#CBD5E1] transition hover:border-[#F05032]/50 hover:text-white cursor-pointer"
                    >
                      {revealedCheck[activeLesson.id] ? "Hide Answer" : "Reveal Answer"}
                    </button>
                    {revealedCheck[activeLesson.id] && (
                      <div className="mt-3 rounded-xl border border-[#22C55E]/30 bg-[#22C55E]/10 p-3.5 text-sm text-[#A7F3D0]">
                        {activeLesson.checkAnswer}
                      </div>
                    )}
                  </div>

                  <div className="rounded-2xl border border-[#212834] bg-[#10141A] p-6">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold uppercase tracking-wider text-[#98A4B5]">
                        Ahmed&apos;s Lesson Notes
                      </span>
                      <span className="text-[11px] text-[#657082]">Auto-saved locally</span>
                    </div>
                    <textarea
                      rows={4}
                      value={notesByLesson[activeLesson.id] ?? ""}
                      onChange={(e) => updateLessonNote(activeLesson.id, e.target.value)}
                      placeholder="Jot down CodeWithHarry video timestamps, aha moments, or commands to remember..."
                      className="mt-3 w-full resize-y rounded-xl border border-[#222A38] bg-[#090B0E] p-3 text-sm text-[#EDF2F7] placeholder:text-[#657082] outline-none transition focus:border-[#F05032]"
                    />
                  </div>
                </div>

                {/* Previous / Next Footer */}
                <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#212834] bg-[#10141A] p-4">
                  <button
                    type="button"
                    disabled={!prevLesson}
                    onClick={() => prevLesson && setActiveLessonId(prevLesson.id)}
                    className="rounded-xl border border-[#252E3D] bg-[#141922] px-4 py-2.5 text-xs font-semibold text-[#CBD5E1] transition hover:border-[#39465C] hover:text-white disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                  >
                    &larr; {prevLesson ? `Lesson ${prevLesson.number}: ${prevLesson.title}` : "Start of Course"}
                  </button>
                  <button
                    type="button"
                    disabled={!nextLesson}
                    onClick={() => nextLesson && setActiveLessonId(nextLesson.id)}
                    className="rounded-xl border border-[#F05032]/50 bg-[#F05032]/15 px-4 py-2.5 text-xs font-semibold text-[#FF856D] transition hover:bg-[#F05032] hover:text-white disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                  >
                    {nextLesson ? `Lesson ${nextLesson.number}: ${nextLesson.title}` : "Course Complete"} &rarr;
                  </button>
                </div>
              </section>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
