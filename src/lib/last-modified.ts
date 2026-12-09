import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import path from "node:path";

const commitCache = new Map<string, Date | undefined>();
const shallowCache = new Map<string, ReadonlySet<string>>();

function git(cwd: string, args: string[]): string {
  return execFileSync("git", args, {
    cwd,
    encoding: "utf8",
    stdio: ["ignore", "pipe", "ignore"],
  }).trim();
}

// Vercel clones with --depth=10. The oldest commit has no parent, so git
// presents it as the last edit of every older file. Those SHAs are listed in
// .git/shallow and are not a real content date.
function shallowCommits(cwd: string): ReadonlySet<string> {
  const cached = shallowCache.get(cwd);
  if (cached) return cached;
  const shas = new Set<string>();
  try {
    const gitPath = git(cwd, ["rev-parse", "--git-path", "shallow"]);
    const abs = path.isAbsolute(gitPath) ? gitPath : path.join(cwd, gitPath);
    for (const line of readFileSync(abs, "utf8").split("\n")) {
      const sha = line.trim();
      if (sha) shas.add(sha);
    }
  } catch {
    // Full history, or git is unavailable. Nothing to reject.
  }
  shallowCache.set(cwd, shas);
  return shas;
}

function readCommit(cwd: string, args: string[]): Date | undefined {
  const key = `${cwd}\0${args.join("\0")}`;
  if (commitCache.has(key)) return commitCache.get(key);
  let date: Date | undefined;
  try {
    const [sha, iso] = git(cwd, ["log", "-1", "-s", "--format=%H%x09%aI", ...args]).split("\t");
    if (sha && iso && !shallowCommits(cwd).has(sha)) {
      const parsed = new Date(iso);
      if (!Number.isNaN(parsed.getTime())) date = parsed;
    }
  } catch {
    date = undefined;
  }
  commitCache.set(key, date);
  return date;
}

export function lastCommitDate(paths: readonly string[], cwd = process.cwd()): Date | undefined {
  if (paths.length === 0) return undefined;
  return readCommit(cwd, ["--", ...paths]);
}

export function lastCommitRange(range: string, cwd = process.cwd()): Date | undefined {
  return readCommit(cwd, ["-L", range]);
}

export function latestDate(dates: Array<Date | undefined>): Date | undefined {
  let best: Date | undefined;
  for (const date of dates) {
    if (!date || Number.isNaN(date.getTime())) continue;
    if (!best || date.getTime() > best.getTime()) best = date;
  }
  return best;
}
