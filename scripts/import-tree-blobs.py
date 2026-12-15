#!/usr/bin/env python3
"""Rebuild two user-authorized ZIP batches from pinned Git blob objects.

All source bytes are treated as inert data and checked against original SHA-256.
Never checkout, execute, unzip-to-disk, or evaluate imported user contents.
"""
from __future__ import annotations

import base64
import hashlib
import json
import os
from pathlib import Path
import subprocess
import tempfile
import urllib.error
import urllib.request
import time
import zipfile

BRANCH = "feat/catalog-user-assets-dec-2026"
REPO = "Hashzin-0/Roforge"
DEST = Path("public/assets/files/community")
MANIFEST_FOLDER = Path("assets/tree-transfer")
EXPECTED = {
    1: ("stylized-tree-part-01.zip", 69388171, "fc025d6b03dd1810755e41af0c5708db9d79e0d464a5e406e01b142c3d68d4b1", 5647),
    2: ("stylized-tree-part-02.zip", 59939069, "944498f5f409f7c4d374db3ad7c0c041b0f563b7264206d9e324b45b523dbc12", 4878),
}

def git(*args: str) -> str:
    return subprocess.check_output(["git", *args], text=True).strip()

def sha256(path: Path) -> str:
    d = hashlib.sha256()
    with path.open("rb") as fp:
        for block in iter(lambda: fp.read(1024 * 1024), b""):
            d.update(block)
    return d.hexdigest()

def github_blob(sha: str) -> bytes:
    url = f"https://api.github.com/repos/{REPO}/git/blobs/{sha}"
    headers = {
        "Accept": "application/vnd.github+json",
        "Authorization": "Bearer " + os.environ["GITHUB_TOKEN"],
        "X-GitHub-Api-Version": "2022-11-28",
        "User-Agent": "Roforge-verified-asset-restorer",
    }
    for attempt in range(5):
        try:
            with urllib.request.urlopen(urllib.request.Request(url, headers=headers), timeout=120) as response:
                result = json.load(response)
            if result.get("sha") != sha or result.get("encoding") != "base64":
                raise ValueError("GitHub blob metadata does not match pinned SHA")
            data = base64.b64decode(result["content"])
            own_sha = hashlib.sha1(b"blob " + str(len(data)).encode() + b"\\0" + data).hexdigest()
            if own_sha != sha or len(data) > 3_000_000:
                raise ValueError("Git object SHA or max byte size mismatch")
            return data
        except (TimeoutError, urllib.error.HTTPError, urllib.error.URLError) as ex:
            if attempt == 4:
                raise
            print("RETRY", sha[:12], type(ex).__name__, flush=True)
            time.sleep(min(2 ** attempt * 2, 20))
    raise RuntimeError("Cannot read blob")

def entries_for(part: int, expected_last_line: int):
    collected = []
    for group in (1, 2, 3):
        filename = MANIFEST_FOLDER / f"part{part:02d}-group{group:02d}.json"
        obj = json.loads(filename.read_text(encoding="utf-8"))
        if obj.get("part") != f"stylized-tree-part-{part:02d}.zip" or obj.get("group") != group:
            raise ValueError("Wrong tree transfer group")
        collected.extend(obj["chunks"])
    collected.sort(key=lambda a: a["start_line"])
    next_line = 1
    for row in collected:
        if row["start_line"] != next_line or row["end_line"] < next_line:
            raise ValueError("Gap or overlap in transfer chunks")
        next_line = row["end_line"] + 1
        if len(row["sha"]) != 40 or not 0 < row["bytes"] <= 3_000_000:
            raise ValueError("Invalid SHA or chunk byte count")
    if next_line - 1 != expected_last_line:
        raise ValueError("Incomplete transfer")
    return collected

def verify_zip(path: Path) -> None:
    with zipfile.ZipFile(path) as z:
        for member in z.infolist():
            pieces = member.filename.rstrip("/").split("/")
            if not member.filename or member.filename.startswith("/") or "\\" in member.filename or any(s in (".", "..", "") for s in pieces):
                raise ValueError("Unsafe ZIP entry")
        if z.testzip() is not None:
            raise ValueError("CRC check failed")

def main() -> None:
    if git("branch", "--show-current") != BRANCH or git("status", "--porcelain"):
        raise RuntimeError("Refusing an unclean branch or any ref other than the PR branch")
    git("config", "user.name", "github-actions[bot]")
    git("config", "user.email", "41898282+github-actions[bot]@users.noreply.github.com")
    DEST.mkdir(parents=True, exist_ok=True)
    for part, (basename, size, digest, last_line) in EXPECTED.items():
        destination = DEST / basename
        if destination.is_symlink():
            raise RuntimeError("Refusing symlink output")
        if destination.exists():
            if destination.stat().st_size != size or sha256(destination) != digest:
                raise ValueError("Existing output doesn't match pinned SHA-256")
            print("SKIP previously completed ZIP", basename, flush=True)
            continue
        rows = entries_for(part, last_line)
        with tempfile.NamedTemporaryFile(delete=False, suffix=".zip") as temporary:
            temporary_path = Path(temporary.name)
        try:
            written = 0
            with temporary_path.open("wb") as output:
                for row in rows:
                    data = github_blob(row["sha"])
                    if len(data) != row["bytes"]:
                        raise ValueError("Git chunk length mismatch")
                    output.write(data)
                    written += len(data)
                    print("CHUNK", part, row["start_line"], row["sha"][:12], len(data), flush=True)
            if written != size or sha256(temporary_path) != digest:
                raise ValueError("Rebuilt ZIP differs from original uploaded batch")
            verify_zip(temporary_path)
            temporary_path.replace(destination)
            subprocess.check_call(["git", "add", "--", str(destination)])
            subprocess.check_call(["git", "commit", "-m", f"feat(assets): restore verified stylized tree batch {part} of 2"])
            subprocess.check_call(["git", "push", "origin", "HEAD:refs/heads/" + BRANCH])
            print("RESTORED", basename, size, digest, flush=True)
        finally:
            temporary_path.unlink(missing_ok=True)

if __name__ == "__main__":
    main()
