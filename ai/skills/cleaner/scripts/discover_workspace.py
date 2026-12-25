#!/usr/bin/env python3
"""Discover whether Cleaner is operating on one repository, named repositories, or a workspace."""

from __future__ import annotations

import argparse
import json
import os
import re
import subprocess
from pathlib import Path


SKIP_DIRS = {
    ".angular",
    ".cache",
    ".git",
    ".gradle",
    ".next",
    ".nuxt",
    ".pnpm-store",
    ".pytest_cache",
    ".turbo",
    ".venv",
    "build",
    "coverage",
    "dist",
    "node_modules",
    "out",
    "target",
    "vendor",
}

MANIFESTS = (
    "package.json",
    "pnpm-workspace.yaml",
    "pyproject.toml",
    "requirements.txt",
    "Cargo.toml",
    "go.mod",
    "pom.xml",
    "build.gradle",
    "build.gradle.kts",
    "composer.json",
    "Gemfile",
    "Makefile",
    "nx.json",
    "turbo.json",
)

MEMORY_CANDIDATES = (
    "MEMORY.md",
    "PROJECT_MEMORY.md",
    "memory.md",
    ".codex/memory.md",
    ".agents/memory.md",
)

INSTRUCTION_FILES = (
    "AGENTS.md",
    "CLAUDE.md",
)

WORKSPACE_DOCS = (
    *INSTRUCTION_FILES,
    "PROJECTS.md",
    "README.md",
)


def run_git(path: Path, *args: str) -> str | None:
    try:
        result = subprocess.run(
            ["git", "-C", str(path), *args],
            check=False,
            capture_output=True,
            text=True,
            timeout=10,
        )
    except (OSError, subprocess.TimeoutExpired):
        return None
    if result.returncode != 0:
        return None
    return result.stdout.strip()


def containing_git_root(path: Path) -> Path | None:
    root = run_git(path, "rev-parse", "--show-toplevel")
    return Path(root).resolve() if root else None


def is_repository(path: Path) -> bool:
    return (path / ".git").exists()


def discover_nested_repositories(root: Path, max_depth: int) -> list[Path]:
    repositories: set[Path] = set()

    def ignore_error(_: OSError) -> None:
        return

    for current, dirs, files in os.walk(root, topdown=True, onerror=ignore_error):
        current_path = Path(current)
        try:
            depth = len(current_path.relative_to(root).parts)
        except ValueError:
            continue

        if ".git" in dirs or ".git" in files or (current_path == root and is_repository(root)):
            repositories.add(current_path.resolve())

        dirs[:] = [name for name in dirs if name not in SKIP_DIRS]
        if depth >= max_depth:
            dirs[:] = []

    return sorted(repositories, key=lambda item: str(item).lower())


def existing_relative_files(root: Path, candidates: tuple[str, ...]) -> list[str]:
    return [candidate for candidate in candidates if (root / candidate).is_file()]


def agent_memory_directories(root: Path) -> list[str]:
    """Return memory that an agent keeps for this directory outside the repository."""
    project_name = re.sub(r"[^A-Za-z0-9]", "-", str(root))
    configured = os.environ.get("CLAUDE_CONFIG_DIR")
    agent_home = Path(configured).expanduser() if configured else Path.home() / ".claude"
    memory = agent_home / "projects" / project_name / "memory"
    return [str(memory)] if memory.is_dir() else []


def is_linked_worktree(root: Path) -> bool:
    git_dir = run_git(root, "rev-parse", "--absolute-git-dir")
    common_dir = run_git(root, "rev-parse", "--path-format=absolute", "--git-common-dir")
    return bool(git_dir and common_dir) and Path(git_dir).resolve() != Path(common_dir).resolve()


def upstream_state(root: Path) -> dict[str, object] | None:
    """Compare with the last fetched upstream. This never contacts the remote."""
    upstream = run_git(root, "rev-parse", "--abbrev-ref", "@{upstream}")
    counts = run_git(root, "rev-list", "--left-right", "--count", "HEAD...@{upstream}")
    if not upstream or not counts:
        return None
    ahead, behind = (int(value) for value in counts.split())
    return {"name": upstream, "ahead": ahead, "behind_last_fetch": behind}


def repository_info(root: Path, scope_root: Path) -> dict[str, object]:
    status = run_git(root, "status", "--short")
    status_lines = status.splitlines() if status else []
    branch = run_git(root, "branch", "--show-current") or None
    try:
        relative = str(root.relative_to(scope_root)) or "."
    except ValueError:
        relative = str(root)

    return {
        "path": str(root),
        "relative_path": relative,
        "branch": branch,
        "upstream": upstream_state(root),
        "linked_worktree": is_linked_worktree(root),
        "dirty": bool(status_lines),
        "changed_entry_count": len(status_lines),
        "manifests": existing_relative_files(root, MANIFESTS),
        "instruction_files": existing_relative_files(root, INSTRUCTION_FILES),
        "memory_candidates": existing_relative_files(root, MEMORY_CANDIDATES),
        "agent_memory_directories": agent_memory_directories(root),
    }


def scope_of(start: Path, max_depth: int) -> tuple[str, Path, list[Path]]:
    containing_root = containing_git_root(start)

    if containing_root is not None and start != containing_root:
        mode = "single-repository"
        scope_root = containing_root
        repositories = [containing_root]
    else:
        scan_root = containing_root if containing_root is not None else start
        repositories = discover_nested_repositories(scan_root, max_depth)
        if not repositories and containing_root is not None:
            repositories = [containing_root]

        if len(repositories) > 1:
            mode = "multi-repository-workspace"
            scope_root = start
        elif len(repositories) == 1:
            mode = "single-repository"
            scope_root = repositories[0]
        else:
            mode = "single-directory"
            scope_root = start

    return mode, scope_root, repositories


def named_scope(starts: list[Path]) -> tuple[str, Path, list[Path]]:
    repositories: list[Path] = []
    for start in starts:
        root = containing_git_root(start)
        if root is None:
            raise ValueError(f"Not inside a Git repository: {start}")
        if root not in repositories:
            repositories.append(root)

    if len(repositories) == 1:
        return "single-repository", repositories[0], repositories
    return "named-repositories", Path(os.path.commonpath(repositories)), repositories


def discover(paths: list[Path], max_depth: int) -> dict[str, object]:
    starts = [path.expanduser().resolve() for path in paths]
    for start in starts:
        if not start.is_dir():
            raise ValueError(f"Start path is not a directory: {start}")

    if len(starts) == 1:
        mode, scope_root, repositories = scope_of(starts[0], max_depth)
    else:
        mode, scope_root, repositories = named_scope(starts)

    return {
        "invocation_paths": [str(start) for start in starts],
        "scope_root": str(scope_root),
        "mode": mode,
        "ledger_path": str(scope_root / "temp" / "CLEANUP.md"),
        "workspace_documents": existing_relative_files(scope_root, WORKSPACE_DOCS),
        "workspace_memory_candidates": existing_relative_files(scope_root, MEMORY_CANDIDATES),
        "workspace_agent_memory_directories": agent_memory_directories(scope_root),
        "repositories": [repository_info(repo, scope_root) for repo in repositories],
        "notes": [
            "Repository roles and active/excluded status require instruction and workspace-document evidence.",
            "Memory candidates are not authoritative until local instructions identify the canonical project memory.",
        ],
    }


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument(
        "paths",
        nargs="*",
        default=["."],
        help="Repositories to clean, or one directory to discover (default: current directory)",
    )
    parser.add_argument(
        "--max-depth",
        type=int,
        default=4,
        help="Maximum directory depth when discovering nested repositories",
    )
    args = parser.parse_args()

    try:
        result = discover([Path(path) for path in args.paths], max(1, args.max_depth))
    except ValueError as error:
        parser.error(str(error))

    print(json.dumps(result, indent=2, sort_keys=True))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
