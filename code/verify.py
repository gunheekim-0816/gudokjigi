"""Check the public files against the declared Git blob IDs and SHA-256 values."""
from hashlib import sha1, sha256
from pathlib import Path
import json
import sys

base = Path(__file__).resolve().parent
files = json.loads((base / "sources.json").read_text(encoding="utf-8"))
errors = []
originals = 0
for name, item in files.items():
    path = base / name
    if not path.is_file() or path.parent != base or path.is_symlink():
        errors.append(name)
        continue
    data = path.read_bytes()
    if sha256(data).hexdigest() != item["public_sha256"]:
        errors.append(name)
        continue
    blob = sha1(b"blob %d\0" % len(data) + data).hexdigest()
    if (blob == item["git_blob"]) == item["adapted"]:
        errors.append(name)
    elif not item["adapted"]:
        originals += 1
if errors:
    sys.exit("Missing or changed files: " + ", ".join(errors))
print(f"{len(files)} public files OK ({originals} unchanged, {len(files)-originals} adapted)")

