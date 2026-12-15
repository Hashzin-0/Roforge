#!/usr/bin/env python3
"""Safely reassemble two byte-exact user-submitted ZIP archives from pinned Git blobs.

Staged binary chunks are inert inputs; nothing from their contents is executed.
All writes target the existing dedicated PR branch, never main.
"""
from __future__ import annotations

import hashlib
import json
import os
from pathlib import Path, PurePosixPath
import subprocess
import zipfile

BRANCH = "feat/catalog-user-assets-dec-2026"
MANIFEST = Path("assets/stylized-tree-import-2026-12-15.json")
STAGING = Path("assets/import-staging/stylized-tree")
DEST = Path("public/assets/files/community")
MAX_UNCOMPRESSED_BYTES = 2_000_000_000


def sha256(path: Path) -> str:
    digest = hashlib.sha256()
    with path.open("rb") as file:
        while block := file.read(1024 * 1024):
            digest.update(block)
    return digest.hexdigest()


def validate_zip(path: Path) -> int:
    uncompressed = 0
    with zipfile.ZipFile(path) as archive:
        for entry in archive.infolist():
            name = entry.filename.rstrip("/")
            pure = PurePosixPath(name)
            if not name or pure.is_absolute() or any(piece in ("", ".", "..") for piece in name.split("/")) or "\\" in name or "\x00" in name:
                raise ValueError("Invalid archive member path")
            uncompressed += entry.file_size
            if uncompressed > MAX_UNCOMPRESSED_BYTES:
                raise ValueError("Decompression limit exceeded")
            if ((entry.external_attr >> 16) & 0o170000) == 0o120000:
                raise ValueError("Symlink inside uploaded ZIP")
        bad = archive.testzip()
        if bad is not None:
            raise ValueError("CRC mismatch inside ZIP")
        return len(archive.infolist())


def main() -> None:
    branch = subprocess.check_output(["git", "branch", "--show-current"], text=True).strip()
    if branch != BRANCH:
        raise RuntimeError("Refusing to write outside the dedicated PR branch")
    if subprocess.check_output(["git", "status", "--porcelain"], text=True).strip():
        raise RuntimeError("Working tree must be clean")
    manifest = json.loads(MANIFEST.read_text("utf-8"))
    chunks = manifest["chunks"]
    parts = manifest["parts"]
    if len(chunks) != 108 or len(parts) != 2:
        raise ValueError("Incomplete import manifest")
    DEST.mkdir(parents=True, exist_ok=True)
    generated = []
    for part in parts:
        name = part["name"]
        if name not in ("stylized-tree-part-01.zip", "stylized-tree-part-02.zip"):
            raise ValueError("Unrecognized archive target")
        target = DEST / name
        selected = sorted((c for c in chunks if c["part"] == name), key=lambda c: c["index"])
        if len(selected) != (58 if "01" in name else 50) or [c["index"] for c in selected] != list(range(1, len(selected) + 1)):
            raise ValueError("Invalid chunk sequence")
        with target.open("wb") as output:
            for chunk in selected:
                path = Path(chunk["path"])
                if path.parent != STAGING or path.name != chunk["filename"].replace(".txt", ".bin") or path.is_symlink() or not path.is_file():
                    raise ValueError("Unsafe/missing staged chunk")
                if path.stat().st_size != chunk["sizeBytes"] or sha256(path) != chunk["sha256"]:
                    raise ValueError("Staged source byte count / SHA-256 mismatch")
                with path.open("rb") as source:
                    while data := source.read(1024 * 1024):
                        output.write(data)
        if target.stat().st_size != part["sizeBytes"] or sha256(target) != part["sha256"]:
            raise ValueError("Final ZIP differs from original split archive")
        count = validate_zip(target)
        print(f"VERIFIED {name}: {target.stat().st_size} bytes, SHA-256 {part['sha256']}, {count} ZIP records", flush=True)
        generated.append(str(target))
    subprocess.run(["git", "config", "user.name", "github-actions[bot]"], check=True)
    subprocess.run(["git", "config", "user.email", "41898282+github-actions[bot]@users.noreply.github.com"], check=True)
    subprocess.run(["git", "rm", "-r", "--", str(STAGING)], check=True)
    subprocess.run(["git", "add", "--", *generated], check=True)
    subprocess.run(["git", "commit", "-m", "feat(assets): publish both verified Stylized Tree ZIP bundles"], check=True)
    subprocess.run(["git", "push", "origin", "HEAD:refs/heads/" + BRANCH], check=True)
    print("Both original archives published on the PR branch", flush=True)


if __name__ == "__main__":
    main()
